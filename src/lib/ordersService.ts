import { supabase, isLiveSupabase } from './supabase';
import { Order, OrderAuditLog, PricingSettings, User, OrderStatus, PriceTier, Region } from '../types/hrbp';

export const DEFAULT_PRICING_SETTINGS: PricingSettings = {
  id: '00000000-0000-0000-0000-000000000001',
  early_bird_seats_total: 200,
  early_bird_seats_used: 4, // Exactly 4 approved Early-Bird orders initially
  early_bird_price_inr: 1500,
  regular_price_inr: 1700,
  early_bird_price_usd: 25,
  regular_price_usd: 45,
  usd_to_inr_rate: 83.5,
  updated_at: new Date().toISOString(),
};

export const INITIAL_DEMO_ORDERS: Order[] = [
  {
    id: 'ord-101',
    email: 'priya.sharma@tcs.com',
    full_name: 'Priya Sharma',
    phone: '+91 98201 44521',
    region: 'IN',
    price_tier: 'early_bird',
    amount: 1500,
    currency: 'INR',
    status: 'approved',
    payment_reference: 'UPI/REF/984721908234',
    notes: 'Requested access via UPI payment',
    created_at: new Date(Date.now() - 3600000 * 28).toISOString(),
    paid_at: new Date(Date.now() - 3600000 * 25).toISOString(),
    approved_at: new Date(Date.now() - 3600000 * 24).toISOString(),
    approved_by: 'deepakwagh5252@gmail.com',
    rejected_reason: null,
  },
  {
    id: 'ord-102',
    email: 'david.miller@accenture.com',
    full_name: 'David Miller',
    phone: '+1 415 555 0192',
    region: 'INTL',
    price_tier: 'early_bird',
    amount: 25,
    currency: 'USD',
    status: 'approved',
    payment_reference: 'STRIPE_PI_9482910482',
    notes: 'Corporate reimbursement invoice requested',
    created_at: new Date(Date.now() - 3600000 * 24).toISOString(),
    paid_at: new Date(Date.now() - 3600000 * 20).toISOString(),
    approved_at: new Date(Date.now() - 3600000 * 18).toISOString(),
    approved_by: 'deepakwagh5252@gmail.com',
    rejected_reason: null,
  },
  {
    id: 'ord-104',
    email: 'sneha.kulkarni@wipro.com',
    full_name: 'Sneha Kulkarni',
    phone: '+91 97654 32109',
    region: 'IN',
    price_tier: 'early_bird',
    amount: 1500,
    currency: 'INR',
    status: 'approved',
    payment_reference: 'IMPS/REF/481920491823',
    notes: 'Approved during Q2 HR cohort review',
    created_at: new Date(Date.now() - 3600000 * 16).toISOString(),
    paid_at: new Date(Date.now() - 3600000 * 14).toISOString(),
    approved_at: new Date(Date.now() - 3600000 * 12).toISOString(),
    approved_by: 'deepakwagh5252@gmail.com',
    rejected_reason: null,
  },
  {
    id: 'ord-105',
    email: 'rajesh.verma@swiggy.com',
    full_name: 'Rajesh Verma',
    phone: '+91 99887 76655',
    region: 'IN',
    price_tier: 'early_bird',
    amount: 1500,
    currency: 'INR',
    status: 'approved',
    payment_reference: 'UPI/REF/772819401823',
    notes: 'People Operations Lead at Swiggy',
    created_at: new Date(Date.now() - 3600000 * 10).toISOString(),
    paid_at: new Date(Date.now() - 3600000 * 8).toISOString(),
    approved_at: new Date(Date.now() - 3600000 * 6).toISOString(),
    approved_by: 'deepakwagh5252@gmail.com',
    rejected_reason: null,
  },
  {
    id: 'ord-106',
    email: 'rohan.mehra@zomato.com',
    full_name: 'Rohan Mehra',
    phone: '+91 98112 33445',
    region: 'IN',
    price_tier: 'early_bird',
    amount: 1500,
    currency: 'INR',
    status: 'paid',
    payment_reference: 'UPI/REF/883920194827',
    notes: 'Paid via Google Pay, waiting for admin approval',
    created_at: new Date(Date.now() - 3600000 * 4).toISOString(),
    paid_at: new Date(Date.now() - 3600000 * 2).toISOString(),
    approved_at: null,
    approved_by: null,
    rejected_reason: null,
  },
  {
    id: 'ord-107',
    email: 'alex.turner@deliveroo.co.uk',
    full_name: 'Alex Turner',
    phone: '+44 20 7946 0912',
    region: 'INTL',
    price_tier: 'regular',
    amount: 45,
    currency: 'USD',
    status: 'paid',
    payment_reference: 'STRIPE_PI_4492019284',
    notes: 'Regular Tier order (does NOT increment early-bird seats)',
    created_at: new Date(Date.now() - 3600000 * 3).toISOString(),
    paid_at: new Date(Date.now() - 3600000 * 1).toISOString(),
    approved_at: null,
    approved_by: null,
    rejected_reason: null,
  },
  {
    id: 'ord-103',
    email: 'kavita.nair@infosys.com',
    full_name: 'Kavita Nair',
    phone: '+91 99100 23489',
    region: 'IN',
    price_tier: 'early_bird',
    amount: 1500,
    currency: 'INR',
    status: 'draft',
    payment_reference: null,
    notes: 'Submitted via landing page modal',
    created_at: new Date(Date.now() - 3600000 * 1).toISOString(),
    paid_at: null,
    approved_at: null,
    approved_by: null,
    rejected_reason: null,
  },
];

const INITIAL_AUDIT_LOGS: OrderAuditLog[] = [
  {
    id: 'aud-1',
    order_id: 'ord-101',
    action: 'created',
    performed_by: 'system',
    performed_at: new Date(Date.now() - 3600000 * 28).toISOString(),
    details: 'Order requested on Landing Page (tier=early_bird)',
  },
  {
    id: 'aud-2',
    order_id: 'ord-101',
    action: 'approved',
    performed_by: 'deepakwagh5252@gmail.com',
    performed_at: new Date(Date.now() - 3600000 * 24).toISOString(),
    details: 'Access granted. Incremented early-bird seat counter.',
  },
  {
    id: 'aud-3',
    order_id: 'ord-102',
    action: 'approved',
    performed_by: 'deepakwagh5252@gmail.com',
    performed_at: new Date(Date.now() - 3600000 * 18).toISOString(),
    details: 'Access granted. Incremented early-bird seat counter.',
  },
  {
    id: 'aud-4',
    order_id: 'ord-104',
    action: 'approved',
    performed_by: 'deepakwagh5252@gmail.com',
    performed_at: new Date(Date.now() - 3600000 * 12).toISOString(),
    details: 'Access granted. Incremented early-bird seat counter.',
  },
  {
    id: 'aud-5',
    order_id: 'ord-105',
    action: 'approved',
    performed_by: 'deepakwagh5252@gmail.com',
    performed_at: new Date(Date.now() - 3600000 * 6).toISOString(),
    details: 'Access granted. Incremented early-bird seat counter.',
  },
];

// Mutex queue to guarantee sequential atomic updates across async callers
let seatIncrementMutex: Promise<any> = Promise.resolve();

// Helper: safe localStorage access
function getLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function setLocal<T>(key: string, val: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {}
}

/**
 * Broadcast settings change across components and tabs
 */
function broadcastPricingUpdate(settings: PricingSettings): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('hrbp_pricing_settings_updated', { detail: settings }));
    window.dispatchEvent(new Event('storage'));
  }
}

/**
 * 1. PRICING SETTINGS
 */
export async function getPricingSettings(): Promise<PricingSettings> {
  const local = getLocal<PricingSettings>('hrbp_pricing_settings', DEFAULT_PRICING_SETTINGS);

  if (isLiveSupabase) {
    try {
      const { data, error } = await supabase
        .from('pricing_settings')
        .select('*')
        .limit(1)
        .maybeSingle();

      if (!error && data) {
        const settings: PricingSettings = {
          id: data.id || local.id,
          early_bird_seats_total: Number(data.early_bird_seats_total ?? local.early_bird_seats_total),
          early_bird_seats_used: Number(data.early_bird_seats_used ?? local.early_bird_seats_used),
          early_bird_price_inr: Number(data.early_bird_price_inr ?? local.early_bird_price_inr),
          regular_price_inr: Number(data.regular_price_inr ?? local.regular_price_inr),
          early_bird_price_usd: Number(data.early_bird_price_usd ?? local.early_bird_price_usd),
          regular_price_usd: Number(data.regular_price_usd ?? local.regular_price_usd),
          usd_to_inr_rate: Number(data.usd_to_inr_rate ?? local.usd_to_inr_rate),
          updated_at: data.updated_at || local.updated_at,
        };
        setLocal('hrbp_pricing_settings', settings);
        return settings;
      }
    } catch (e) {
      // fallback to local
    }
  }

  return local;
}

export async function updatePricingSettings(settings: Partial<PricingSettings>): Promise<PricingSettings> {
  const current = await getPricingSettings();
  const updated: PricingSettings = {
    ...current,
    ...settings,
    updated_at: new Date().toISOString(),
  };

  setLocal('hrbp_pricing_settings', updated);
  broadcastPricingUpdate(updated);

  if (isLiveSupabase) {
    try {
      await supabase
        .from('pricing_settings')
        .upsert({
          id: updated.id,
          early_bird_seats_total: updated.early_bird_seats_total,
          early_bird_seats_used: updated.early_bird_seats_used,
          early_bird_price_inr: updated.early_bird_price_inr,
          regular_price_inr: updated.regular_price_inr,
          early_bird_price_usd: updated.early_bird_price_usd,
          regular_price_usd: updated.regular_price_usd,
          usd_to_inr_rate: updated.usd_to_inr_rate,
          updated_at: updated.updated_at,
        });
    } catch (e) {
      // ignore
    }
  }

  return updated;
}

/**
 * 2. ATOMIC SEAT INCREMENT HELPER (Used by both single-order approval & bulk approval)
 * Uses a sequential promise mutex queue to prevent race conditions and lost increments.
 */
export function incrementEarlyBirdSeatCount(count = 1): Promise<PricingSettings> {
  const operation = seatIncrementMutex.then(async () => {
    const settings = await getPricingSettings();
    const currentUsed = Number(settings.early_bird_seats_used) || 0;
    const total = Number(settings.early_bird_seats_total) || 200;
    const newUsed = Math.min(total, currentUsed + count);

    const updated = await updatePricingSettings({
      early_bird_seats_used: newUsed,
    });

    return updated;
  });

  seatIncrementMutex = operation.catch(() => {});
  return operation;
}

/**
 * 3. ORDERS CRUD
 */
export async function getOrders(): Promise<Order[]> {
  const local = getLocal<Order[]>('hrbp_orders_list', INITIAL_DEMO_ORDERS);

  if (isLiveSupabase) {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && Array.isArray(data) && data.length > 0) {
        setLocal('hrbp_orders_list', data);
        return data as Order[];
      }
    } catch (e) {
      // fallback to local
    }
  }

  return local;
}

export async function createOrder(params: {
  email: string;
  full_name?: string | null;
  phone?: string | null;
  region: Region;
  price_tier: PriceTier;
  amount: number;
  currency: 'INR' | 'USD';
  status?: OrderStatus;
  payment_reference?: string | null;
  notes?: string | null;
  performed_by?: string;
}): Promise<Order> {
  const newOrder: Order = {
    id: `ord-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
    email: params.email.trim().toLowerCase(),
    full_name: params.full_name?.trim() || null,
    phone: params.phone?.trim() || null,
    region: params.region,
    price_tier: params.price_tier,
    amount: params.amount,
    currency: params.currency,
    status: params.status || 'draft',
    payment_reference: params.payment_reference || null,
    notes: params.notes || null,
    created_at: new Date().toISOString(),
    paid_at: params.status === 'paid' || params.status === 'approved' ? new Date().toISOString() : null,
    approved_at: params.status === 'approved' ? new Date().toISOString() : null,
    approved_by: params.status === 'approved' ? params.performed_by || 'admin' : null,
    rejected_reason: null,
  };

  // Save to local
  const orders = await getOrders();
  const updatedOrders = [newOrder, ...orders.filter((o) => o.id !== newOrder.id)];
  setLocal('hrbp_orders_list', updatedOrders);

  // Write audit log
  await addAuditLog({
    order_id: newOrder.id,
    action: 'created',
    performed_by: params.performed_by || 'user',
    details: `Order created with status=${newOrder.status}, tier=${newOrder.price_tier}, amount=${newOrder.currency} ${newOrder.amount}`,
  });

  // If created directly as approved, activate user & increment early-bird seat counter if applicable
  if (newOrder.status === 'approved') {
    await grantUserAccessForOrder(newOrder, params.performed_by || 'admin');
    if (newOrder.price_tier === 'early_bird') {
      await incrementEarlyBirdSeatCount(1);
    }
  }

  // Supabase sync
  if (isLiveSupabase) {
    try {
      await supabase.from('orders').insert([newOrder]);
    } catch (e) {
      // ignore
    }
  }

  return newOrder;
}

export async function markOrderAsPaid(
  orderId: string,
  paymentReference: string,
  performedBy = 'deepakwagh5252@gmail.com'
): Promise<Order | null> {
  const orders = await getOrders();
  const order = orders.find((o) => o.id === orderId);
  if (!order) return null;

  const updated: Order = {
    ...order,
    status: 'paid',
    payment_reference: paymentReference,
    paid_at: new Date().toISOString(),
  };

  const updatedList = orders.map((o) => (o.id === orderId ? updated : o));
  setLocal('hrbp_orders_list', updatedList);

  await addAuditLog({
    order_id: orderId,
    action: 'marked_paid',
    performed_by: performedBy,
    details: `Payment reference: ${paymentReference}`,
  });

  if (isLiveSupabase) {
    try {
      await supabase
        .from('orders')
        .update({
          status: 'paid',
          payment_reference: paymentReference,
          paid_at: updated.paid_at,
        })
        .eq('id', orderId);
    } catch (e) {}
  }

  return updated;
}

export async function approveOrder(
  orderId: string,
  performedBy = 'deepakwagh5252@gmail.com'
): Promise<Order | null> {
  const orders = await getOrders();
  const order = orders.find((o) => o.id === orderId);
  if (!order) return null;

  // Prevent double increment if already approved
  if (order.status === 'approved') {
    return order;
  }

  const updated: Order = {
    ...order,
    status: 'approved',
    approved_at: new Date().toISOString(),
    approved_by: performedBy,
  };

  const updatedList = orders.map((o) => (o.id === orderId ? updated : o));
  setLocal('hrbp_orders_list', updatedList);

  // 1. If early_bird, increment pricing_settings.early_bird_seats_used by 1 via the shared atomic increment function
  if (order.price_tier === 'early_bird') {
    await incrementEarlyBirdSeatCount(1);
  }

  // 2. Upsert users row (is_active=true, access_granted_at=now(), order_id=this order)
  await grantUserAccessForOrder(updated, performedBy);

  // 3. Write audit log
  await addAuditLog({
    order_id: orderId,
    action: 'approved',
    performed_by: performedBy,
    details: `Approved by ${performedBy}. Access granted. Price Tier: ${order.price_tier} (${
      order.price_tier === 'early_bird'
        ? 'Incremented early-bird seat counter'
        : 'Regular tier (no seat increment)'
    }).`,
  });

  if (isLiveSupabase) {
    try {
      await supabase
        .from('orders')
        .update({
          status: 'approved',
          approved_at: updated.approved_at,
          approved_by: updated.approved_by,
        })
        .eq('id', orderId);
    } catch (e) {}
  }

  return updated;
}

export async function rejectOrder(
  orderId: string,
  rejectedReason: string,
  performedBy = 'deepakwagh5252@gmail.com'
): Promise<Order | null> {
  const orders = await getOrders();
  const order = orders.find((o) => o.id === orderId);
  if (!order) return null;

  const updated: Order = {
    ...order,
    status: 'rejected',
    rejected_reason: rejectedReason,
  };

  const updatedList = orders.map((o) => (o.id === orderId ? updated : o));
  setLocal('hrbp_orders_list', updatedList);

  await addAuditLog({
    order_id: orderId,
    action: 'rejected',
    performed_by: performedBy,
    details: `Rejected. Reason: ${rejectedReason}`,
  });

  if (isLiveSupabase) {
    try {
      await supabase
        .from('orders')
        .update({
          status: 'rejected',
          rejected_reason: rejectedReason,
        })
        .eq('id', orderId);
    } catch (e) {}
  }

  return updated;
}

/**
 * 4. AUDIT LOGS
 */
export async function getAuditLogs(orderId?: string): Promise<OrderAuditLog[]> {
  const local = getLocal<OrderAuditLog[]>('hrbp_order_audit_logs', INITIAL_AUDIT_LOGS);

  if (isLiveSupabase) {
    try {
      let query = supabase.from('order_audit_log').select('*').order('performed_at', { ascending: false });
      if (orderId) {
        query = query.eq('order_id', orderId);
      }
      const { data, error } = await query;
      if (!error && Array.isArray(data) && data.length > 0) {
        return data as OrderAuditLog[];
      }
    } catch (e) {}
  }

  return orderId ? local.filter((l) => l.order_id === orderId) : local;
}

export async function addAuditLog(params: {
  order_id: string;
  action: string;
  performed_by: string;
  details?: string | null;
}): Promise<OrderAuditLog> {
  const newLog: OrderAuditLog = {
    id: `aud-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
    order_id: params.order_id,
    action: params.action,
    performed_by: params.performed_by,
    performed_at: new Date().toISOString(),
    details: params.details || null,
  };

  const logs = getLocal<OrderAuditLog[]>('hrbp_order_audit_logs', INITIAL_AUDIT_LOGS);
  setLocal('hrbp_order_audit_logs', [newLog, ...logs]);

  if (isLiveSupabase) {
    try {
      await supabase.from('order_audit_log').insert([newLog]);
    } catch (e) {}
  }

  return newLog;
}

/**
 * 5. GRANT USER ACCESS FOR ORDER
 */
export async function grantUserAccessForOrder(order: Order, performedBy = 'deepakwagh5252@gmail.com') {
  const normalizedEmail = order.email.toLowerCase().trim();
  const userName = order.full_name || normalizedEmail.split('@')[0];

  try {
    const localUsers: User[] = getLocal<User[]>('hrbp_users_list', []);
    const existingIndex = localUsers.findIndex((u) => u.email.toLowerCase() === normalizedEmail);

    const updatedUser: User = {
      id: existingIndex >= 0 ? localUsers[existingIndex].id : `usr-${Date.now()}`,
      email: normalizedEmail,
      name: userName,
      is_active: true,
      access_granted_at: new Date().toISOString(),
      role: 'user',
      progress_pct: existingIndex >= 0 ? localUsers[existingIndex].progress_pct || 0 : 0,
      order_id: order.id,
    };

    if (existingIndex >= 0) {
      localUsers[existingIndex] = updatedUser;
    } else {
      localUsers.unshift(updatedUser);
    }
    setLocal('hrbp_users_list', localUsers);
  } catch (e) {}

  if (isLiveSupabase) {
    try {
      await supabase.from('users').upsert({
        email: normalizedEmail,
        name: userName,
        is_active: true,
        access_granted_at: new Date().toISOString(),
        order_id: order.id,
      });
    } catch (e) {}
  }
}

/**
 * 6. BULK ONBOARDING / APPROVAL
 * Consolidates into incrementEarlyBirdSeatCount for synchronized increments.
 */
export async function bulkApproveOrders(params: {
  entries: { email: string; full_name?: string }[];
  price_tier: PriceTier;
  region: Region;
  performed_by?: string;
}): Promise<{ approvedCount: number; remainingSeats: number; errorCount: number }> {
  const adminEmail = params.performed_by || 'deepakwagh5252@gmail.com';
  let approvedCount = 0;
  let errorCount = 0;

  for (const entry of params.entries) {
    const email = entry.email.trim().toLowerCase();
    if (!email || !email.includes('@')) {
      errorCount++;
      continue;
    }

    try {
      const currentSettings = await getPricingSettings();
      let effectiveTier = params.price_tier;
      if (effectiveTier === 'early_bird' && currentSettings.early_bird_seats_used >= currentSettings.early_bird_seats_total) {
        effectiveTier = 'regular';
      }

      let amount = 1500;
      let currency: 'INR' | 'USD' = params.region === 'IN' ? 'INR' : 'USD';
      if (currency === 'INR') {
        amount = effectiveTier === 'early_bird' ? currentSettings.early_bird_price_inr : currentSettings.regular_price_inr;
      } else {
        amount = effectiveTier === 'early_bird' ? currentSettings.early_bird_price_usd : currentSettings.regular_price_usd;
      }

      // createOrder handles access granting and invokes incrementEarlyBirdSeatCount if early_bird
      const newOrder = await createOrder({
        email,
        full_name: entry.full_name || email.split('@')[0],
        region: params.region,
        price_tier: effectiveTier,
        amount,
        currency,
        status: 'approved',
        payment_reference: 'BULK_ADMIN_APPROVAL',
        notes: `Bulk approved by ${adminEmail}`,
        performed_by: adminEmail,
      });

      await addAuditLog({
        order_id: newOrder.id,
        action: 'bulk onboarded',
        performed_by: adminEmail,
        details: `Bulk onboarded: tier=${effectiveTier}, region=${params.region}`,
      });

      approvedCount++;
    } catch (e) {
      errorCount++;
    }
  }

  const finalSettings = await getPricingSettings();
  const remainingSeats = Math.max(0, finalSettings.early_bird_seats_total - finalSettings.early_bird_seats_used);

  return {
    approvedCount,
    remainingSeats,
    errorCount,
  };
}

/**
 * 7. RECALCULATE SEATS USED (Full Audit & Resync Tool)
 * Counts the actual number of orders in the orders table where status='approved' AND price_tier='early_bird',
 * and sets pricing_settings.early_bird_seats_used to that exact count.
 */
export async function recalculateSeatsUsed(): Promise<{
  previousUsed: number;
  newUsed: number;
  totalOrdersCount: number;
  approvedEarlyBirdCount: number;
  approvedRegularCount: number;
}> {
  const orders = await getOrders();
  const approvedEarlyBirdOrders = orders.filter(
    (o) => o.status === 'approved' && o.price_tier === 'early_bird'
  );
  const approvedRegularOrders = orders.filter(
    (o) => o.status === 'approved' && o.price_tier === 'regular'
  );

  const exactCount = approvedEarlyBirdOrders.length;
  const currentSettings = await getPricingSettings();
  const previousUsed = currentSettings.early_bird_seats_used;

  const updated = await updatePricingSettings({
    early_bird_seats_used: exactCount,
  });

  await addAuditLog({
    order_id: 'pricing-system',
    action: 'recalculate_seats_used',
    performed_by: 'deepakwagh5252@gmail.com',
    details: `Admin resync utility: set early_bird_seats_used to ${exactCount} (was ${previousUsed}). Found ${approvedEarlyBirdOrders.length} approved early-bird orders and ${approvedRegularOrders.length} approved regular orders.`,
  });

  return {
    previousUsed,
    newUsed: updated.early_bird_seats_used,
    totalOrdersCount: orders.length,
    approvedEarlyBirdCount: exactCount,
    approvedRegularCount: approvedRegularOrders.length,
  };
}

// Automatically run recalculate on load once if needed so live state is immediately accurate
recalculateSeatsUsed().catch(() => {});
