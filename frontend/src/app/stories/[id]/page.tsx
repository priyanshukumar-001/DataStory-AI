'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, BookOpen, AlertCircle, Printer } from 'lucide-react';
import { api } from '../../../services/api';
import { Story } from '../../../types';
import { StoryViewer } from '../../../components/StoryViewer';

export default function StoryDetailPage() {
  const params = useParams();
  const router = useRouter();
  const storyId = params.id as string;

  const [story, setStory] = useState<Story | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (storyId) {
      api
        .get(`/stories/${storyId}`)
        .then((res) => setStory(res.data.data.story))
        .catch((err) => setError(err.response?.data?.error?.message || 'Failed to load story'))
        .finally(() => setLoading(false));
    }
  }, [storyId]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center py-20 text-slate-400">
        <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mr-3" />
        Loading data story...
      </div>
    );
  }

  if (error || !story) {
    return (
      <div className="flex-1 max-w-4xl mx-auto px-4 py-16 text-center">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-3" />
        <h2 className="text-xl font-bold text-slate-100">Story Not Found</h2>
        <p className="text-xs text-slate-400 mt-1">{error || 'Could not retrieve data story.'}</p>
        <Link
          href="/stories"
          className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Stories
        </Link>
      </div>
    );
  }

  return (
    <div className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex items-center justify-between no-print">
        <Link
          href="/stories"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl glass-card text-xs font-semibold text-slate-300 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          All Stories
        </Link>
        <button
          onClick={() => window.print()}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-purple-600 text-white text-xs font-bold"
        >
          <Printer className="w-4 h-4" />
          Print Story
        </button>
      </div>

      <StoryViewer story={story} />
    </div>
  );
}
