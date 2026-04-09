
-- Create profiles table
CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  parking_name TEXT DEFAULT 'ParkControl',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Trigger to auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, display_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'display_name', NEW.email));
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Trigger for updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- =============================================
-- DROP ALL PERMISSIVE POLICIES AND REPLACE
-- =============================================

-- customers
DROP POLICY IF EXISTS "Allow public insert" ON public.customers;
DROP POLICY IF EXISTS "Allow public read" ON public.customers;
DROP POLICY IF EXISTS "Allow public update" ON public.customers;

CREATE POLICY "Auth users can read customers" ON public.customers FOR SELECT TO authenticated USING (true);
CREATE POLICY "Auth users can insert customers" ON public.customers FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Auth users can update customers" ON public.customers FOR UPDATE TO authenticated USING (true);

-- employees
DROP POLICY IF EXISTS "Allow public delete employees" ON public.employees;
DROP POLICY IF EXISTS "Allow public insert employees" ON public.employees;
DROP POLICY IF EXISTS "Allow public read employees" ON public.employees;
DROP POLICY IF EXISTS "Allow public update employees" ON public.employees;

CREATE POLICY "Auth users can read employees" ON public.employees FOR SELECT TO authenticated USING (true);
CREATE POLICY "Auth users can insert employees" ON public.employees FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Auth users can update employees" ON public.employees FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Auth users can delete employees" ON public.employees FOR DELETE TO authenticated USING (true);

-- expenses
DROP POLICY IF EXISTS "Allow public delete expenses" ON public.expenses;
DROP POLICY IF EXISTS "Allow public insert expenses" ON public.expenses;
DROP POLICY IF EXISTS "Allow public read expenses" ON public.expenses;

CREATE POLICY "Auth users can read expenses" ON public.expenses FOR SELECT TO authenticated USING (true);
CREATE POLICY "Auth users can insert expenses" ON public.expenses FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Auth users can delete expenses" ON public.expenses FOR DELETE TO authenticated USING (true);

-- monthly_customers
DROP POLICY IF EXISTS "Allow public delete monthly_customers" ON public.monthly_customers;
DROP POLICY IF EXISTS "Allow public insert monthly_customers" ON public.monthly_customers;
DROP POLICY IF EXISTS "Allow public read monthly_customers" ON public.monthly_customers;
DROP POLICY IF EXISTS "Allow public update monthly_customers" ON public.monthly_customers;

CREATE POLICY "Auth users can read monthly_customers" ON public.monthly_customers FOR SELECT TO authenticated USING (true);
CREATE POLICY "Auth users can insert monthly_customers" ON public.monthly_customers FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Auth users can update monthly_customers" ON public.monthly_customers FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Auth users can delete monthly_customers" ON public.monthly_customers FOR DELETE TO authenticated USING (true);

-- parking_records
DROP POLICY IF EXISTS "Allow public insert parking_records" ON public.parking_records;
DROP POLICY IF EXISTS "Allow public read parking_records" ON public.parking_records;
DROP POLICY IF EXISTS "Allow public update parking_records" ON public.parking_records;

CREATE POLICY "Auth users can read parking_records" ON public.parking_records FOR SELECT TO authenticated USING (true);
CREATE POLICY "Auth users can insert parking_records" ON public.parking_records FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Auth users can update parking_records" ON public.parking_records FOR UPDATE TO authenticated USING (true);

-- partnerships
DROP POLICY IF EXISTS "Allow public delete partnerships" ON public.partnerships;
DROP POLICY IF EXISTS "Allow public insert partnerships" ON public.partnerships;
DROP POLICY IF EXISTS "Allow public read partnerships" ON public.partnerships;
DROP POLICY IF EXISTS "Allow public update partnerships" ON public.partnerships;

CREATE POLICY "Auth users can read partnerships" ON public.partnerships FOR SELECT TO authenticated USING (true);
CREATE POLICY "Auth users can insert partnerships" ON public.partnerships FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Auth users can update partnerships" ON public.partnerships FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Auth users can delete partnerships" ON public.partnerships FOR DELETE TO authenticated USING (true);

-- pricing_rules
DROP POLICY IF EXISTS "Allow public delete pricing_rules" ON public.pricing_rules;
DROP POLICY IF EXISTS "Allow public insert pricing_rules" ON public.pricing_rules;
DROP POLICY IF EXISTS "Allow public read pricing_rules" ON public.pricing_rules;
DROP POLICY IF EXISTS "Allow public update pricing_rules" ON public.pricing_rules;

CREATE POLICY "Auth users can read pricing_rules" ON public.pricing_rules FOR SELECT TO authenticated USING (true);
CREATE POLICY "Auth users can insert pricing_rules" ON public.pricing_rules FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Auth users can update pricing_rules" ON public.pricing_rules FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Auth users can delete pricing_rules" ON public.pricing_rules FOR DELETE TO authenticated USING (true);

-- promotions
DROP POLICY IF EXISTS "Allow public delete promotions" ON public.promotions;
DROP POLICY IF EXISTS "Allow public insert promotions" ON public.promotions;
DROP POLICY IF EXISTS "Allow public read promotions" ON public.promotions;
DROP POLICY IF EXISTS "Allow public update promotions" ON public.promotions;

CREATE POLICY "Auth users can read promotions" ON public.promotions FOR SELECT TO authenticated USING (true);
CREATE POLICY "Auth users can insert promotions" ON public.promotions FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Auth users can update promotions" ON public.promotions FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Auth users can delete promotions" ON public.promotions FOR DELETE TO authenticated USING (true);
