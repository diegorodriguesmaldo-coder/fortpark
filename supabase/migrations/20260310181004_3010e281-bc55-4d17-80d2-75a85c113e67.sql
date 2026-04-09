
CREATE TABLE public.parking_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  plate text NOT NULL,
  model text,
  category text,
  spot_label text,
  entry_time timestamptz NOT NULL DEFAULT now(),
  exit_time timestamptz,
  amount numeric(10,2) DEFAULT 0,
  payment_method text,
  operator_entry text,
  operator_exit text,
  customer_name text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.parking_records ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read parking_records" ON public.parking_records FOR SELECT TO public USING (true);
CREATE POLICY "Allow public insert parking_records" ON public.parking_records FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Allow public update parking_records" ON public.parking_records FOR UPDATE TO public USING (true);

CREATE INDEX idx_parking_records_plate ON public.parking_records(plate);
