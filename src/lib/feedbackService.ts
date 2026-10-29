import { supabase, isLiveSupabase } from './supabase';

export interface FeedbackSubmission {
  id: string;
  email?: string | null;
  rating: number; // 1-5
  comment: string;
  created_at: string;
}

const LOCAL_STORAGE_KEY = 'hrbp_feedback_submissions';

export async function submitFeedback(params: {
  rating: number;
  comment: string;
  email?: string | null;
}): Promise<FeedbackSubmission> {
  const newSubmission: FeedbackSubmission = {
    id: `fb-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
    email: params.email?.trim() || null,
    rating: Math.max(1, Math.min(5, params.rating)),
    comment: params.comment.trim(),
    created_at: new Date().toISOString(),
  };

  // 1. Save to localStorage
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    const list: FeedbackSubmission[] = raw ? JSON.parse(raw) : [];
    list.unshift(newSubmission);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(list));
  } catch (e) {}

  // 2. Save to Supabase if live
  if (isLiveSupabase) {
    try {
      await supabase.from('feedback').insert([
        {
          email: newSubmission.email,
          rating: newSubmission.rating,
          comment: newSubmission.comment,
        },
      ]);
    } catch (e) {}
  }

  return newSubmission;
}

export function getLocalFeedback(): FeedbackSubmission[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
