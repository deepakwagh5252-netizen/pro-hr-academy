-- =========================================================================
-- PRO HR ACADEMY — SECURITY REMEDIATION MIGRATION 002
-- DATABASE LOCKDOWN, PERSISTENT USER PROGRESS & ROW LEVEL SECURITY
-- =========================================================================

-- Enable necessary cryptographic extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =========================================================================
-- PART 1: ENSURE BASE TABLES EXIST
-- =========================================================================

-- Ensure users table exists with proper structure
CREATE TABLE IF NOT EXISTS public.users (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  role TEXT DEFAULT 'user',
  is_active BOOLEAN DEFAULT false,
  access_granted_at TIMESTAMPTZ,
  order_id UUID,
  progress_pct INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- =========================================================================
-- PART 2: PERSISTENT PROGRESS & FINAL EXAM STORAGE
-- =========================================================================

-- 1. Table: user_progress (Tracks completion for Days 1 to 30 per user)
CREATE TABLE IF NOT EXISTS public.user_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_email text NOT NULL,
  day_number integer NOT NULL,
  completed boolean NOT NULL DEFAULT false,
  completed_at timestamptz,
  exam_score integer,
  exam_passed boolean DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(user_email, day_number)
);

CREATE INDEX IF NOT EXISTS idx_user_progress_user_email ON public.user_progress(user_email);
CREATE INDEX IF NOT EXISTS idx_user_progress_day ON public.user_progress(day_number);

-- 2. Dedicated Table: final_exam_results (Tracks comprehensive final exam attempt per user)
CREATE TABLE IF NOT EXISTS public.final_exam_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_email text NOT NULL UNIQUE,
  score integer NOT NULL,
  passed boolean NOT NULL DEFAULT false,
  submitted_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_final_exam_results_user_email ON public.final_exam_results(user_email);

-- =========================================================================
-- PART 3: ROW LEVEL SECURITY (RLS) LOCKDOWN
-- Admin email: deepakwagh5252@gmail.com
-- User email: auth.jwt() ->> 'email'
-- =========================================================================

-- -------------------------------------------------------------------------
-- 1. Table: orders
-- -------------------------------------------------------------------------
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Drop legacy/insecure policies
DROP POLICY IF EXISTS "Allow public insert orders" ON public.orders;
DROP POLICY IF EXISTS "Allow public select orders" ON public.orders;
DROP POLICY IF EXISTS "Allow public update orders" ON public.orders;
DROP POLICY IF EXISTS "orders_public_insert" ON public.orders;
DROP POLICY IF EXISTS "orders_select_policy" ON public.orders;
DROP POLICY IF EXISTS "orders_admin_update" ON public.orders;
DROP POLICY IF EXISTS "orders_admin_delete" ON public.orders;

-- Public (anon) INSERT allowed for "Request Access" registration
CREATE POLICY "orders_public_insert" ON public.orders
  FOR INSERT
  WITH CHECK (true);

-- SELECT: admin can see all orders, users can see only their own orders
CREATE POLICY "orders_select_policy" ON public.orders
  FOR SELECT
  USING (
    lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com'
    OR lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );

-- UPDATE: admin only (approval, payment verification, rejection)
CREATE POLICY "orders_admin_update" ON public.orders
  FOR UPDATE
  USING (lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com')
  WITH CHECK (lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com');

-- DELETE: admin only
CREATE POLICY "orders_admin_delete" ON public.orders
  FOR DELETE
  USING (lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com');

-- -------------------------------------------------------------------------
-- 2. Table: pricing_settings
-- -------------------------------------------------------------------------
ALTER TABLE public.pricing_settings ENABLE ROW LEVEL SECURITY;

-- Drop legacy/insecure policies
DROP POLICY IF EXISTS "Allow public read pricing_settings" ON public.pricing_settings;
DROP POLICY IF EXISTS "Allow public update pricing_settings" ON public.pricing_settings;
DROP POLICY IF EXISTS "pricing_settings_public_select" ON public.pricing_settings;
DROP POLICY IF EXISTS "pricing_settings_admin_insert" ON public.pricing_settings;
DROP POLICY IF EXISTS "pricing_settings_admin_update" ON public.pricing_settings;
DROP POLICY IF EXISTS "pricing_settings_admin_delete" ON public.pricing_settings;

-- Public SELECT allowed (pricing structure visible to all visitors)
CREATE POLICY "pricing_settings_public_select" ON public.pricing_settings
  FOR SELECT
  USING (true);

-- Admin only mutations
CREATE POLICY "pricing_settings_admin_insert" ON public.pricing_settings
  FOR INSERT
  WITH CHECK (lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com');

CREATE POLICY "pricing_settings_admin_update" ON public.pricing_settings
  FOR UPDATE
  USING (lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com')
  WITH CHECK (lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com');

CREATE POLICY "pricing_settings_admin_delete" ON public.pricing_settings
  FOR DELETE
  USING (lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com');

-- -------------------------------------------------------------------------
-- 3. Table: certificates
-- -------------------------------------------------------------------------
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;

-- Drop legacy/insecure policies
DROP POLICY IF EXISTS "Allow public select certificates" ON public.certificates;
DROP POLICY IF EXISTS "Allow public insert certificates" ON public.certificates;
DROP POLICY IF EXISTS "Allow public update certificates" ON public.certificates;
DROP POLICY IF EXISTS "certificates_public_select" ON public.certificates;
DROP POLICY IF EXISTS "certificates_admin_insert" ON public.certificates;
DROP POLICY IF EXISTS "certificates_admin_update" ON public.certificates;
DROP POLICY IF EXISTS "certificates_admin_delete" ON public.certificates;

-- Public SELECT allowed for /verify?serial= validation registry
CREATE POLICY "certificates_public_select" ON public.certificates
  FOR SELECT
  USING (true);

-- Admin only for issuance, revocation, and metadata updates
CREATE POLICY "certificates_admin_insert" ON public.certificates
  FOR INSERT
  WITH CHECK (lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com');

CREATE POLICY "certificates_admin_update" ON public.certificates
  FOR UPDATE
  USING (lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com')
  WITH CHECK (lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com');

CREATE POLICY "certificates_admin_delete" ON public.certificates
  FOR DELETE
  USING (lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com');

-- -------------------------------------------------------------------------
-- 4. Table: users
-- -------------------------------------------------------------------------
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Drop legacy policies
DROP POLICY IF EXISTS "users_select_policy" ON public.users;
DROP POLICY IF EXISTS "users_admin_insert" ON public.users;
DROP POLICY IF EXISTS "users_update_policy" ON public.users;

-- SELECT: Users read only their own row; admin reads all
CREATE POLICY "users_select_policy" ON public.users
  FOR SELECT
  USING (
    lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com'
    OR lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );

-- INSERT: Admin only
CREATE POLICY "users_admin_insert" ON public.users
  FOR INSERT
  WITH CHECK (
    lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com'
  );

-- Trigger function: prevent non-admins from updating role, is_active, access_granted_at, or order_id
CREATE OR REPLACE FUNCTION public.check_user_update_privileges()
RETURNS TRIGGER AS $$
BEGIN
  -- Super admin has unrestricted update privileges
  IF lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com' THEN
    RETURN NEW;
  END IF;

  -- Non-admin users cannot elevate role
  IF NEW.role IS DISTINCT FROM OLD.role THEN
    RAISE EXCEPTION 'Non-admin users cannot alter their role';
  END IF;

  -- Non-admin users cannot activate their account
  IF NEW.is_active IS DISTINCT FROM OLD.is_active THEN
    RAISE EXCEPTION 'Non-admin users cannot alter account active status';
  END IF;

  -- Non-admin users cannot alter access grant date
  IF NEW.access_granted_at IS DISTINCT FROM OLD.access_granted_at THEN
    RAISE EXCEPTION 'Non-admin users cannot alter access grant timestamp';
  END IF;

  -- Non-admin users cannot alter order_id
  IF NEW.order_id IS DISTINCT FROM OLD.order_id THEN
    RAISE EXCEPTION 'Non-admin users cannot alter associated order_id';
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_check_user_update_privileges ON public.users;
CREATE TRIGGER trg_check_user_update_privileges
  BEFORE UPDATE ON public.users
  FOR EACH ROW
  EXECUTE FUNCTION public.check_user_update_privileges();

-- UPDATE: admin can update anything; user can update their own row (subject to trigger check above)
CREATE POLICY "users_update_policy" ON public.users
  FOR UPDATE
  USING (
    lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com'
    OR lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  )
  WITH CHECK (
    lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com'
    OR lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );

-- -------------------------------------------------------------------------
-- 5. Table: feedback
-- -------------------------------------------------------------------------
ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public insert feedback" ON public.feedback;
DROP POLICY IF EXISTS "Allow public select feedback" ON public.feedback;
DROP POLICY IF EXISTS "feedback_public_insert" ON public.feedback;
DROP POLICY IF EXISTS "feedback_admin_select" ON public.feedback;
DROP POLICY IF EXISTS "feedback_admin_delete" ON public.feedback;

-- Public INSERT allowed (visitors and learners can submit feedback)
CREATE POLICY "feedback_public_insert" ON public.feedback
  FOR INSERT
  WITH CHECK (true);

-- Admin only SELECT
CREATE POLICY "feedback_admin_select" ON public.feedback
  FOR SELECT
  USING (lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com');

-- Admin only DELETE
CREATE POLICY "feedback_admin_delete" ON public.feedback
  FOR DELETE
  USING (lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com');

-- -------------------------------------------------------------------------
-- 6. Table: order_audit_log
-- -------------------------------------------------------------------------
ALTER TABLE public.order_audit_log ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public insert audit_log" ON public.order_audit_log;
DROP POLICY IF EXISTS "Allow public select audit_log" ON public.order_audit_log;
DROP POLICY IF EXISTS "order_audit_log_admin_select" ON public.order_audit_log;
DROP POLICY IF EXISTS "order_audit_log_admin_insert" ON public.order_audit_log;

CREATE POLICY "order_audit_log_admin_select" ON public.order_audit_log
  FOR SELECT
  USING (lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com');

CREATE POLICY "order_audit_log_admin_insert" ON public.order_audit_log
  FOR INSERT
  WITH CHECK (lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com');

-- -------------------------------------------------------------------------
-- 7. Table: certificate_audit_log
-- -------------------------------------------------------------------------
ALTER TABLE public.certificate_audit_log ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public select cert_audit" ON public.certificate_audit_log;
DROP POLICY IF EXISTS "Allow public insert cert_audit" ON public.certificate_audit_log;
DROP POLICY IF EXISTS "certificate_audit_log_admin_select" ON public.certificate_audit_log;
DROP POLICY IF EXISTS "certificate_audit_log_admin_insert" ON public.certificate_audit_log;

CREATE POLICY "certificate_audit_log_admin_select" ON public.certificate_audit_log
  FOR SELECT
  USING (lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com');

CREATE POLICY "certificate_audit_log_admin_insert" ON public.certificate_audit_log
  FOR INSERT
  WITH CHECK (lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com');

-- -------------------------------------------------------------------------
-- 8. Table: user_progress
-- -------------------------------------------------------------------------
ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "user_progress_select_policy" ON public.user_progress;
DROP POLICY IF EXISTS "user_progress_insert_policy" ON public.user_progress;
DROP POLICY IF EXISTS "user_progress_update_policy" ON public.user_progress;

-- SELECT: User can read own progress; Admin can read all
CREATE POLICY "user_progress_select_policy" ON public.user_progress
  FOR SELECT
  USING (
    lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com'
    OR lower(user_email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );

-- INSERT: User inserts own progress; Admin can insert for any user
CREATE POLICY "user_progress_insert_policy" ON public.user_progress
  FOR INSERT
  WITH CHECK (
    lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com'
    OR lower(user_email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );

-- UPDATE: User updates own progress; Admin can update any user
CREATE POLICY "user_progress_update_policy" ON public.user_progress
  FOR UPDATE
  USING (
    lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com'
    OR lower(user_email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  )
  WITH CHECK (
    lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com'
    OR lower(user_email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );

-- -------------------------------------------------------------------------
-- 9. Table: final_exam_results
-- -------------------------------------------------------------------------
ALTER TABLE public.final_exam_results ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "final_exam_results_select_policy" ON public.final_exam_results;
DROP POLICY IF EXISTS "final_exam_results_insert_policy" ON public.final_exam_results;
DROP POLICY IF EXISTS "final_exam_results_update_policy" ON public.final_exam_results;

-- SELECT: User can read own final exam result; Admin can read all
CREATE POLICY "final_exam_results_select_policy" ON public.final_exam_results
  FOR SELECT
  USING (
    lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com'
    OR lower(user_email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );

-- INSERT: User inserts own result; Admin can insert for any user
CREATE POLICY "final_exam_results_insert_policy" ON public.final_exam_results
  FOR INSERT
  WITH CHECK (
    lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com'
    OR lower(user_email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );

-- UPDATE: User updates own result; Admin can update any user
CREATE POLICY "final_exam_results_update_policy" ON public.final_exam_results
  FOR UPDATE
  USING (
    lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com'
    OR lower(user_email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  )
  WITH CHECK (
    lower(coalesce(auth.jwt() ->> 'email', '')) = 'deepakwagh5252@gmail.com'
    OR lower(user_email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
