-- Consolidar RLS para multi-tenancy em todas as tabelas de negócio
ALTER TABLE public.parking_records ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Tenants can read own records" ON public.parking_records;
CREATE POLICY "Tenants can read own records" ON public.parking_records FOR SELECT TO authenticated USING (tenant_id = public.get_user_tenant_id(auth.uid()));

ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Tenants can read own customers" ON public.customers;
CREATE POLICY "Tenants can read own customers" ON public.customers FOR SELECT TO authenticated USING (tenant_id = public.get_user_tenant_id(auth.uid()));

-- Garantir que a função get_user_tenant_id exista
CREATE OR REPLACE FUNCTION public.get_user_tenant_id(_user_id uuid)
RETURNS uuid
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS \$\$
  SELECT tenant_id FROM public.user_tenants WHERE user_id = _user_id LIMIT 1;
\$\$;