import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  getOrders,
  getPricingSettings,
  updatePricingSettings,
  markOrderAsPaid,
  approveOrder,
  rejectOrder,
  createOrder,
  bulkApproveOrders,
  getAuditLogs,
  recalculateSeatsUsed,
} from '../lib/ordersService';
import { Order, OrderAuditLog, PricingSettings, OrderStatus, PriceTier, Region } from '../types/hrbp';
import {
  Flame,
  Shield,
  Search,
  Filter,
  Download,
  Plus,
  Users,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowLeft,
  KeyRound,
  Eye,
  EyeOff,
  RefreshCw,
  FileSpreadsheet,
  Upload,
  AlertCircle,
  Check,
  ChevronRight,
  ChevronDown,
  Info,
  DollarSign,
  TrendingUp,
  Mail,
  Copy,
} from 'lucide-react';

export const AdminOrdersPanel: React.FC = () => {
  const navigate = useNavigate();

  // Admin authentication state
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminPasswordInput, setAdminPasswordInput] = useState('admin123');
  const [showAdminPass, setShowAdminPass] = useState(true);
  const [adminAuthError, setAdminAuthError] = useState('');

  // Pricing & Seats state
  const [pricingSettings, setPricingSettings] = useState<PricingSettings | null>(null);
  const [editableSettings, setEditableSettings] = useState<PricingSettings | null>(null);
  const [isEditingSettings, setIsEditingSettings] = useState(false);
  const [settingsSavedMsg, setSettingsSavedMsg] = useState('');

  // Orders list state
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [approvingOrderIds, setApprovingOrderIds] = useState<Set<string>>(new Set());
  const [isRecalculating, setIsRecalculating] = useState(false);

  // Action Modals state
  const [markPaidModalOrder, setMarkPaidModalOrder] = useState<Order | null>(null);
  const [paymentRefInput, setPaymentRefInput] = useState('');

  const [rejectModalOrder, setRejectModalOrder] = useState<Order | null>(null);
  const [rejectReasonInput, setRejectReasonInput] = useState('');

  const [auditLogModalOrder, setAuditLogModalOrder] = useState<Order | null>(null);
  const [orderAuditLogs, setOrderAuditLogs] = useState<OrderAuditLog[]>([]);
  const [loadingAuditLogs, setLoadingAuditLogs] = useState(false);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [manualOrderForm, setManualOrderForm] = useState<{
    email: string;
    full_name: string;
    phone: string;
    region: Region;
    price_tier: PriceTier;
    amount: number;
    currency: 'INR' | 'USD';
    status: OrderStatus;
    payment_reference: string;
    notes: string;
  }>({
    email: '',
    full_name: '',
    phone: '',
    region: 'IN',
    price_tier: 'early_bird',
    amount: 1500,
    currency: 'INR',
    status: 'draft',
    payment_reference: '',
    notes: '',
  });

  // Bulk onboarding state
  const [bulkEmailsInput, setBulkEmailsInput] = useState('');
  const [bulkTier, setBulkTier] = useState<PriceTier>('early_bird');
  const [bulkRegion, setBulkRegion] = useState<Region>('IN');
  const [bulkProcessing, setBulkProcessing] = useState(false);
  const [bulkSummary, setBulkSummary] = useState<{
    approvedCount: number;
    remainingSeats: number;
    errorCount: number;
  } | null>(null);

  // Success Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Check admin session on mount
  useEffect(() => {
    try {
      const sessionUserStr = localStorage.getItem('hrbp_current_user');
      if (sessionUserStr) {
        const u = JSON.parse(sessionUserStr);
        if (
          u.role === 'admin' ||
          u.email === 'admin@example.com' ||
          u.email === 'deepakwagh5252@gmail.com' ||
          u.email?.includes('admin')
        ) {
          setIsAdminAuthenticated(true);
        }
      }
    } catch {}
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [pSettings, allOrders] = await Promise.all([
        getPricingSettings(),
        getOrders(),
      ]);
      setPricingSettings(pSettings);
      setEditableSettings(pSettings);
      setOrders(allOrders);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdminAuthenticated) {
      loadData();
    }
  }, [isAdminAuthenticated]);

  // Real-time synchronization across browser tabs and components
  useEffect(() => {
    const handleSettingsUpdate = () => {
      getPricingSettings().then((p) => {
        setPricingSettings(p);
        setEditableSettings(p);
      });
      getOrders().then((ord) => setOrders(ord));
    };
    window.addEventListener('hrbp_pricing_settings_updated', handleSettingsUpdate);
    window.addEventListener('storage', handleSettingsUpdate);
    return () => {
      window.removeEventListener('hrbp_pricing_settings_updated', handleSettingsUpdate);
      window.removeEventListener('storage', handleSettingsUpdate);
    };
  }, []);

  const handleAdminAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPasswordInput.trim() === 'admin123' || adminPasswordInput.trim() === 'hrbp2026') {
      setIsAdminAuthenticated(true);
      setAdminAuthError('');
    } else {
      setAdminAuthError('Invalid administrator credentials. (Default: admin123)');
    }
  };

  // 1. Seats & Pricing Settings update
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editableSettings) return;

    try {
      const updated = await updatePricingSettings(editableSettings);
      setPricingSettings(updated);
      setEditableSettings(updated);
      setIsEditingSettings(false);
      setSettingsSavedMsg('Pricing settings & seat limits saved successfully!');
      setTimeout(() => setSettingsSavedMsg(''), 4000);
      showToast('Pricing settings updated successfully.');
    } catch (err: any) {
      alert('Error updating settings: ' + err.message);
    }
  };

  // 1.1 Recalculate Seats Used Admin Repair Utility
  const handleRecalculateSeats = async () => {
    setIsRecalculating(true);
    try {
      const res = await recalculateSeatsUsed();
      await loadData();
      showToast(
        `Seats Recalculated: ${res.approvedEarlyBirdCount} approved Early-Bird orders verified. Counter set to ${res.newUsed} (was ${res.previousUsed}).`
      );
    } catch (err: any) {
      alert('Error recalculating seats: ' + err.message);
    } finally {
      setIsRecalculating(false);
    }
  };

  // 2. Mark as Paid action
  const handleConfirmMarkPaid = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!markPaidModalOrder) return;

    try {
      const updated = await markOrderAsPaid(
        markPaidModalOrder.id,
        paymentRefInput.trim() || 'MANUAL_VERIFIED',
        'deepakwagh5252@gmail.com'
      );
      if (updated) {
        setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
        showToast(`Order for ${updated.email} marked as PAID.`);
      }
      setMarkPaidModalOrder(null);
      setPaymentRefInput('');
    } catch (err: any) {
      alert(err.message);
    }
  };

  // 3. Approve action with double-click prevention & atomic seat increment
  const handleApprove = async (order: Order) => {
    if (approvingOrderIds.has(order.id)) return;
    setApprovingOrderIds((prev) => new Set(prev).add(order.id));

    try {
      const updated = await approveOrder(order.id, 'deepakwagh5252@gmail.com');
      if (updated) {
        await loadData();
        showToast(
          `Access granted to ${order.email} · Tier: ${
            order.price_tier === 'early_bird'
              ? 'Early-Bird (+1 Seat Used)'
              : 'Regular Tier (No Seat Increment)'
          }`
        );
      }
    } catch (err: any) {
      alert('Error approving order: ' + err.message);
    } finally {
      setApprovingOrderIds((prev) => {
        const next = new Set(prev);
        next.delete(order.id);
        return next;
      });
    }
  };

  // 4. Reject action
  const handleConfirmReject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectModalOrder) return;

    try {
      const updated = await rejectOrder(
        rejectModalOrder.id,
        rejectReasonInput.trim() || 'Payment unconfirmed / rejected by administrator',
        'deepakwagh5252@gmail.com'
      );
      if (updated) {
        setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
        showToast(`Order for ${updated.email} marked as REJECTED.`);
      }
      setRejectModalOrder(null);
      setRejectReasonInput('');
    } catch (err: any) {
      alert(err.message);
    }
  };

  // 5. Open Audit Logs
  const handleOpenAuditLog = async (order: Order) => {
    setAuditLogModalOrder(order);
    setLoadingAuditLogs(true);
    try {
      const logs = await getAuditLogs(order.id);
      setOrderAuditLogs(logs);
    } finally {
      setLoadingAuditLogs(false);
    }
  };

  // 6. Manual Create Order
  const handleManualCreateOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualOrderForm.email.trim()) return;

    try {
      const created = await createOrder({
        email: manualOrderForm.email.trim().toLowerCase(),
        full_name: manualOrderForm.full_name.trim() || null,
        phone: manualOrderForm.phone.trim() || null,
        region: manualOrderForm.region,
        price_tier: manualOrderForm.price_tier,
        amount: Number(manualOrderForm.amount),
        currency: manualOrderForm.currency,
        status: manualOrderForm.status,
        payment_reference: manualOrderForm.payment_reference.trim() || null,
        notes: manualOrderForm.notes.trim() || null,
        performed_by: 'deepakwagh5252@gmail.com',
      });

      setOrders((prev) => [created, ...prev]);
      const p = await getPricingSettings();
      setPricingSettings(p);
      setEditableSettings(p);

      setIsCreateModalOpen(false);
      showToast(`Order created for ${created.email}${created.status === 'approved' ? ' (Access Granted)' : ''}`);
      setManualOrderForm({
        email: '',
        full_name: '',
        phone: '',
        region: 'IN',
        price_tier: 'early_bird',
        amount: 1500,
        currency: 'INR',
        status: 'draft',
        payment_reference: '',
        notes: '',
      });
    } catch (err: any) {
      alert('Error creating order: ' + err.message);
    }
  };

  // 7. Bulk Approval Tool
  const handleBulkApprove = async () => {
    const rawLines = bulkEmailsInput
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    if (rawLines.length === 0) {
      alert('Please enter at least one email or upload a CSV file.');
      return;
    }

    setBulkProcessing(true);
    setBulkSummary(null);

    const entries = rawLines.map((line) => {
      // Check if line contains "email, name" or just email
      const parts = line.split(/[,\t]/).map((p) => p.trim());
      if (parts.length >= 2 && parts[0].includes('@')) {
        return { email: parts[0], full_name: parts[1] };
      }
      return { email: parts[0] };
    });

    try {
      const result = await bulkApproveOrders({
        entries,
        price_tier: bulkTier,
        region: bulkRegion,
        performed_by: 'deepakwagh5252@gmail.com',
      });

      setBulkSummary(result);
      showToast(`Bulk completed: ${result.approvedCount} approved, ${result.errorCount} skipped.`);

      // Refresh data
      await loadData();
    } catch (err: any) {
      alert('Bulk approval error: ' + err.message);
    } finally {
      setBulkProcessing(false);
    }
  };

  // CSV File upload for bulk onboarding
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (!text) return;

      const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
      const emailList: string[] = [];

      // Check for header
      let emailColIndex = 0;
      let nameColIndex = 1;

      if (lines.length > 0) {
        const header = lines[0].toLowerCase().split(',');
        const emailIdx = header.findIndex((h) => h.includes('email'));
        const nameIdx = header.findIndex((h) => h.includes('name'));
        if (emailIdx !== -1) emailColIndex = emailIdx;
        if (nameIdx !== -1) nameColIndex = nameIdx;
      }

      for (let i = 1; i < lines.length; i++) {
        const cols = lines[i].split(',').map((c) => c.replace(/['"]/g, '').trim());
        const email = cols[emailColIndex];
        const name = cols[nameColIndex] || '';
        if (email && email.includes('@')) {
          emailList.push(name ? `${email}, ${name}` : email);
        }
      }

      setBulkEmailsInput(emailList.join('\n'));
      showToast(`Imported ${emailList.length} emails from CSV.`);
    };
    reader.readAsText(file);
  };

  // 8. CSV Export of All Orders
  const handleExportCSV = () => {
    if (orders.length === 0) {
      alert('No orders available to export.');
      return;
    }

    const headers = [
      'id',
      'email',
      'full_name',
      'phone',
      'region',
      'price_tier',
      'amount',
      'currency',
      'status',
      'payment_reference',
      'notes',
      'created_at',
      'paid_at',
      'approved_at',
      'approved_by',
      'rejected_reason',
    ];

    const rows = orders.map((o) => [
      o.id,
      o.email,
      `"${(o.full_name || '').replace(/"/g, '""')}"`,
      `"${(o.phone || '').replace(/"/g, '""')}"`,
      o.region,
      o.price_tier,
      o.amount,
      o.currency,
      o.status,
      `"${(o.payment_reference || '').replace(/"/g, '""')}"`,
      `"${(o.notes || '').replace(/"/g, '""')}"`,
      o.created_at,
      o.paid_at || '',
      o.approved_at || '',
      o.approved_by || '',
      `"${(o.rejected_reason || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `orders_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Orders exported to CSV.');
  };

  // Filtered orders list
  const filteredOrders = useMemo(() => {
    let result = orders;
    if (statusFilter !== 'all') {
      result = result.filter((o) => o.status === statusFilter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (o) =>
          o.email.toLowerCase().includes(q) ||
          (o.full_name && o.full_name.toLowerCase().includes(q)) ||
          (o.payment_reference && o.payment_reference.toLowerCase().includes(q))
      );
    }
    return result;
  }, [orders, statusFilter, searchQuery]);

  // Status counts
  const counts = useMemo(() => {
    return {
      all: orders.length,
      draft: orders.filter((o) => o.status === 'draft').length,
      paid: orders.filter((o) => o.status === 'paid').length,
      approved: orders.filter((o) => o.status === 'approved').length,
      rejected: orders.filter((o) => o.status === 'rejected').length,
    };
  }, [orders]);

  // Auth gate
  if (!isAdminAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col justify-center items-center px-4 py-12">
        <div className="max-w-md w-full bg-slate-850 rounded-2xl border border-slate-700 shadow-2xl p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 mx-auto flex items-center justify-center">
              <Shield className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              Administrator Access
            </h1>
            <p className="text-xs text-slate-400">
              Orders, Seat Tracking &amp; Cohort Approval Gateway
            </p>
          </div>

          {adminAuthError && (
            <div className="p-3 bg-rose-950/60 border border-rose-800 rounded-lg text-xs text-rose-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{adminAuthError}</span>
            </div>
          )}

          <form onSubmit={handleAdminAuth} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Admin Passkey
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type={showAdminPass ? 'text' : 'password'}
                  value={adminPasswordInput}
                  onChange={(e) => setAdminPasswordInput(e.target.value)}
                  className="w-full pl-9 pr-10 py-2.5 text-xs bg-slate-900 border border-slate-700 rounded-lg text-white font-mono"
                  placeholder="admin123"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowAdminPass(!showAdminPass)}
                  className="absolute right-3 top-3 text-slate-400 hover:text-white"
                >
                  {showAdminPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg transition-colors cursor-pointer"
            >
              Unlock Orders Panel
            </button>
          </form>

          <div className="text-center pt-2">
            <Link to="/login" className="text-xs text-slate-400 hover:text-white">
              ← Return to Participant Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const seatsUsed = pricingSettings?.early_bird_seats_used ?? 0;
  const seatsTotal = pricingSettings?.early_bird_seats_total ?? 200;
  const seatsRemaining = Math.max(0, seatsTotal - seatsUsed);
  const seatsPct = Math.min(100, Math.round((seatsUsed / seatsTotal) * 100));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-900 text-emerald-100 px-4 py-3 rounded-xl shadow-2xl border border-emerald-700 text-xs font-bold flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* TOP ADMIN NAVIGATION */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              to="/admin"
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
              title="Return to User Roster"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm text-white">PRO HR Admin</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Orders &amp; Approvals
                </span>
              </div>
              <span className="text-[11px] text-slate-400">
                Logged in as deepakwagh5252@gmail.com
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to="/admin"
              className="px-3 py-1.5 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <Users className="w-3.5 h-3.5" />
              <span>User Roster</span>
            </Link>
            <Link
              to="/admin/certificates"
              className="px-3 py-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 hover:bg-amber-950/40 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <span>🎓 Certificates</span>
            </Link>
            <Link
              to="/dashboard"
              className="px-3 py-1.5 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            >
              Dashboard
            </Link>
            <Link
              to="/"
              className="px-3 py-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 hover:bg-indigo-950/40 rounded-lg transition-colors"
            >
              Public Site ↗
            </Link>
            <button
              onClick={() => setIsAdminAuthenticated(false)}
              className="px-3 py-1.5 text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 rounded-lg transition-colors cursor-pointer"
            >
              Lock Panel
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* ============================================================= */}
        {/* SECTION 1: SEATS DASHBOARD & PRICING SETTINGS */}
        {/* ============================================================= */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-400" />
                <h2 className="text-xl font-extrabold text-white">
                  Early-Bird Seats &amp; Pricing Controls
                </h2>
              </div>
              <p className="text-xs text-slate-400">
                Track remaining promotional capacity and edit live landing page prices.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleRecalculateSeats}
                disabled={isRecalculating}
                className="px-3.5 py-1.5 text-xs font-bold rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50 shadow-sm"
                title="Audit and resync early_bird_seats_used to match approved Early-Bird orders count"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRecalculating ? 'animate-spin' : ''}`} />
                <span>{isRecalculating ? 'Recalculating...' : 'Recalculate Seats Used'}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsEditingSettings(!isEditingSettings)}
                className="px-3.5 py-1.5 text-xs font-bold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors cursor-pointer"
              >
                {isEditingSettings ? 'Cancel Editing' : 'Edit Pricing & Limits'}
              </button>
              <button
                type="button"
                onClick={loadData}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
                title="Refresh from Database"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {settingsSavedMsg && (
            <div className="p-3 bg-emerald-950/60 border border-emerald-800 rounded-xl text-xs text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{settingsSavedMsg}</span>
            </div>
          )}

          {/* Seats Progress Bar */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                  Early-Bird Allocation
                </span>
                <span className="text-2xl font-black font-mono text-white">
                  {seatsUsed} / {seatsTotal} used
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-400 block font-medium">Remaining Seats</span>
                <span
                  className={`text-2xl font-black font-mono ${
                    seatsRemaining > 20 ? 'text-emerald-400' : 'text-amber-400'
                  }`}
                >
                  {seatsRemaining} left
                </span>
              </div>
            </div>

            <div className="w-full bg-slate-800 rounded-full h-3.5 overflow-hidden">
              <div
                className={`h-full transition-all duration-500 rounded-full ${
                  seatsPct >= 90
                    ? 'bg-rose-500'
                    : seatsPct >= 70
                    ? 'bg-amber-400'
                    : 'bg-emerald-500'
                }`}
                style={{ width: `${seatsPct}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-slate-500 font-mono">
              <span>0 claimed</span>
              <span>{seatsPct}% capacity claimed</span>
              <span>{seatsTotal} total max</span>
            </div>
          </div>

          {/* Settings Editor Form */}
          {isEditingSettings && editableSettings && (
            <form onSubmit={handleSaveSettings} className="bg-slate-950 border border-indigo-900/60 rounded-2xl p-5 space-y-4">
              <div className="border-b border-slate-800 pb-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                  Update Live Pricing &amp; Capacity
                </h4>
                <p className="text-[11px] text-slate-400">
                  Changes save directly to Supabase pricing_settings and sync to the public landing page.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    Early-Bird Total Seats
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={editableSettings.early_bird_seats_total}
                    onChange={(e) =>
                      setEditableSettings({
                        ...editableSettings,
                        early_bird_seats_total: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-1.5 text-xs bg-slate-900 border border-slate-700 rounded-lg text-white font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    Early-Bird Seats Used
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={editableSettings.early_bird_seats_used}
                    onChange={(e) =>
                      setEditableSettings({
                        ...editableSettings,
                        early_bird_seats_used: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-1.5 text-xs bg-slate-900 border border-slate-700 rounded-lg text-white font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    Early-Bird Price (INR)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={editableSettings.early_bird_price_inr}
                    onChange={(e) =>
                      setEditableSettings({
                        ...editableSettings,
                        early_bird_price_inr: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-1.5 text-xs bg-slate-900 border border-slate-700 rounded-lg text-white font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    Regular Price (INR)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={editableSettings.regular_price_inr}
                    onChange={(e) =>
                      setEditableSettings({
                        ...editableSettings,
                        regular_price_inr: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-1.5 text-xs bg-slate-900 border border-slate-700 rounded-lg text-white font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    Early-Bird Price (USD)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={editableSettings.early_bird_price_usd}
                    onChange={(e) =>
                      setEditableSettings({
                        ...editableSettings,
                        early_bird_price_usd: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-1.5 text-xs bg-slate-900 border border-slate-700 rounded-lg text-white font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    Regular Price (USD)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={editableSettings.regular_price_usd}
                    onChange={(e) =>
                      setEditableSettings({
                        ...editableSettings,
                        regular_price_usd: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-1.5 text-xs bg-slate-900 border border-slate-700 rounded-lg text-white font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    USD to INR Conversion Rate
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={editableSettings.usd_to_inr_rate}
                    onChange={(e) =>
                      setEditableSettings({
                        ...editableSettings,
                        usd_to_inr_rate: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-1.5 text-xs bg-slate-900 border border-slate-700 rounded-lg text-white font-mono"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditingSettings(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors cursor-pointer"
                >
                  Save Settings to Database
                </button>
              </div>
            </form>
          )}

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Early-Bird INR</span>
              <span className="text-lg font-black text-white font-mono">
                ₹{pricingSettings?.early_bird_price_inr.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Regular INR</span>
              <span className="text-lg font-black text-slate-400 font-mono">
                ₹{pricingSettings?.regular_price_inr.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Early-Bird USD</span>
              <span className="text-lg font-black text-white font-mono">
                ${pricingSettings?.early_bird_price_usd}
              </span>
            </div>
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">USD/INR Rate</span>
              <span className="text-lg font-black text-indigo-400 font-mono">
                {pricingSettings?.usd_to_inr_rate}
              </span>
            </div>
          </div>
        </section>

        {/* ============================================================= */}
        {/* SECTION 2: ORDERS MANAGEMENT TABLE */}
        {/* ============================================================= */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
                <span>Orders Pipeline &amp; Approvals</span>
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                  {filteredOrders.length} records
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Review payment references, approve active cohort access, or reject invalid orders.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setIsCreateModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Create Order</span>
              </button>

              <button
                type="button"
                onClick={handleExportCSV}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>

          {/* Filters & Search Toolbar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2">
            {/* Status Pills */}
            <div className="flex flex-wrap items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => setStatusFilter('all')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  statusFilter === 'all'
                    ? 'bg-slate-800 text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                All ({counts.all})
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('draft')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  statusFilter === 'draft'
                    ? 'bg-amber-950 text-amber-300 border border-amber-800 shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Draft ({counts.draft})
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('paid')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  statusFilter === 'paid'
                    ? 'bg-blue-950 text-blue-300 border border-blue-800 shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Paid ({counts.paid})
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('approved')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  statusFilter === 'approved'
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-800 shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Approved ({counts.approved})
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('rejected')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  statusFilter === 'rejected'
                    ? 'bg-rose-950 text-rose-300 border border-rose-800 shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Rejected ({counts.rejected})
              </button>
            </div>

            {/* Search */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search email, name, ref..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-xs text-left border-collapse">
              <thead className="bg-slate-950 text-slate-400 uppercase font-bold border-b border-slate-800">
                <tr>
                  <th className="p-3">Email &amp; Participant</th>
                  <th className="p-3">Region</th>
                  <th className="p-3">Tier</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Payment Ref</th>
                  <th className="p-3">Created</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-slate-500">
                      No orders found matching the filter criteria.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => {
                    const statusBadge = {
                      draft: 'bg-amber-950/60 text-amber-300 border-amber-800',
                      paid: 'bg-blue-950/60 text-blue-300 border-blue-800',
                      approved: 'bg-emerald-950/60 text-emerald-300 border-emerald-800',
                      rejected: 'bg-rose-950/60 text-rose-300 border-rose-800',
                    }[order.status];

                    return (
                      <tr key={order.id} className="hover:bg-slate-850/60 transition-colors">
                        <td className="p-3">
                          <div className="font-bold text-white">{order.email}</div>
                          {order.full_name && (
                            <div className="text-[11px] text-slate-400">{order.full_name}</div>
                          )}
                        </td>
                        <td className="p-3">
                          <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                            {order.region}
                          </span>
                        </td>
                        <td className="p-3">
                          {order.price_tier === 'early_bird' ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-amber-500/15 text-amber-300 border border-amber-500/40 shadow-xs uppercase tracking-wider">
                              <Flame className="w-3 h-3 text-amber-400 shrink-0" />
                              <span>Early Bird</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-800 text-slate-300 border border-slate-700 uppercase tracking-wider">
                              <span>Regular</span>
                            </span>
                          )}
                        </td>
                        <td className="p-3 font-mono font-bold text-white">
                          {order.currency === 'INR' ? `₹${order.amount}` : `$${order.amount}`}
                        </td>
                        <td className="p-3">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${statusBadge}`}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td className="p-3 text-slate-400 font-mono text-[11px]">
                          {order.payment_reference || <span className="text-slate-600">-</span>}
                        </td>
                        <td className="p-3 text-slate-400 text-[11px]">
                          {new Date(order.created_at).toLocaleDateString()}
                        </td>
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {order.status === 'draft' && (
                              <button
                                type="button"
                                onClick={() => {
                                  setMarkPaidModalOrder(order);
                                  setPaymentRefInput('');
                                }}
                                className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors cursor-pointer"
                              >
                                Mark as Paid
                              </button>
                            )}

                            {order.status === 'paid' && (
                              <>
                                <button
                                  type="button"
                                  disabled={approvingOrderIds.has(order.id)}
                                  onClick={() => handleApprove(order)}
                                  className="px-3 py-1 text-[11px] font-bold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition-colors cursor-pointer disabled:opacity-50 flex items-center gap-1.5 shadow-xs"
                                  title={`Approve ${order.price_tier === 'early_bird' ? 'Early-Bird (+1 Seat Used)' : 'Regular Tier (No Seat Increment)'}`}
                                >
                                  {approvingOrderIds.has(order.id) ? (
                                    <>
                                      <RefreshCw className="w-3 h-3 animate-spin" />
                                      <span>Approving...</span>
                                    </>
                                  ) : (
                                    <>
                                      <CheckCircle2 className="w-3 h-3" />
                                      <span>Approve</span>
                                      <span
                                        className={`text-[9px] px-1.5 py-0.2 rounded font-extrabold uppercase tracking-wider ${
                                          order.price_tier === 'early_bird'
                                            ? 'bg-amber-400 text-slate-950 font-black'
                                            : 'bg-slate-700 text-slate-300 font-semibold'
                                        }`}
                                      >
                                        {order.price_tier === 'early_bird' ? 'Early Bird' : 'Regular'}
                                      </span>
                                    </>
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setRejectModalOrder(order);
                                    setRejectReasonInput('');
                                  }}
                                  className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-rose-600 hover:bg-rose-500 text-white transition-colors cursor-pointer"
                                  title="Reject order"
                                >
                                  Reject
                                </button>
                              </>
                            )}

                            <button
                              type="button"
                              onClick={() => handleOpenAuditLog(order)}
                              className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
                            >
                              Audit Log
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* ============================================================= */}
        {/* SECTION 3: BULK APPROVAL TOOL */}
        {/* ============================================================= */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-400" />
              <h2 className="text-xl font-extrabold text-white">
                Bulk Onboarding &amp; Immediate Approval Tool
              </h2>
            </div>
            <p className="text-xs text-slate-400">
              Paste a list of participant emails or upload a CSV to create approved orders and grant immediate academy login.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-300">
                  Participant Emails (one per line, or &quot;email, full_name&quot;)
                </label>
                <label className="text-xs text-indigo-400 hover:text-indigo-300 cursor-pointer flex items-center gap-1 font-semibold">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload CSV</span>
                  <input
                    type="file"
                    accept=".csv,.txt"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>
              <textarea
                rows={5}
                value={bulkEmailsInput}
                onChange={(e) => setBulkEmailsInput(e.target.value)}
                placeholder="riya.sen@company.com, Riya Sen&#10;vikram.das@startup.io, Vikram Das&#10;arjun.mehta@enterprise.org"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs font-mono text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 leading-relaxed"
              />
            </div>

            <div className="space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Target Price Tier
                </label>
                <select
                  value={bulkTier}
                  onChange={(e) => setBulkTier(e.target.value as PriceTier)}
                  className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded-lg p-2 font-medium"
                >
                  <option value="early_bird">Early-Bird (auto-switches if full)</option>
                  <option value="regular">Regular Rate</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Billing Region
                </label>
                <select
                  value={bulkRegion}
                  onChange={(e) => setBulkRegion(e.target.value as Region)}
                  className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded-lg p-2 font-medium"
                >
                  <option value="IN">🇮🇳 India (INR)</option>
                  <option value="INTL">🌐 International (USD)</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  disabled={bulkProcessing || !bulkEmailsInput.trim()}
                  onClick={handleBulkApprove}
                  className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  {bulkProcessing ? (
                    <span>Processing Batch...</span>
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Bulk Approve All</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {bulkSummary && (
            <div className="p-4 bg-emerald-950/60 border border-emerald-800 rounded-xl text-xs text-emerald-200 flex items-center justify-between">
              <div>
                <span className="font-bold">Batch Processing Complete:</span> {bulkSummary.approvedCount} emails approved, {bulkSummary.remainingSeats} early-bird seats remaining, {bulkSummary.errorCount} skipped/invalid.
              </div>
              <button
                type="button"
                onClick={() => setBulkSummary(null)}
                className="text-slate-400 hover:text-white font-bold"
              >
                ✕
              </button>
            </div>
          )}
        </section>
      </main>

      {/* ============================================================= */}
      {/* MODAL 1: MARK AS PAID */}
      {/* ============================================================= */}
      {markPaidModalOrder && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl animate-fadeIn">
            <h3 className="text-base font-bold text-white">
              Mark Order as Paid
            </h3>
            <p className="text-xs text-slate-300">
              Enter payment transaction reference (UPI, NEFT, IMPS, Stripe ID) for{' '}
              <strong className="text-white">{markPaidModalOrder.email}</strong>.
            </p>

            <form onSubmit={handleConfirmMarkPaid} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Payment Reference / Transaction ID
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. UPI/REF/2026102809"
                  value={paymentRefInput}
                  onChange={(e) => setPaymentRefInput(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white font-mono"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setMarkPaidModalOrder(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors cursor-pointer"
                >
                  Confirm Paid
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================= */}
      {/* MODAL 2: REJECT ORDER */}
      {/* ============================================================= */}
      {rejectModalOrder && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl animate-fadeIn">
            <h3 className="text-base font-bold text-white text-rose-400">
              Reject Order
            </h3>
            <p className="text-xs text-slate-300">
              State the rejection reason for order{' '}
              <strong className="text-white">{rejectModalOrder.email}</strong>.
            </p>

            <form onSubmit={handleConfirmReject} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Rejection Reason
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="e.g. Payment unconfirmed, chargeback, or duplicate submission"
                  value={rejectReasonInput}
                  onChange={(e) => setRejectReasonInput(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white font-sans"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setRejectModalOrder(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold rounded-lg bg-rose-600 hover:bg-rose-500 text-white transition-colors cursor-pointer"
                >
                  Confirm Rejection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================= */}
      {/* MODAL 3: AUDIT LOG VIEWER */}
      {/* ============================================================= */}
      {auditLogModalOrder && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white">
                  Order Audit Trail
                </h3>
                <p className="text-xs text-slate-400">
                  {auditLogModalOrder.email} · ID: {auditLogModalOrder.id}
                </p>
              </div>
              <button
                onClick={() => setAuditLogModalOrder(null)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="max-h-72 overflow-y-auto space-y-2.5 pr-1">
              {loadingAuditLogs ? (
                <p className="text-xs text-slate-500 text-center py-4">Loading audit logs...</p>
              ) : orderAuditLogs.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-4">No audit logs found for this order.</p>
              ) : (
                orderAuditLogs.map((log) => (
                  <div
                    key={log.id}
                    className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1 font-mono"
                  >
                    <div className="flex items-center justify-between text-indigo-400 font-bold">
                      <span>[{log.action.toUpperCase()}]</span>
                      <span className="text-[10px] text-slate-500">
                        {new Date(log.performed_at).toLocaleString()}
                      </span>
                    </div>
                    <div className="text-slate-300 text-[11px] font-sans">
                      {log.details || 'No details provided'}
                    </div>
                    <div className="text-[10px] text-slate-500">
                      By: {log.performed_by}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="pt-2 text-right">
              <button
                type="button"
                onClick={() => setAuditLogModalOrder(null)}
                className="px-4 py-2 text-xs font-bold rounded-lg bg-slate-800 hover:bg-slate-700 text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================= */}
      {/* MODAL 4: MANUAL ORDER CREATION */}
      {/* ============================================================= */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white">
                  + Create Manual Order
                </h3>
                <p className="text-xs text-slate-400">
                  Record bank transfers, corporate bulk invoices, or offline agreements.
                </p>
              </div>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleManualCreateOrder} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="user@company.com"
                    value={manualOrderForm.email}
                    onChange={(e) =>
                      setManualOrderForm({ ...manualOrderForm, email: e.target.value })
                    }
                    className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white"
                  />
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Rahul Verma"
                    value={manualOrderForm.full_name}
                    onChange={(e) =>
                      setManualOrderForm({ ...manualOrderForm, full_name: e.target.value })
                    }
                    className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    Region
                  </label>
                  <select
                    value={manualOrderForm.region}
                    onChange={(e) =>
                      setManualOrderForm({
                        ...manualOrderForm,
                        region: e.target.value as Region,
                        currency: e.target.value === 'IN' ? 'INR' : 'USD',
                        amount:
                          e.target.value === 'IN'
                            ? manualOrderForm.price_tier === 'early_bird'
                              ? pricingSettings?.early_bird_price_inr ?? 1500
                              : pricingSettings?.regular_price_inr ?? 1700
                            : manualOrderForm.price_tier === 'early_bird'
                            ? pricingSettings?.early_bird_price_usd ?? 25
                            : pricingSettings?.regular_price_usd ?? 45,
                      })
                    }
                    className="w-full px-2 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white"
                  >
                    <option value="IN">IN (INR)</option>
                    <option value="INTL">INTL (USD)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    Tier
                  </label>
                  <select
                    value={manualOrderForm.price_tier}
                    onChange={(e) => {
                      const tier = e.target.value as PriceTier;
                      setManualOrderForm({
                        ...manualOrderForm,
                        price_tier: tier,
                        amount:
                          manualOrderForm.currency === 'INR'
                            ? tier === 'early_bird'
                              ? pricingSettings?.early_bird_price_inr ?? 1500
                              : pricingSettings?.regular_price_inr ?? 1700
                            : tier === 'early_bird'
                            ? pricingSettings?.early_bird_price_usd ?? 25
                            : pricingSettings?.regular_price_usd ?? 45,
                      });
                    }}
                    className="w-full px-2 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white"
                  >
                    <option value="early_bird">Early-Bird</option>
                    <option value="regular">Regular</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    Amount ({manualOrderForm.currency})
                  </label>
                  <input
                    type="number"
                    value={manualOrderForm.amount}
                    onChange={(e) =>
                      setManualOrderForm({
                        ...manualOrderForm,
                        amount: Number(e.target.value),
                      })
                    }
                    className="w-full px-2 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    Status
                  </label>
                  <select
                    value={manualOrderForm.status}
                    onChange={(e) =>
                      setManualOrderForm({
                        ...manualOrderForm,
                        status: e.target.value as OrderStatus,
                      })
                    }
                    className="w-full px-2 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white"
                  >
                    <option value="draft">Draft (Unpaid)</option>
                    <option value="paid">Paid (Awaiting Approval)</option>
                    <option value="approved">Approved (Active immediately)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    Payment Reference
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. BANK-TRANSFER-8942"
                    value={manualOrderForm.payment_reference}
                    onChange={(e) =>
                      setManualOrderForm({
                        ...manualOrderForm,
                        payment_reference: e.target.value,
                      })
                    }
                    className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Notes
                </label>
                <input
                  type="text"
                  placeholder="e.g. Approved via WhatsApp verification"
                  value={manualOrderForm.notes}
                  onChange={(e) =>
                    setManualOrderForm({ ...manualOrderForm, notes: e.target.value })
                  }
                  className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors cursor-pointer"
                >
                  Create Order Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
