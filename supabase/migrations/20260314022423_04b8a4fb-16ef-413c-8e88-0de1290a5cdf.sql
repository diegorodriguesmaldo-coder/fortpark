
CREATE TABLE public.expenses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  description TEXT NOT NULL,
  amount NUMERIC NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.expenses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read expenses" ON public.expenses FOR SELECT TO public USING (true);
CREATE POLICY "Allow public insert expenses" ON public.expenses FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Allow public delete expenses" ON public.expenses FOR DELETE TO public USING (true);
