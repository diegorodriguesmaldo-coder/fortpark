
-- Pricing rules table
CREATE TABLE public.pricing_rules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL DEFAULT 'pequeno',
  description text,
  first_hour_price numeric(10,2) NOT NULL DEFAULT 0,
  additional_hour_price numeric(10,2) NOT NULL DEFAULT 0,
  daily_max_price numeric(10,2) DEFAULT 0,
  overnight_price numeric(10,2) DEFAULT 0,
  monthly_price numeric(10,2) DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.pricing_rules ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read pricing_rules" ON public.pricing_rules FOR SELECT TO public USING (true);
CREATE POLICY "Allow public insert pricing_rules" ON public.pricing_rules FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Allow public update pricing_rules" ON public.pricing_rules FOR UPDATE TO public USING (true);
CREATE POLICY "Allow public delete pricing_rules" ON public.pricing_rules FOR DELETE TO public USING (true);

-- Monthly customers table
CREATE TABLE public.monthly_customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text,
  email text,
  plate text NOT NULL,
  model text,
  color text,
  category text DEFAULT 'pequeno',
  spot_label text,
  monthly_price numeric(10,2) NOT NULL DEFAULT 0,
  payment_day integer DEFAULT 1,
  start_date date NOT NULL DEFAULT CURRENT_DATE,
  end_date date,
  is_active boolean NOT NULL DEFAULT true,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.monthly_customers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read monthly_customers" ON public.monthly_customers FOR SELECT TO public USING (true);
CREATE POLICY "Allow public insert monthly_customers" ON public.monthly_customers FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Allow public update monthly_customers" ON public.monthly_customers FOR UPDATE TO public USING (true);
CREATE POLICY "Allow public delete monthly_customers" ON public.monthly_customers FOR DELETE TO public USING (true);

CREATE INDEX idx_monthly_customers_plate ON public.monthly_customers(plate);

-- Employees table
CREATE TABLE public.employees (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text,
  email text,
  role text NOT NULL DEFAULT 'operador',
  is_active boolean NOT NULL DEFAULT true,
  pin_code text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.employees ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read employees" ON public.employees FOR SELECT TO public USING (true);
CREATE POLICY "Allow public insert employees" ON public.employees FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Allow public update employees" ON public.employees FOR UPDATE TO public USING (true);
CREATE POLICY "Allow public delete employees" ON public.employees FOR DELETE TO public USING (true);

-- Partnerships table
CREATE TABLE public.partnerships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name text NOT NULL,
  contact_name text,
  phone text,
  discount_percent numeric(5,2) DEFAULT 0,
  discount_type text DEFAULT 'percent',
  max_hours_free integer DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.partnerships ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read partnerships" ON public.partnerships FOR SELECT TO public USING (true);
CREATE POLICY "Allow public insert partnerships" ON public.partnerships FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Allow public update partnerships" ON public.partnerships FOR UPDATE TO public USING (true);
CREATE POLICY "Allow public delete partnerships" ON public.partnerships FOR DELETE TO public USING (true);

-- Promotions table
CREATE TABLE public.promotions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  discount_percent numeric(5,2) DEFAULT 0,
  discount_value numeric(10,2) DEFAULT 0,
  start_date date,
  end_date date,
  is_active boolean NOT NULL DEFAULT true,
  conditions text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.promotions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read promotions" ON public.promotions FOR SELECT TO public USING (true);
CREATE POLICY "Allow public insert promotions" ON public.promotions FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Allow public update promotions" ON public.promotions FOR UPDATE TO public USING (true);
CREATE POLICY "Allow public delete promotions" ON public.promotions FOR DELETE TO public USING (true);

-- Add updated_at triggers
CREATE TRIGGER update_pricing_rules_updated_at BEFORE UPDATE ON public.pricing_rules FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_monthly_customers_updated_at BEFORE UPDATE ON public.monthly_customers FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_employees_updated_at BEFORE UPDATE ON public.employees FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_partnerships_updated_at BEFORE UPDATE ON public.partnerships FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_promotions_updated_at BEFORE UPDATE ON public.promotions FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
