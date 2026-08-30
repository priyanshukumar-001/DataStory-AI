import { create } from 'zustand';
import { Dataset } from '../types';
import { api } from '../services/api';

interface DatasetState {
  datasets: Dataset[];
  currentDataset: Dataset | null;
  loading: boolean;
  error: string | null;
  fetchDatasets: (search?: string) => Promise<void>;
  getDatasetById: (id: string) => Promise<Dataset>;
  uploadDataset: (file: File, name?: string) => Promise<Dataset>;
  loadDemoDataset: () => Promise<Dataset>;
  deleteDataset: (id: string) => Promise<void>;
  updateDataset: (id: string, name: string) => Promise<void>;
}

export const useDatasetStore = create<DatasetState>((set, get) => ({
  datasets: [],
  currentDataset: null,
  loading: false,
  error: null,

  fetchDatasets: async (search?: string) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get('/datasets', { params: { search } });
      set({ datasets: res.data.data.datasets, loading: false });
    } catch (err: any) {
      set({ error: err.response?.data?.error?.message || 'Failed to fetch datasets', loading: false });
    }
  },

  getDatasetById: async (id: string) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(`/datasets/${id}`);
      const dataset = res.data.data.dataset;
      set({ currentDataset: dataset, loading: false });
      return dataset;
    } catch (err: any) {
      const msg = err.response?.data?.error?.message || 'Failed to load dataset';
      set({ error: msg, loading: false });
      throw new Error(msg);
    }
  },

  uploadDataset: async (file: File, name?: string) => {
    set({ loading: true, error: null });
    try {
      const formData = new FormData();
      formData.append('file', file);
      if (name) formData.append('name', name);

      const res = await api.post('/datasets/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const dataset = res.data.data.dataset;
      set((state) => ({
        datasets: [dataset, ...state.datasets],
        currentDataset: dataset,
        loading: false,
      }));
      return dataset;
    } catch (err: any) {
      const msg = err.response?.data?.error?.message || 'Dataset upload failed';
      set({ error: msg, loading: false });
      throw new Error(msg);
    }
  },

  loadDemoDataset: async () => {
    set({ loading: true, error: null });
    try {
      const res = await api.post('/datasets/demo');
      const dataset = res.data.data.dataset;
      set((state) => ({
        datasets: [dataset, ...state.datasets],
        currentDataset: dataset,
        loading: false,
      }));
      return dataset;
    } catch (err: any) {
      const msg = err.response?.data?.error?.message || 'Failed to load demo dataset';
      set({ error: msg, loading: false });
      throw new Error(msg);
    }
  },

  deleteDataset: async (id: string) => {
    try {
      await api.delete(`/datasets/${id}`);
      set((state) => ({
        datasets: state.datasets.filter((d) => d._id !== id),
        currentDataset: state.currentDataset?._id === id ? null : state.currentDataset,
      }));
    } catch (err: any) {
      throw new Error(err.response?.data?.error?.message || 'Failed to delete dataset');
    }
  },

  updateDataset: async (id: string, name: string) => {
    try {
      const res = await api.put(`/datasets/${id}`, { name });
      const updated = res.data.data.dataset;
      set((state) => ({
        datasets: state.datasets.map((d) => (d._id === id ? updated : d)),
        currentDataset: state.currentDataset?._id === id ? updated : state.currentDataset,
      }));
    } catch (err: any) {
      throw new Error(err.response?.data?.error?.message || 'Failed to update dataset');
    }
  },
}));
