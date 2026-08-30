import jwt from 'jsonwebtoken';
import { User, IUser } from '../models/User';
import { env } from '../config/env';
import { AppError, ErrorCodes } from '../utils/errors';

export const authService = {
  generateToken(userId: string): string {
    return jwt.sign({ id: userId }, env.JWT_SECRET, {
      expiresIn: env.JWT_EXPIRES_IN as any,
    });
  },

  async register(name: string, email: string, password: string):Promise<{ user: any; token: string }> {
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      throw new AppError('An account with this email already exists.', ErrorCodes.DUPLICATE_EMAIL, 409);
    }

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password,
      lastLogin: new Date(),
    });

    const token = this.generateToken(user._id.toString());
    const userJson = user.toObject();
    delete userJson.password;

    return { user: userJson, token };
  },

  async login(email: string, password: string): Promise<{ user: any; token: string }> {
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
      throw new AppError('Invalid email or password.', ErrorCodes.UNAUTHORIZED, 401);
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw new AppError('Invalid email or password.', ErrorCodes.UNAUTHORIZED, 401);
    }

    user.lastLogin = new Date();
    await user.save({ validateBeforeSave: false });

    const token = this.generateToken(user._id.toString());
    const userJson = user.toObject();
    delete userJson.password;

    return { user: userJson, token };
  },

  async getMe(userId: string): Promise<any> {
    const user = await User.findById(userId);
    if (!user) {
      throw new AppError('User not found.', ErrorCodes.RESOURCE_NOT_FOUND, 404);
    }
    return user;
  },

  async seedDemoUser(): Promise<{ user: any; token: string }> {
    const demoEmail = 'demo@datastory.ai';
    let user = await User.findOne({ email: demoEmail });
    if (!user) {
      user = await User.create({
        name: 'Demo Analyst',
        email: demoEmail,
        password: 'DemoPassword123!',
        lastLogin: new Date(),
      });
    } else {
      user.lastLogin = new Date();
      await user.save({ validateBeforeSave: false });
    }

    const token = this.generateToken(user._id.toString());
    const userJson = user.toObject();
    delete userJson.password;

    return { user: userJson, token };
  },
};
