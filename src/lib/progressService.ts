import { supabase, isLiveSupabase } from './supabase';
import { FinalExamResult } from '../types/hrbp';

const STORAGE_PREFIX = 'hrbp_dashboard_';

/**
 * Fetch persistent progress for a given user email from Supabase public.user_progress.
 * Updates local cache and returns a map of day numbers to completion status.
 */
export async function getUserProgress(email: string): Promise<Record<number, boolean>> {
  const normalized = email.trim().toLowerCase();
  const progressMap: Record<number, boolean> = {};

  // Initialize all 30 days as incomplete by default
  for (let i = 1; i <= 30; i++) {
    progressMap[i] = false;
  }

  // Load from local storage cache first
  try {
    const cached = localStorage.getItem(`${STORAGE_PREFIX}completed_days`);
    if (cached) {
      const parsed = JSON.parse(cached);
      for (let i = 1; i <= 30; i++) {
        if (typeof parsed[i] === 'boolean') {
          progressMap[i] = parsed[i];
        }
      }
    }
  } catch {}

  if (!isLiveSupabase || !normalized) {
    return progressMap;
  }

  try {
    const { data, error } = await supabase
      .from('user_progress')
      .select('day_number, completed')
      .eq('user_email', normalized);

    if (!error && Array.isArray(data)) {
      data.forEach((row) => {
        if (typeof row.day_number === 'number' && row.day_number >= 1 && row.day_number <= 30) {
          progressMap[row.day_number] = Boolean(row.completed);
        }
      });

      // Update local storage cache to stay in sync with the database source of truth
      try {
        localStorage.setItem(`${STORAGE_PREFIX}completed_days`, JSON.stringify(progressMap));
      } catch {}
    }
  } catch (err) {
    console.warn('Failed to load user progress from Supabase:', err);
  }

  return progressMap;
}

/**
 * Persist completion status of a day to Supabase public.user_progress
 */
export async function saveDayProgress(
  email: string,
  dayNumber: number,
  completed: boolean
): Promise<boolean> {
  const normalized = email.trim().toLowerCase();
  if (!normalized) return false;

  // Always update local cache
  try {
    const cached = localStorage.getItem(`${STORAGE_PREFIX}completed_days`);
    const map = cached ? JSON.parse(cached) : {};
    map[dayNumber] = completed;
    localStorage.setItem(`${STORAGE_PREFIX}completed_days`, JSON.stringify(map));
  } catch {}

  if (!isLiveSupabase) {
    return true;
  }

  try {
    const { error } = await supabase
      .from('user_progress')
      .upsert(
        {
          user_email: normalized,
          day_number: dayNumber,
          completed,
          completed_at: completed ? new Date().toISOString() : null,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_email,day_number' }
      );

    if (error) {
      console.warn('Error saving day progress to Supabase:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('Error saving day progress:', err);
    return false;
  }
}

/**
 * Fetch persistent final exam result for a user from public.final_exam_results
 */
export async function getFinalExamResult(email: string): Promise<FinalExamResult | null> {
  const normalized = email.trim().toLowerCase();
  if (!normalized) return null;

  if (isLiveSupabase) {
    try {
      const { data, error } = await supabase
        .from('final_exam_results')
        .select('*')
        .eq('user_email', normalized)
        .maybeSingle();

      if (!error && data) {
        // Sync local storage cache
        try {
          localStorage.setItem(`${STORAGE_PREFIX}final_exam_best_score`, String(data.score));
          localStorage.setItem(
            `${STORAGE_PREFIX}final_exam_result`,
            JSON.stringify({
              score: data.score,
              passed: data.passed,
              completedAt: data.submitted_at,
            })
          );
        } catch {}

        return {
          id: data.id,
          user_email: data.user_email,
          score: data.score,
          passed: data.passed,
          submitted_at: data.submitted_at,
          updated_at: data.updated_at,
        };
      }
    } catch (err) {
      console.warn('Error fetching final exam result from Supabase:', err);
    }
  }

  // Local fallback
  try {
    const rawBest = localStorage.getItem(`${STORAGE_PREFIX}final_exam_best_score`);
    if (rawBest) {
      const score = parseInt(rawBest, 10);
      return {
        user_email: normalized,
        score,
        passed: score >= 50,
        submitted_at: new Date().toISOString(),
      };
    }
  } catch {}

  return null;
}

/**
 * Save final exam result to Supabase public.final_exam_results and local storage
 */
export async function saveFinalExamResult(
  email: string,
  score: number,
  passed: boolean
): Promise<boolean> {
  const normalized = email.trim().toLowerCase();
  if (!normalized) return false;

  // Local cache update
  try {
    const rawBest = localStorage.getItem(`${STORAGE_PREFIX}final_exam_best_score`);
    const prevBest = rawBest ? parseInt(rawBest, 10) : 0;
    if (score > prevBest) {
      localStorage.setItem(`${STORAGE_PREFIX}final_exam_best_score`, String(score));
    }
    localStorage.setItem(
      `${STORAGE_PREFIX}final_exam_result`,
      JSON.stringify({
        score,
        passed,
        completedAt: new Date().toISOString(),
      })
    );
  } catch {}

  if (!isLiveSupabase) return true;

  try {
    const { error } = await supabase
      .from('final_exam_results')
      .upsert(
        {
          user_email: normalized,
          score,
          passed,
          submitted_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_email' }
      );

    if (error) {
      console.warn('Error saving final exam result to Supabase:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('Error saving final exam result:', err);
    return false;
  }
}
