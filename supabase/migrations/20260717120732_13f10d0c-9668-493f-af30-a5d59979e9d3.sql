
-- Helper security-definer role checks
CREATE OR REPLACE FUNCTION public.is_manager(_user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role IN ('admin','gerente'))
$$;

CREATE OR REPLACE FUNCTION public.is_staff(_user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role IN ('admin','gerente','operador'))
$$;

-- Revoke broad EXECUTE and re-grant only where needed.
-- Trigger functions must not be publicly executable.
REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.assign_default_role() FROM PUBLIC, anon, authenticated;
-- Role check helpers: revoke from anon; authenticated needs EXECUTE for RLS policy evaluation.
REVOKE ALL ON FUNCTION public.has_role(uuid, app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, app_role) TO authenticated;
REVOKE ALL ON FUNCTION public.get_user_role(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_user_role(uuid) TO authenticated;
REVOKE ALL ON FUNCTION public.is_manager(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_manager(uuid) TO authenticated;
REVOKE ALL ON FUNCTION public.is_staff(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_staff(uuid) TO authenticated;

-- =========================
-- EMPLOYEES: manager-only (PIN codes are sensitive)
-- =========================
DROP POLICY IF EXISTS "Auth users can read employees" ON public.employees;
DROP POLICY IF EXISTS "Auth users can insert employees" ON public.employees;
DROP POLICY IF EXISTS "Auth users can update employees" ON public.employees;
DROP POLICY IF EXISTS "Auth users can delete employees" ON public.employees;
CREATE POLICY "Managers can read employees" ON public.employees FOR SELECT TO authenticated USING (public.is_manager(auth.uid()));
CREATE POLICY "Managers can insert employees" ON public.employees FOR INSERT TO authenticated WITH CHECK (public.is_manager(auth.uid()));
CREATE POLICY "Managers can update employees" ON public.employees FOR UPDATE TO authenticated USING (public.is_manager(auth.uid())) WITH CHECK (public.is_manager(auth.uid()));
CREATE POLICY "Managers can delete employees" ON public.employees FOR DELETE TO authenticated USING (public.is_manager(auth.uid()));

-- =========================
-- SETTINGS: authenticated staff read, admin write
-- =========================
DROP POLICY IF EXISTS "Allow public read for settings" ON public.settings;
DROP POLICY IF EXISTS "Allow admin to insert settings" ON public.settings;
DROP POLICY IF EXISTS "Allow admin to update settings" ON public.settings;
REVOKE SELECT ON public.settings FROM anon;
CREATE POLICY "Staff can read settings" ON public.settings FOR SELECT TO authenticated USING (public.is_staff(auth.uid()));
CREATE POLICY "Admin can insert settings" ON public.settings FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admin can update settings" ON public.settings FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admin can delete settings" ON public.settings FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));

-- =========================
-- CUSTOMERS: staff only
-- =========================
DROP POLICY IF EXISTS "Auth users can read customers" ON public.customers;
DROP POLICY IF EXISTS "Auth users can insert customers" ON public.customers;
DROP POLICY IF EXISTS "Auth users can update customers" ON public.customers;
CREATE POLICY "Staff can read customers" ON public.customers FOR SELECT TO authenticated USING (public.is_staff(auth.uid()));
CREATE POLICY "Staff can insert customers" ON public.customers FOR INSERT TO authenticated WITH CHECK (public.is_staff(auth.uid()));
CREATE POLICY "Staff can update customers" ON public.customers FOR UPDATE TO authenticated USING (public.is_staff(auth.uid())) WITH CHECK (public.is_staff(auth.uid()));
CREATE POLICY "Managers can delete customers" ON public.customers FOR DELETE TO authenticated USING (public.is_manager(auth.uid()));

-- =========================
-- MONTHLY_CUSTOMERS: manager only (billing data)
-- =========================
DROP POLICY IF EXISTS "Auth users can read monthly_customers" ON public.monthly_customers;
DROP POLICY IF EXISTS "Auth users can insert monthly_customers" ON public.monthly_customers;
DROP POLICY IF EXISTS "Auth users can update monthly_customers" ON public.monthly_customers;
DROP POLICY IF EXISTS "Auth users can delete monthly_customers" ON public.monthly_customers;
CREATE POLICY "Managers can read monthly_customers" ON public.monthly_customers FOR SELECT TO authenticated USING (public.is_manager(auth.uid()));
CREATE POLICY "Managers can insert monthly_customers" ON public.monthly_customers FOR INSERT TO authenticated WITH CHECK (public.is_manager(auth.uid()));
CREATE POLICY "Managers can update monthly_customers" ON public.monthly_customers FOR UPDATE TO authenticated USING (public.is_manager(auth.uid())) WITH CHECK (public.is_manager(auth.uid()));
CREATE POLICY "Managers can delete monthly_customers" ON public.monthly_customers FOR DELETE TO authenticated USING (public.is_manager(auth.uid()));

-- =========================
-- CASH_SESSIONS: manager only
-- =========================
DROP POLICY IF EXISTS "Auth users can read cash_sessions" ON public.cash_sessions;
DROP POLICY IF EXISTS "Auth users can open cash_sessions" ON public.cash_sessions;
DROP POLICY IF EXISTS "Admin/gerente can close cash_sessions" ON public.cash_sessions;
CREATE POLICY "Managers can read cash_sessions" ON public.cash_sessions FOR SELECT TO authenticated USING (public.is_manager(auth.uid()));
CREATE POLICY "Managers can open cash_sessions" ON public.cash_sessions FOR INSERT TO authenticated WITH CHECK (public.is_manager(auth.uid()) AND auth.uid() = opened_by);
CREATE POLICY "Managers can close cash_sessions" ON public.cash_sessions FOR UPDATE TO authenticated USING (public.is_manager(auth.uid())) WITH CHECK (public.is_manager(auth.uid()));

-- =========================
-- EXPENSES: manager only
-- =========================
DROP POLICY IF EXISTS "Auth users can read expenses" ON public.expenses;
DROP POLICY IF EXISTS "Auth users can insert expenses" ON public.expenses;
DROP POLICY IF EXISTS "Auth users can delete expenses" ON public.expenses;
CREATE POLICY "Managers can read expenses" ON public.expenses FOR SELECT TO authenticated USING (public.is_manager(auth.uid()));
CREATE POLICY "Managers can insert expenses" ON public.expenses FOR INSERT TO authenticated WITH CHECK (public.is_manager(auth.uid()));
CREATE POLICY "Managers can delete expenses" ON public.expenses FOR DELETE TO authenticated USING (public.is_manager(auth.uid()));

-- =========================
-- PARKING_RECORDS: staff for read/insert/update
-- =========================
DROP POLICY IF EXISTS "Auth users can read parking_records" ON public.parking_records;
DROP POLICY IF EXISTS "Auth users can insert parking_records" ON public.parking_records;
DROP POLICY IF EXISTS "Auth users can update parking_records" ON public.parking_records;
CREATE POLICY "Staff can read parking_records" ON public.parking_records FOR SELECT TO authenticated USING (public.is_staff(auth.uid()));
CREATE POLICY "Staff can insert parking_records" ON public.parking_records FOR INSERT TO authenticated WITH CHECK (public.is_staff(auth.uid()));
CREATE POLICY "Staff can update parking_records" ON public.parking_records FOR UPDATE TO authenticated USING (public.is_staff(auth.uid())) WITH CHECK (public.is_staff(auth.uid()));
CREATE POLICY "Managers can delete parking_records" ON public.parking_records FOR DELETE TO authenticated USING (public.is_manager(auth.uid()));

-- =========================
-- PRICING_RULES: staff read, manager write
-- =========================
DROP POLICY IF EXISTS "Auth users can read pricing_rules" ON public.pricing_rules;
DROP POLICY IF EXISTS "Auth users can insert pricing_rules" ON public.pricing_rules;
DROP POLICY IF EXISTS "Auth users can update pricing_rules" ON public.pricing_rules;
DROP POLICY IF EXISTS "Auth users can delete pricing_rules" ON public.pricing_rules;
CREATE POLICY "Staff can read pricing_rules" ON public.pricing_rules FOR SELECT TO authenticated USING (public.is_staff(auth.uid()));
CREATE POLICY "Managers can insert pricing_rules" ON public.pricing_rules FOR INSERT TO authenticated WITH CHECK (public.is_manager(auth.uid()));
CREATE POLICY "Managers can update pricing_rules" ON public.pricing_rules FOR UPDATE TO authenticated USING (public.is_manager(auth.uid())) WITH CHECK (public.is_manager(auth.uid()));
CREATE POLICY "Managers can delete pricing_rules" ON public.pricing_rules FOR DELETE TO authenticated USING (public.is_manager(auth.uid()));

-- =========================
-- PROMOTIONS: staff read, manager write
-- =========================
DROP POLICY IF EXISTS "Auth users can read promotions" ON public.promotions;
DROP POLICY IF EXISTS "Auth users can insert promotions" ON public.promotions;
DROP POLICY IF EXISTS "Auth users can update promotions" ON public.promotions;
DROP POLICY IF EXISTS "Auth users can delete promotions" ON public.promotions;
CREATE POLICY "Staff can read promotions" ON public.promotions FOR SELECT TO authenticated USING (public.is_staff(auth.uid()));
CREATE POLICY "Managers can insert promotions" ON public.promotions FOR INSERT TO authenticated WITH CHECK (public.is_manager(auth.uid()));
CREATE POLICY "Managers can update promotions" ON public.promotions FOR UPDATE TO authenticated USING (public.is_manager(auth.uid())) WITH CHECK (public.is_manager(auth.uid()));
CREATE POLICY "Managers can delete promotions" ON public.promotions FOR DELETE TO authenticated USING (public.is_manager(auth.uid()));

-- =========================
-- PARTNERSHIPS: staff read, manager write
-- =========================
DROP POLICY IF EXISTS "Auth users can read partnerships" ON public.partnerships;
DROP POLICY IF EXISTS "Auth users can insert partnerships" ON public.partnerships;
DROP POLICY IF EXISTS "Auth users can update partnerships" ON public.partnerships;
DROP POLICY IF EXISTS "Auth users can delete partnerships" ON public.partnerships;
CREATE POLICY "Staff can read partnerships" ON public.partnerships FOR SELECT TO authenticated USING (public.is_staff(auth.uid()));
CREATE POLICY "Managers can insert partnerships" ON public.partnerships FOR INSERT TO authenticated WITH CHECK (public.is_manager(auth.uid()));
CREATE POLICY "Managers can update partnerships" ON public.partnerships FOR UPDATE TO authenticated USING (public.is_manager(auth.uid())) WITH CHECK (public.is_manager(auth.uid()));
CREATE POLICY "Managers can delete partnerships" ON public.partnerships FOR DELETE TO authenticated USING (public.is_manager(auth.uid()));

-- =========================
-- STORAGE: drop broad public listing policy on logos bucket.
-- Public buckets still serve files via public URLs without an RLS SELECT policy.
-- =========================
DROP POLICY IF EXISTS "Public Access" ON storage.objects;
