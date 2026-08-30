'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Upload, FileSpreadsheet, CheckCircle2, AlertCircle, Zap, ArrowRight, ShieldCheck } from 'lucide-react';
import { useDatasetStore } from '../../../store/datasetStore';

export default function UploadDatasetPage() {
  const router = useRouter();
  const { uploadDataset, loadDemoDataset, loading } = useDatasetStore();

  const [file, setFile] = useState<File | null>(null);
  const [datasetName, setDatasetName] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');
  const [uploadingStage, setUploadingStage] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const validateAndSetFile = (selectedFile: File) => {
    setError('');
    const validExts = ['.csv', '.xlsx', '.xls'];
    const name = selectedFile.name.toLowerCase();
    const isValid = validExts.some((ext) => name.endsWith(ext));

    if (!isValid) {
      setError('Invalid file format. Please choose a CSV, XLSX, or XLS spreadsheet.');
      return;
    }

    if (selectedFile.size > 25 * 1024 * 1024) {
      setError('File exceeds 25MB maximum upload limit.');
      return;
    }

    setFile(selectedFile);
    if (!datasetName) {
      setDatasetName(selectedFile.name.replace(/\.[^/.]+$/, ''));
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a file to upload.');
      return;
    }

    try {
      setUploadingStage('Uploading dataset...');
      const dataset = await uploadDataset(file, datasetName);
      router.push(`/datasets/${dataset._id}`);
    } catch (err: any) {
      setError(err.message || 'Upload failed.');
      setUploadingStage('');
    }
  };

  const handleDemoClick = async () => {
    try {
      setUploadingStage('Loading sample demo dataset...');
      const demo = await loadDemoDataset();
      router.push(`/datasets/${demo._id}`);
    } catch (err: any) {
      setError(err.message || 'Failed to load demo dataset.');
      setUploadingStage('');
    }
  };

  return (
    <div className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
          Upload New Dataset
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-lg mx-auto">
          Upload your CSV or Excel file. Our engine will immediately detect schemas, audit quality, and compute statistics.
        </p>
      </div>

      {/* Demo Dataset Quickload Card */}
      <div className="p-4.5 rounded-3xl bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 border border-indigo-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shrink-0 shadow-lg shadow-indigo-500/25">
            <Zap className="w-5 h-5 text-amber-300" />
          </div>
          <div className="text-left">
            <h4 className="text-sm font-bold text-slate-100 dark:text-slate-100 light:text-slate-900">
              Want a quick test drive?
            </h4>
            <p className="text-xs text-slate-400">
              Load our pre-built synthetic E-Commerce Sales dataset in 1 click without uploading a file.
            </p>
          </div>
        </div>

        <button
          onClick={handleDemoClick}
          disabled={loading}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs shadow-lg shadow-indigo-500/25 whitespace-nowrap transition-all"
        >
          Try Demo Dataset
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      {/* Upload Box Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`p-10 sm:p-16 rounded-3xl border-2 border-dashed cursor-pointer text-center transition-all ${
            dragActive
              ? 'border-indigo-400 bg-indigo-500/10 scale-[1.01]'
              : file
              ? 'border-emerald-500/50 bg-emerald-500/5'
              : 'border-slate-800 dark:border-slate-800 light:border-slate-300 glass-card hover:border-indigo-500/40'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv, .xlsx, .xls"
            onChange={handleFileChange}
            className="hidden"
          />

          {file ? (
            <div className="space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
                <FileSpreadsheet className="w-7 h-7" />
              </div>
              <h3 className="text-base font-bold text-slate-100 dark:text-slate-100 light:text-slate-900">
                {file.name}
              </h3>
              <p className="text-xs text-slate-400">
                {(file.size / (1024 * 1024)).toFixed(2)} MB • Ready for processing
              </p>
              <span className="inline-block text-xs text-indigo-400 underline mt-2">
                Click or drag another file to replace
              </span>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mx-auto">
                <Upload className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-200 dark:text-slate-200 light:text-slate-900">
                  Drag & Drop your dataset here, or <span className="text-indigo-400 underline">browse</span>
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Supports CSV, XLSX, and XLS files up to 25MB
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Dataset Custom Name */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700 mb-1.5">
            Dataset Name
          </label>
          <input
            type="text"
            value={datasetName}
            onChange={(e) => setDatasetName(e.target.value)}
            placeholder="e.g., Q1 Enterprise Sales Metrics"
            className="w-full px-4 py-3 rounded-xl bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-sm text-slate-100 dark:text-slate-100 light:text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={loading || !file}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-sm shadow-xl shadow-indigo-500/25 disabled:opacity-40 transition-all flex items-center justify-center gap-2"
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              {uploadingStage || 'Processing Dataset...'}
            </div>
          ) : (
            <>
              Upload & Generate Profile
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
