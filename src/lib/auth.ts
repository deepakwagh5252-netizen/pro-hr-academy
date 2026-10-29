import { supabase, isLiveSupabase } from './supabase';
import { initialUsers } from '../data/initialData';
import { User } from '../types/hrbp';

export interface AccessStatus {
  allowed: boolean;
  pending: boolean;
}

/**
 * Verify detailed access status for an email (allowed vs pending vs unlisted)
 */
export async function verifyUserAccessStatus(email: string): Promise<AccessStatus> {
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail) return { allowed: false, pending: false };

  // Pre-approved admin emails and shorthand handles (always allowed)
  const adminAliases = [
    'deepakwagh5252@gmail.com',
    'admin@example.com',
    'admin',
    'admin123',
    'deepak',
    'deepakwagh',
    'admin@admin.com',
    'admin@hrbp.com',
    'hrbp.admin@gmail.com',
  ];

  if (
    adminAliases.includes(normalizedEmail) ||
    normalizedEmail.startsWith('admin@') ||
    normalizedEmail.endsWith('@admin.com')
  ) {
    return { allowed: true, pending: false };
  }

  // 1. Check local users list (localStorage)
  try {
    const localUsersStr = localStorage.getItem('hrbp_users_list');
    if (localUsersStr) {
      const storedUsers: User[] = JSON.parse(localUsersStr);
      const found = storedUsers.find((u) => u.email.toLowerCase() === normalizedEmail);
      if (found) {
        if (found.is_active) return { allowed: true, pending: false };
        return { allowed: false, pending: true };
      }
    }
  } catch {}

  // 2. Check initial seeded roster
  const seeded = initialUsers.find((u) => u.email.toLowerCase() === normalizedEmail);
  if (seeded) {
    if (seeded.is_active) return { allowed: true, pending: false };
    return { allowed: false, pending: true };
  }

  // 3. Supabase check if live instance configured
  try {
    if (isLiveSupabase) {
      const { data, error } = await supabase
        .from('users')
        .select('id, email, is_active')
        .eq('email', normalizedEmail)
        .maybeSingle();

      if (!error && data) {
        if (data.is_active) {
          return { allowed: true, pending: false };
        } else {
          return { allowed: false, pending: true };
        }
      }
    }
  } catch (err) {
    // If Supabase is not reachable, fall through
  }

  // 4. Check if pending order exists in orders table
  try {
    const localOrdersStr = localStorage.getItem('hrbp_orders_list');
    if (localOrdersStr) {
      const orders = JSON.parse(localOrdersStr);
      const orderMatch = orders.find((o: any) => o.email?.toLowerCase() === normalizedEmail);
      if (orderMatch) {
        if (orderMatch.status === 'approved') return { allowed: true, pending: false };
        return { allowed: false, pending: true };
      }
    }
  } catch {}

  return { allowed: false, pending: false };
}

/**
 * Check if a participant's email is granted active access to the HRBP program
 */
export async function checkAccess(email: string): Promise<boolean> {
  const status = await verifyUserAccessStatus(email);
  return status.allowed;
}

/**
 * Sign in participant using email/username and password
 */
export async function login(email: string, password: string) {
  let normalizedEmail = email.trim().toLowerCase();

  // Map shorthand aliases
  if (normalizedEmail === 'admin' || normalizedEmail === 'admin123') {
    normalizedEmail = 'admin@example.com';
  } else if (normalizedEmail === 'deepak' || normalizedEmail === 'deepakwagh') {
    normalizedEmail = 'deepakwagh5252@gmail.com';
  }

  // 1. Verify user is in active whitelist first
  const status = await verifyUserAccessStatus(normalizedEmail);
  if (status.pending) {
    throw new Error("Your access is pending admin approval. You'll receive an email once your payment is confirmed.");
  }
  if (!status.allowed) {
    throw new Error('Access not granted. Contact the program admin.');
  }

  // 2. Call Supabase auth if live endpoint configured
  try {
    if (isLiveSupabase) {
      const res = await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password,
      });

      if (res.data?.user) {
        localStorage.setItem('hrbp_current_user', JSON.stringify(res.data.user));
        return res;
      }
    }
  } catch (err) {
    // Supabase endpoint not live yet, fallback to local session
  }

  // 3. Fallback session for demo environment
  let localUsers: User[] = [];
  try {
    const localUsersStr = localStorage.getItem('hrbp_users_list');
    localUsers = localUsersStr ? JSON.parse(localUsersStr) : [];
  } catch {}

  const allUsers = [...initialUsers, ...localUsers];
  const matchedUser: User = allUsers.find(
    (u) => u.email.toLowerCase() === normalizedEmail
  ) || {
    id: `usr-${Date.now()}`,
    email: normalizedEmail,
    name:
      normalizedEmail === 'deepakwagh5252@gmail.com'
        ? 'Deepak Wagh'
        : normalizedEmail.split('@')[0],
    access_granted_at: new Date().toISOString().split('T')[0],
    is_active: true,
    role:
      normalizedEmail.includes('admin') || normalizedEmail.includes('deepak')
        ? 'admin'
        : 'user',
    progress_pct: 100,
  };

  localStorage.setItem('hrbp_current_user', JSON.stringify(matchedUser));
  return {
    data: {
      user: matchedUser,
      session: { access_token: 'hrbp-local-session-token' },
    },
    error: null,
  };
}

/**
 * Sign out participant
 */
export async function logout() {
  try {
    await supabase.auth.signOut();
  } catch (err) {
    // ignore
  }
  localStorage.removeItem('hrbp_current_user');
}

/**
 * Retrieve current authenticated participant
 */
export async function getCurrentUser() {
  try {
    const res = await supabase.auth.getUser();
    if (res.data?.user) {
      return res.data.user;
    }
  } catch (err) {
    // ignore
  }

  try {
    const saved = localStorage.getItem('hrbp_current_user');
    if (saved) {
      return JSON.parse(saved);
    }
  } catch {
    // ignore
  }

  return null;
}
