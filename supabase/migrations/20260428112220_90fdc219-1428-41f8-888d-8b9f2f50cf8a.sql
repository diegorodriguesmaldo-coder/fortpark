-- Expand settings table
ALTER TABLE public.settings
  ADD COLUMN IF NOT EXISTS cash_register_enabled boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS cash_register_admin_only boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS car_photo_on_entry boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS fixed_qr_code boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS allow_pay_later boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS whatsapp_enabled boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS whatsapp_type text NOT NULL DEFAULT 'business',
  -- Employee permissions
  ADD COLUMN IF NOT EXISTS emp_change_payment boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS emp_view_caixa boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS emp_view_reports boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS emp_hide_exit_count boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS emp_view_history boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS block_daily_history boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS emp_cancel_entry boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS emp_register_monthly boolean NOT NULL DEFAULT false,
  -- Numbering & damage
  ADD COLUMN IF NOT EXISTS sequential_numbering_enabled boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS sequential_numbering_start integer NOT NULL DEFAULT 1,
  ADD COLUMN IF NOT EXISTS damage_registration_enabled boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS damage_registration_mode text NOT NULL DEFAULT 'completo',
  ADD COLUMN IF NOT EXISTS damage_photo_enabled boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS observations_enabled boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS emp_update_observations boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS show_observations_in_patio boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS plate_recognition boolean NOT NULL DEFAULT true,
  -- Registration & printing
  ADD COLUMN IF NOT EXISTS stay_on_entry_screen boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS disable_exit_print boolean NOT NULL DEFAULT false,
  -- Prisms
  ADD COLUMN IF NOT EXISTS numbered_prisms_enabled boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS numbered_prisms_count integer NOT NULL DEFAULT 0,
  -- Values
  ADD COLUMN IF NOT EXISTS allow_lower_amount boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS emp_allow_lower_amount boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS yearly_access_history boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS skip_received_amount boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS change_charge_method_on_exit boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS ask_model_color boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS show_customer_info boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS show_entry_employee boolean NOT NULL DEFAULT true,
  -- Admin delete vehicle
  ADD COLUMN IF NOT EXISTS admin_delete_vehicle boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS admin_delete_scope text NOT NULL DEFAULT 'any-admin',
  -- Printing options
  ADD COLUMN IF NOT EXISTS print_vehicle_photo boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS print_exit_2nd_copy boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS print_address boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS print_control_number_ticket boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS print_control_number_receipt boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS print_customer_name boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS print_charge_method boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS print_disable_qr boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS print_disable_tolerance boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS print_large_model_font boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS print_damages boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS print_cpf_cnpj boolean NOT NULL DEFAULT true,
  -- Business info
  ADD COLUMN IF NOT EXISTS business_address text DEFAULT 'Av. Nogueira Padilha, 2524',
  ADD COLUMN IF NOT EXISTS business_phone text DEFAULT '(15) 99651-7303',
  ADD COLUMN IF NOT EXISTS business_phone_type text DEFAULT 'whatsapp',
  ADD COLUMN IF NOT EXISTS business_cnpj text DEFAULT '21078014000106',
  ADD COLUMN IF NOT EXISTS receipt_entry_text text DEFAULT E'<<<<<Funcionamento>>>>>\nSeg à Sex - 06:30 às 00:00\nSábado - 07:30 às 18:00\nDomingo - Fechado',
  ADD COLUMN IF NOT EXISTS welcome_text text DEFAULT '>>>> Bem-vindo(a)! <<<<',
  ADD COLUMN IF NOT EXISTS receipt_footer_text text DEFAULT E'"...Para o homem é impossível, mas para Deus todas as coisas são possíveis".\nMateus 19:26',
  ADD COLUMN IF NOT EXISTS qr_code_value text DEFAULT '';

-- Cash sessions table
CREATE TABLE IF NOT EXISTS public.cash_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  opened_by uuid NOT NULL,
  opened_by_name text,
  opened_at timestamptz NOT NULL DEFAULT now(),
  closed_by uuid,
  closed_by_name text,
  closed_at timestamptz,
  initial_amount numeric NOT NULL DEFAULT 0,
  final_amount numeric,
  total_income numeric DEFAULT 0,
  total_expenses numeric DEFAULT 0,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.cash_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Auth users can read cash_sessions"
  ON public.cash_sessions FOR SELECT TO authenticated USING (true);

CREATE POLICY "Auth users can open cash_sessions"
  ON public.cash_sessions FOR INSERT TO authenticated WITH CHECK (auth.uid() = opened_by);

CREATE POLICY "Admin/gerente can close cash_sessions"
  ON public.cash_sessions FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'gerente'));
