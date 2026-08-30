'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { BookOpen, Sparkles, ArrowRight, Trash2, Calendar, Award } from 'lucide-react';
import { api } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import { Story } from '../../types';

export default function StoriesListPage() {
  const router = useRouter();
  const { isAuthenticated, loading: authLoading } = useAuthStore();
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
      return;
    }
    if (isAuthenticated) {
      api
        .get('/stories')
        .then((res) => setStories(res.data.data.stories))
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [isAuthenticated, authLoading, router]);

  const handleDelete = async (id: string, title: string) => {
    if (confirm(`Delete story "${title}"?`)) {
      try {
        await api.delete(`/stories/${id}`);
        setStories((prev) => prev.filter((s) => s._id !== id));
      } catch (err: any) {
        alert('Failed to delete story');
      }
    }
  };

  return (
    <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight flex items-center gap-3">
            <BookOpen className="w-7 h-7 text-purple-400" />
            Executive Data Stories
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Structured narrative intelligence converting analytical findings into decision roadmaps
          </p>
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center text-slate-400">
          <div className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          Loading saved data stories...
        </div>
      ) : stories.length === 0 ? (
        <div className="py-20 text-center rounded-3xl glass-card border border-slate-800/80">
          <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-200">No data stories generated yet</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            Open any active analysis and click "Generate Data Story" to automatically synthesize a 10-part executive narrative.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 mt-6 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 text-white text-xs font-bold shadow-lg"
          >
            Go to Dashboard
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stories.map((s) => (
            <div
              key={s._id}
              className="rounded-3xl glass-card glass-card-hover p-6 border border-purple-500/20 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">
                    {s.generatedBy.replace('_', ' ')}
                  </span>
                  <span className="text-xs text-slate-400">
                    {new Date(s.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 mt-3 line-clamp-2">
                  {s.title}
                </h3>

                <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                  {s.executiveSummary}
                </p>

                <div className="mt-4 flex items-center gap-3 text-xs text-slate-400">
                  <span>{s.sections.length} Sections</span>
                  <span>•</span>
                  <span>{s.recommendations.length} Recommendations</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/60 dark:border-slate-800/60 light:border-slate-200 flex items-center justify-between">
                <button
                  onClick={() => handleDelete(s._id, s.title)}
                  className="p-2 rounded-xl text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <Link
                  href={`/stories/${s._id}`}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-md"
                >
                  Read Story
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
