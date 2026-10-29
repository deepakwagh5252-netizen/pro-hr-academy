-- =========================================================================
-- PRO HR — ORDERS, AUDIT LOG & PRICING SETTINGS SCHEMA
-- =========================================================================

-- Enable uuid-ossp or pgcrypto if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Table: orders
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL,
  full_name TEXT,
  phone TEXT,
  region TEXT CHECK (region IN ('IN', 'INTL')),
  price_tier TEXT CHECK (price_tier IN ('early_bird', 'regular')),
  amount NUMERIC NOT NULL,
  currency TEXT CHECK (currency IN ('INR', 'USD')),
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'paid', 'approved', 'rejected')),
  payment_reference TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  paid_at TIMESTAMPTZ,
  approved_at TIMESTAMPTZ,
  approved_by TEXT,
  rejected_reason TEXT
);

-- Index on email & status for fast lookup
CREATE INDEX IF NOT EXISTS idx_orders_email ON public.orders(email);
CREATE INDEX IF NOT EXISTS idx_orders_status ON public.orders(status);

-- 2. Table: order_audit_log
CREATE TABLE IF NOT EXISTS public.order_audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  performed_by TEXT NOT NULL,
  performed_at TIMESTAMPTZ DEFAULT now(),
  details TEXT
);

CREATE INDEX IF NOT EXISTS idx_order_audit_log_order_id ON public.order_audit_log(order_id);

-- 3. Extend users table if columns don't already exist
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='users' AND column_name='is_active') THEN
    ALTER TABLE public.users ADD COLUMN is_active BOOLEAN DEFAULT false;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='users' AND column_name='access_granted_at') THEN
    ALTER TABLE public.users ADD COLUMN access_granted_at TIMESTAMPTZ;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='users' AND column_name='order_id') THEN
    ALTER TABLE public.users ADD COLUMN order_id UUID REFERENCES public.orders(id);
  END IF;
END $$;

-- 4. Table: pricing_settings (single row)
CREATE TABLE IF NOT EXISTS public.pricing_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  early_bird_seats_total INTEGER DEFAULT 200,
  early_bird_seats_used INTEGER DEFAULT 0,
  early_bird_price_inr NUMERIC DEFAULT 1500,
  regular_price_inr NUMERIC DEFAULT 1700,
  early_bird_price_usd NUMERIC DEFAULT 25,
  regular_price_usd NUMERIC DEFAULT 45,
  usd_to_inr_rate NUMERIC DEFAULT 83.5,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Seed pricing_settings with one row if table is empty
INSERT INTO public.pricing_settings (
  id,
  early_bird_seats_total,
  early_bird_seats_used,
  early_bird_price_inr,
  regular_price_inr,
  early_bird_price_usd,
  regular_price_usd,
  usd_to_inr_rate
)
SELECT
  '00000000-0000-0000-0000-000000000001'::uuid,
  200,
  0,
  1500,
  1700,
  25,
  45,
  83.5
WHERE NOT EXISTS (SELECT 1 FROM public.pricing_settings);

-- Disable Row Level Security or allow anon reads/writes for this demo applet if desired:
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_audit_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pricing_settings ENABLE ROW LEVEL SECURITY;

-- Allow public read of pricing_settings
CREATE POLICY "Allow public read pricing_settings" ON public.pricing_settings
  FOR SELECT USING (true);

-- Allow public update of pricing_settings for demo app
CREATE POLICY "Allow public update pricing_settings" ON public.pricing_settings
  FOR UPDATE USING (true) WITH CHECK (true);

-- Allow public insert and read of orders for demo app
CREATE POLICY "Allow public insert orders" ON public.orders
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public select orders" ON public.orders
  FOR SELECT USING (true);

CREATE POLICY "Allow public update orders" ON public.orders
  FOR UPDATE USING (true) WITH CHECK (true);

-- Allow public insert and read of audit log
CREATE POLICY "Allow public insert audit_log" ON public.order_audit_log
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public select audit_log" ON public.order_audit_log
  FOR SELECT USING (true);

-- 5. Table: feedback
CREATE TABLE IF NOT EXISTS public.feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public insert feedback" ON public.feedback
  FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public select feedback" ON public.feedback
  FOR SELECT USING (true);

-- 6. Table: certificates
CREATE TABLE IF NOT EXISTS public.certificates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  serial_number TEXT UNIQUE NOT NULL,
  verify_hash TEXT NOT NULL,
  issued_at TIMESTAMPTZ DEFAULT now(),
  exam_score NUMERIC NOT NULL,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'revoked')),
  revoked_at TIMESTAMPTZ,
  revoked_reason TEXT,
  pdf_url TEXT
);

CREATE INDEX IF NOT EXISTS idx_certificates_serial ON public.certificates(serial_number);
CREATE INDEX IF NOT EXISTS idx_certificates_email ON public.certificates(email);
CREATE INDEX IF NOT EXISTS idx_certificates_user_id ON public.certificates(user_id);
CREATE INDEX IF NOT EXISTS idx_certificates_status ON public.certificates(status);

ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public select certificates" ON public.certificates
  FOR SELECT USING (true);
CREATE POLICY "Allow public insert certificates" ON public.certificates
  FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update certificates" ON public.certificates
  FOR UPDATE USING (true) WITH CHECK (true);

-- 7. Table: certificate_audit_log
CREATE TABLE IF NOT EXISTS public.certificate_audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  certificate_id UUID REFERENCES public.certificates(id) ON DELETE CASCADE,
  action TEXT NOT NULL CHECK (action IN ('issued', 'revoked', 'verified')),
  performed_by TEXT,
  performed_at TIMESTAMPTZ DEFAULT now(),
  details TEXT
);

CREATE INDEX IF NOT EXISTS idx_certificate_audit_log_cert_id ON public.certificate_audit_log(certificate_id);

ALTER TABLE public.certificate_audit_log ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public select cert_audit" ON public.certificate_audit_log
  FOR SELECT USING (true);
CREATE POLICY "Allow public insert cert_audit" ON public.certificate_audit_log
  FOR INSERT WITH CHECK (true);

