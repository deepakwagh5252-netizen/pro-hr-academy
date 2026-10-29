import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { initialUsers } from '../data/initialData';
import { User } from '../types/hrbp';
import { EXCHANGE_RATE } from '../lib/currency';
import {
  Users,
  UserPlus,
  Shield,
  CheckCircle,
  ArrowLeft,
  KeyRound,
  Settings,
  Mail,
  DollarSign,
  TrendingUp,
  Eye,
  EyeOff,
} from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const navigate = useNavigate();
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminPasswordInput, setAdminPasswordInput] = useState('admin123');
  const [showAdminPass, setShowAdminPass] = useState(true);
  const [adminAuthError, setAdminAuthError] = useState('');

  // User management state
  const [users, setUsers] = useState<User[]>(() => {
    try {
      const saved = localStorage.getItem('hrbp_users_list');
      return saved ? JSON.parse(saved) : initialUsers;
    } catch {
      return initialUsers;
    }
  });

  const [newEmail, setNewEmail] = useState('');
  const [newName, setNewName] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  // Settings State (Section 4)
  const [adminEmailSetting, setAdminEmailSetting] = useState(() => {
    try {
      return localStorage.getItem('hrbp_admin_email') || 'deepakwagh5252@gmail.com';
    } catch {
      return 'deepakwagh5252@gmail.com';
    }
  });
  const [exchangeRateSetting, setExchangeRateSetting] = useState(() => {
    try {
      const saved = localStorage.getItem('hrbp_exchange_rate');
      return saved ? Number(saved) : 83.5;
    } catch {
      return 83.5;
    }
  });
  const [settingsSavedMsg, setSettingsSavedMsg] = useState('');

  // Save to localStorage whenever user list changes
  useEffect(() => {
    try {
      localStorage.setItem('hrbp_users_list', JSON.stringify(users));
    } catch {}
  }, [users]);

  // Check if current user is admin in session (auto-authenticate if admin email matches)
  useEffect(() => {
    try {
      const sessionUserStr = localStorage.getItem('hrbp_current_user');
      if (sessionUserStr) {
        const u = JSON.parse(sessionUserStr);
        if (
          u.role === 'admin' ||
          u.email === 'admin@example.com' ||
          u.email === 'deepakwagh5252@gmail.com' ||
          u.email === adminEmailSetting
        ) {
          setIsAdminAuthenticated(true);
        }
      }
    } catch {}
  }, [adminEmailSetting]);

  const handleAdminAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPasswordInput.trim() === 'admin123' || adminPasswordInput.trim() === 'hrbp2026') {
      setIsAdminAuthenticated(true);
      setAdminAuthError('');
    } else {
      setAdminAuthError('Invalid administrator credentials. (Default: admin123)');
    }
  };

  // Section 1: Add New User -> inserts with is_active=true, access_granted_at=now()
  const handleGrantAccess = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail.trim() || !newName.trim()) return;

    const emailClean = newEmail.trim().toLowerCase();
    const nowIso = new Date().toISOString();
    const existing = users.find((u) => u.email.toLowerCase() === emailClean);

    if (existing) {
      setUsers(
        users.map((u) =>
          u.email.toLowerCase() === emailClean ? { ...u, is_active: true } : u
        )
      );
      setFeedbackMsg(`Access restored for ${newName} (${emailClean})`);
    } else {
      const newUser: User = {
        id: `usr-${Date.now()}`,
        email: emailClean,
        name: newName.trim(),
        access_granted_at: nowIso,
        is_active: true,
        role: 'user',
        progress_pct: 0,
      };

      try {
        await supabase.from('users').insert([newUser]);
      } catch (err) {
        // fallback to local state
      }

      setUsers([newUser, ...users]);
      setFeedbackMsg(`Access successfully granted to ${newName} (${emailClean})`);
    }

    setNewEmail('');
    setNewName('');
    setTimeout(() => setFeedbackMsg(''), 4000);
  };

  // Action buttons: Revoke / Restore
  const handleToggleStatus = async (id: string) => {
    const target = users.find((u) => u.id === id);
    if (!target) return;
    const nextStatus = !target.is_active;

    try {
      await supabase.from('users').update({ is_active: nextStatus }).eq('id', id);
    } catch (err) {}

    setUsers(
      users.map((u) => (u.id === id ? { ...u, is_active: nextStatus } : u))
    );
  };

  // Section 4: Save settings
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem('hrbp_admin_email', adminEmailSetting);
      localStorage.setItem('hrbp_exchange_rate', String(exchangeRateSetting));
    } catch {}
    setSettingsSavedMsg('Administrative settings successfully updated.');
    setTimeout(() => setSettingsSavedMsg(''), 3000);
  };

  // Section 3: Stats cards
  const totalUsers = users.length;
  const activeUsers = users.filter((u) => u.is_active).length;
  const avgCompletion =
    totalUsers > 0
      ? Math.round(users.reduce((acc, u) => acc + (u.progress_pct || 0), 0) / totalUsers)
      : 0;

  // Protected Gateway Screen
  if (!isAdminAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center px-4 py-12">
        <div className="max-w-md w-full bg-white rounded-xl border border-slate-200 shadow-xl p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-purple-50 text-purple-600 mb-2">
              <KeyRound className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              Admin Gateway Authorization
            </h1>
            <p className="text-xs text-slate-500">
              Authorized program administrators only.
            </p>
          </div>

          {adminAuthError && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-700">
              {adminAuthError}
            </div>
          )}

          <form onSubmit={handleAdminAuth} className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-slate-700">
                  Admin Security Password
                </label>
                <span className="text-[11px] text-emerald-600 font-medium">
                  Key: <strong className="font-mono">admin123</strong>
                </span>
              </div>
              <div className="relative">
                <input
                  type={showAdminPass ? 'text' : 'password'}
                  required
                  placeholder="admin123"
                  value={adminPasswordInput}
                  onChange={(e) => setAdminPasswordInput(e.target.value)}
                  className="w-full pl-3 pr-10 py-2 text-xs border border-slate-300 rounded-lg focus:outline-blue-600 text-slate-900 font-mono bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowAdminPass(!showAdminPass)}
                  className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
                  title={showAdminPass ? 'Hide password' : 'Show password'}
                >
                  {showAdminPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg shadow-sm transition-colors cursor-pointer"
            >
              Unlock Admin Panel (admin123)
            </button>
          </form>

          <div className="text-center pt-2">
            <Link to="/dashboard" className="text-xs text-slate-500 hover:text-slate-900">
              ← Return to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Admin Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              to="/dashboard"
              className="p-1.5 rounded-md hover:bg-slate-100 text-slate-600"
              title="Return to Dashboard"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <span className="text-base font-bold text-slate-900">
              Program Administration &amp; Access Control
            </span>
            <span className="text-xs font-mono bg-purple-50 text-purple-700 border border-purple-200 px-2 py-0.5 rounded">
              Super Admin Mode
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/admin/orders"
              className="px-3.5 py-1.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-md shadow-xs transition-colors flex items-center gap-1.5"
            >
              <span>📦 Orders &amp; Seats</span>
            </Link>
            <Link
              to="/admin/certificates"
              className="px-3.5 py-1.5 text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-md shadow-xs transition-colors flex items-center gap-1.5"
            >
              <span>🎓 Certificates</span>
            </Link>
            <Link
              to="/dashboard"
              className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
            >
              Go to Learner Dashboard
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full flex-1 space-y-6">
        {/* ========================================================= */}
        {/* SECTION 3: Stats Cards */}
        {/* ========================================================= */}
        <div>
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            Section 3 — Platform Metrics
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-2xs">
              <span className="text-xs text-slate-500 font-medium block">Total Users</span>
              <span className="text-2xl font-bold font-mono text-slate-900 tabular-nums">
                {totalUsers}
              </span>
            </div>
            <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-2xs">
              <span className="text-xs text-slate-500 font-medium block">Active Users</span>
              <span className="text-2xl font-bold font-mono text-emerald-600 tabular-nums">
                {activeUsers}
              </span>
            </div>
            <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-2xs">
              <span className="text-xs text-slate-500 font-medium block">Avg Completion %</span>
              <span className="text-2xl font-bold font-mono text-blue-600 tabular-nums">
                {avgCompletion}%
              </span>
            </div>
          </div>
        </div>

        {/* Feedback Alert */}
        {feedbackMsg && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{feedbackMsg}</span>
          </div>
        )}

        {/* ========================================================= */}
        {/* SECTION 1: Add New User */}
        {/* ========================================================= */}
        <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-2xs space-y-3">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
            <UserPlus className="w-4 h-4 text-blue-600" />
            <span>Section 1 — Add New User</span>
          </div>
          <p className="text-xs text-slate-500">
            Grant program access by adding learner email and name into the authorized participant roster.
          </p>

          <form onSubmit={handleGrantAccess} className="flex flex-wrap items-center gap-3 pt-1">
            <input
              type="email"
              required
              placeholder="Learner Work Email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              className="px-3 py-1.5 text-xs border border-slate-300 rounded focus:outline-blue-600 w-64"
            />
            <input
              type="text"
              required
              placeholder="Learner Full Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="px-3 py-1.5 text-xs border border-slate-300 rounded focus:outline-blue-600 w-64"
            />
            <button
              type="submit"
              className="px-4 py-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded shadow-xs transition-colors"
            >
              Grant Access
            </button>
          </form>
        </div>

        {/* ========================================================= */}
        {/* SECTION 2: Active Users Table */}
        {/* ========================================================= */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-sm text-slate-900">
              <Users className="w-4 h-4 text-slate-600" />
              <span>Section 2 — Active Users</span>
            </div>
            <span className="text-xs text-slate-500 font-mono">
              {users.length} Users Listed
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead className="bg-slate-50 text-slate-700 border-b border-slate-200 font-semibold">
                <tr>
                  <th className="p-3">Email</th>
                  <th className="p-3">Name</th>
                  <th className="p-3">Access Date</th>
                  <th className="p-3 text-right">Progress %</th>
                  <th className="p-3 text-center">Status</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/60">
                    <td className="p-3 font-mono text-slate-700">{u.email}</td>
                    <td className="p-3 font-semibold text-slate-900">
                      {u.name} {u.role === 'admin' && <span className="text-[10px] text-purple-600 font-mono">(Admin)</span>}
                    </td>
                    <td className="p-3 font-mono text-slate-500">
                      {u.access_granted_at ? u.access_granted_at.split('T')[0] : '2026-10-01'}
                    </td>
                    <td className="p-3 text-right font-mono font-bold">
                      {u.progress_pct || 0}%
                    </td>
                    <td className="p-3 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          u.is_active
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}
                      >
                        {u.is_active ? 'Active' : 'Revoked'}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(u.id)}
                        className={`text-xs font-semibold hover:underline ${
                          u.is_active ? 'text-rose-600' : 'text-emerald-600'
                        }`}
                      >
                        {u.is_active ? 'Revoke' : 'Restore'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ========================================================= */}
        {/* SECTION 4: Settings */}
        {/* ========================================================= */}
        <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
            <Settings className="w-4 h-4 text-slate-600" />
            <span>Section 4 — Settings</span>
          </div>

          {settingsSavedMsg && (
            <div className="p-2.5 bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 rounded">
              {settingsSavedMsg}
            </div>
          )}

          <form onSubmit={handleSaveSettings} className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>Admin Email</span>
              </label>
              <input
                type="email"
                required
                value={adminEmailSetting}
                onChange={(e) => setAdminEmailSetting(e.target.value)}
                className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:outline-blue-600 text-slate-900"
              />
              <span className="text-[11px] text-slate-400 mt-0.5 block">
                Primary notification and supervisor email for access requests.
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-slate-400" />
                <span>Currency Exchange Rate (USD to INR)</span>
              </label>
              <input
                type="number"
                step="0.1"
                min="1"
                required
                value={exchangeRateSetting}
                onChange={(e) => setExchangeRateSetting(Number(e.target.value))}
                className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:outline-blue-600 font-mono text-slate-900"
              />
              <span className="text-[11px] text-slate-400 mt-0.5 block">
                Default: 83.5 INR per 1 USD for compensation converters.
              </span>
            </div>

            <div className="sm:col-span-2 pt-1">
              <button
                type="submit"
                className="px-4 py-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded shadow-xs transition-colors"
              >
                Save Settings
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};
