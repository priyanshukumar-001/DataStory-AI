import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '../components/Navbar';

export const metadata: Metadata = {
  title: 'DataStory AI — AI-Powered Data Analysis, Visualization & Storytelling Platform',
  description:
    'Transform raw CSV and Excel datasets into evidence-based visualizations, automated quality diagnostics, explainable AI insights, and executive decision stories.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen flex flex-col bg-slate-950 dark:bg-slate-950 light:bg-slate-50 transition-colors">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
      </body>
    </html>
  );
}
