import { supabase, isLiveSupabase } from './supabase';
import { ADMIN_EMAIL } from '../constants/brand';

export interface AccessStatus {
  allowed: boolean;
  pending: boolean;
}

/**
 * Send a passwordless email magic link via Supabase Auth
 */
export async function sendMagicLink(email: string) {
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail) {
    throw new Error('Please enter a valid email address.');
  }

  const { data, error } = await supabase.auth.signInWithOtp({
    email: normalizedEmail,
    options: {
      emailRedirectTo: typeof window !== 'undefined' ? window.location.origin : undefined,
    },
  });

  if (error) {
    throw error;
  }

  return data;
}

/**
 * Sign out the currently authenticated user
 */
export async function signOutUser() {
  try {
    await supabase.auth.signOut();
  } catch (err) {
    // Ignore signOut errors
  }
}

// Alias for backwards compatibility
export const logout = signOutUser;

/**
 * Retrieve the current authenticated Supabase user
 */
export async function getCurrentUser() {
  try {
    const { data } = await supabase.auth.getUser();
    return data?.user || null;
  } catch {
    return null;
  }
}

/**
 * Retrieve the current authenticated Supabase session
 */
export async function getCurrentSession() {
  try {
    const { data } = await supabase.auth.getSession();
    return data?.session || null;
  } catch {
    return null;
  }
}

/**
 * Check if the provided email is the verified administrator
 */
export function isAdminUser(email?: string | null): boolean {
  if (!email) return false;
  return email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase();
}

/**
 * Look up whether a user email is approved (is_active in users table or admin)
 */
export async function verifyUserApproval(email: string): Promise<boolean> {
  const normalized = email.trim().toLowerCase();
  if (!normalized) return false;
  if (normalized === ADMIN_EMAIL.toLowerCase()) return true;

  if (isLiveSupabase) {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('is_active')
        .eq('email', normalized)
        .maybeSingle();

      if (!error && data) {
        return Boolean(data.is_active);
      }
    } catch {
      // Supabase query error fallback
    }
  }

  return false;
}

/**
 * Verify detailed access status for an email
 */
export async function verifyUserAccessStatus(email: string): Promise<AccessStatus> {
  const normalized = email.trim().toLowerCase();
  if (!normalized) return { allowed: false, pending: false };
  if (normalized === ADMIN_EMAIL.toLowerCase()) {
    return { allowed: true, pending: false };
  }

  if (isLiveSupabase) {
    try {
      const { data } = await supabase
        .from('users')
        .select('is_active')
        .eq('email', normalized)
        .maybeSingle();

      if (data) {
        if (data.is_active) {
          return { allowed: true, pending: false };
        }
        return { allowed: false, pending: true };
      }
    } catch {}
  }

  return { allowed: false, pending: false };
}

/**
 * Check if a participant's email is granted active access
 */
export async function checkAccess(email: string): Promise<boolean> {
  const status = await verifyUserAccessStatus(email);
  return status.allowed;
}
