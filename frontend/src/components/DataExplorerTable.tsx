'use client';

import React, { useState, useEffect } from 'react';
import { Search, ChevronLeft, ChevronRight, ArrowUpDown, Database, AlertCircle } from 'lucide-react';
import { api } from '../services/api';
import { ColumnMeta } from '../types';

interface DataExplorerTableProps {
  datasetId: string;
  columns: ColumnMeta[];
  totalRows: number;
}

export const DataExplorerTable: React.FC<DataExplorerTableProps> = ({
  datasetId,
  columns,
  totalRows,
}) => {
  const [rows, setRows] = useState<Record<string, any>[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const fetchRows = async (p = page, q = search, sf = sortField, so = sortOrder) => {
    setLoading(true);
    try {
      const res = await api.get(`/datasets/${datasetId}/rows`, {
        params: { page: p, limit: 25, search: q, sortField: sf, sortOrder: so },
      });
      setRows(res.data.data.rows);
      setTotalPages(res.data.data.totalPages);
    } catch {
      // fallback
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRows(page, search, sortField, sortOrder);
  }, [page, datasetId]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchRows(1, search, sortField, sortOrder);
  };

  const handleSort = (colName: string) => {
    const nextOrder = sortField === colName && sortOrder === 'asc' ? 'desc' : 'asc';
    setSortField(colName);
    setSortOrder(nextOrder);
    setPage(1);
    fetchRows(1, search, colName, nextOrder);
  };

  return (
    <div className="rounded-2xl glass-card p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
        <div>
          <h4 className="text-base font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 flex items-center gap-2">
            <Database className="w-4 h-4 text-indigo-400" />
            Dataset Explorer & Schema
          </h4>
          <p className="text-xs text-slate-400">
            Showing {totalRows.toLocaleString()} total rows across {columns.length} columns
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search values..."
              className="pl-9 pr-3 py-1.5 rounded-xl bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-xs text-slate-200 dark:text-slate-200 light:text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>
          <button
            type="submit"
            className="px-3 py-1.5 rounded-xl bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 text-xs font-semibold border border-indigo-500/20"
          >
            Filter
          </button>
        </form>
      </div>

      {/* Table */}
      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
        <table className="w-full text-xs text-left">
          <thead className="bg-slate-900/90 dark:bg-slate-900/90 light:bg-slate-100 text-slate-400 uppercase tracking-wider">
            <tr>
              <th className="px-3 py-2.5 font-semibold text-[10px] w-12 text-center">#</th>
              {columns.map((col) => (
                <th
                  key={col.name}
                  onClick={() => handleSort(col.name)}
                  className="px-3 py-2.5 font-semibold text-[10px] cursor-pointer hover:text-indigo-400 transition-colors whitespace-nowrap"
                >
                  <div className="flex items-center gap-1.5">
                    <span>{col.name}</span>
                    <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800 dark:bg-slate-800 light:bg-slate-200 text-slate-400 lowercase font-mono">
                      {col.type}
                    </span>
                    <ArrowUpDown className="w-3 h-3 text-slate-500" />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/40 dark:divide-slate-800/40 light:divide-slate-200">
            {loading ? (
              <tr>
                <td colSpan={columns.length + 1} className="py-8 text-center text-slate-400">
                  <div className="inline-flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                    Loading dataset records...
                  </div>
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} className="py-8 text-center text-slate-400">
                  No records match the current filter.
                </td>
              </tr>
            ) : (
              rows.map((row, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-slate-800/30 dark:hover:bg-slate-800/30 light:hover:bg-slate-50 transition-colors"
                >
                  <td className="px-3 py-2 text-center font-mono text-slate-500 text-[11px]">
                    {(page - 1) * 25 + idx + 1}
                  </td>
                  {columns.map((col) => {
                    const val = row[col.name];
                    const isNull = val === null || val === undefined || val === '';
                    return (
                      <td
                        key={col.name}
                        className={`px-3 py-2 font-mono whitespace-nowrap text-[11px] ${
                          isNull
                            ? 'text-rose-400/80 bg-rose-500/5'
                            : 'text-slate-200 dark:text-slate-200 light:text-slate-800'
                        }`}
                      >
                        {isNull ? (
                          <span className="italic text-[10px] text-slate-500">null</span>
                        ) : typeof val === 'number' ? (
                          val.toLocaleString()
                        ) : (
                          String(val)
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
        <div>
          Page {page} of {totalPages}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1 || loading}
            className="p-1.5 rounded-lg glass-card disabled:opacity-40 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages || loading}
            className="p-1.5 rounded-lg glass-card disabled:opacity-40 hover:text-white transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
