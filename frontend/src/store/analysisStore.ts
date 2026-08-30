import { create } from 'zustand';
import { Analysis } from '../types';
import { api } from '../services/api';

interface AnalysisState {
  analyses: Analysis[];
  currentAnalysis: Analysis | null;
  loading: boolean;
  error: string | null;
  analyzingStep: number;
  fetchAnalyses: () => Promise<void>;
  getAnalysisById: (id: string) => Promise<Analysis>;
  createAnalysis: (datasetId: string, title?: string, configuration?: any) => Promise<Analysis>;
  rerunAnalysis: (id: string) => Promise<Analysis>;
  deleteAnalysis: (id: string) => Promise<void>;
  askQuestion: (analysisId: string, question: string) => Promise<any>;
}

export const useAnalysisStore = create<AnalysisState>((set) => ({
  analyses: [],
  currentAnalysis: null,
  loading: false,
  error: null,
  analyzingStep: 0,

  fetchAnalyses: async () => {
    set({ loading: true, error: null });
    try {
      const res = await api.get('/analyses');
      set({ analyses: res.data.data.analyses, loading: false });
    } catch (err: any) {
      set({ error: err.response?.data?.error?.message || 'Failed to fetch analyses', loading: false });
    }
  },

  getAnalysisById: async (id: string) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(`/analyses/${id}`);
      const analysis = res.data.data.analysis;
      set({ currentAnalysis: analysis, loading: false });
      return analysis;
    } catch (err: any) {
      const msg = err.response?.data?.error?.message || 'Failed to load analysis';
      set({ error: msg, loading: false });
      throw new Error(msg);
    }
  },

  createAnalysis: async (datasetId: string, title?: string, configuration?: any) => {
    set({ loading: true, error: null, analyzingStep: 1 });
    try {
      const res = await api.post('/analyses', { datasetId, title, configuration });
      const analysis = res.data.data.analysis;
      set((state) => ({
        analyses: [analysis, ...state.analyses],
        currentAnalysis: analysis,
        loading: false,
        analyzingStep: 6,
      }));
      return analysis;
    } catch (err: any) {
      const msg = err.response?.data?.error?.message || 'Failed to create analysis';
      set({ error: msg, loading: false, analyzingStep: 0 });
      throw new Error(msg);
    }
  },

  rerunAnalysis: async (id: string) => {
    set({ loading: true, error: null });
    try {
      const res = await api.post(`/analyses/${id}/rerun`);
      const analysis = res.data.data.analysis;
      set((state) => ({
        analyses: state.analyses.map((a) => (a._id === id ? analysis : a)),
        currentAnalysis: analysis,
        loading: false,
      }));
      return analysis;
    } catch (err: any) {
      const msg = err.response?.data?.error?.message || 'Failed to re-run analysis';
      set({ error: msg, loading: false });
      throw new Error(msg);
    }
  },

  deleteAnalysis: async (id: string) => {
    try {
      await api.delete(`/analyses/${id}`);
      set((state) => ({
        analyses: state.analyses.filter((a) => a._id !== id),
        currentAnalysis: state.currentAnalysis?._id === id ? null : state.currentAnalysis,
      }));
    } catch (err: any) {
      throw new Error(err.response?.data?.error?.message || 'Failed to delete analysis');
    }
  },

  askQuestion: async (analysisId: string, question: string) => {
    try {
      const res = await api.post(`/analyses/${analysisId}/ask`, { question });
      return res.data.data;
    } catch (err: any) {
      throw new Error(err.response?.data?.error?.message || 'Failed to process question');
    }
  },
}));
