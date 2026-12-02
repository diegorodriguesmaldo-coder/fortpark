import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useTenant } from "./use-tenant";
import { toast } from "sonner";

export interface Settings {
  id: string;
  parking_name: string;
  logo_url: string | null;
  pix_key: string | null;
  pix_key_type: string | null;
  // Cash register
  cash_register_enabled: boolean;
  cash_register_admin_only: boolean;
  // Entry options
  car_photo_on_entry: boolean;
  fixed_qr_code: boolean;
  allow_pay_later: boolean;
  // WhatsApp
  whatsapp_enabled: boolean;
  whatsapp_type: string;
  // Employee permissions
  emp_change_payment: boolean;
  emp_view_caixa: boolean;
  emp_view_reports: boolean;
  emp_hide_exit_count: boolean;
  emp_view_history: boolean;
  block_daily_history: boolean;
  emp_cancel_entry: boolean;
  emp_register_monthly: boolean;
  // Numbering & damage
  sequential_numbering_enabled: boolean;
  sequential_numbering_start: number;
  damage_registration_enabled: boolean;
  damage_registration_mode: string;
  damage_photo_enabled: boolean;
  observations_enabled: boolean;
  emp_update_observations: boolean;
  show_observations_in_patio: boolean;
  plate_recognition: boolean;
  stay_on_entry_screen: boolean;
  disable_exit_print: boolean;
  numbered_prisms_enabled: boolean;
  numbered_prisms_count: number;
  // Values & customer
  allow_lower_amount: boolean;
  emp_allow_lower_amount: boolean;
  yearly_access_history: boolean;
  skip_received_amount: boolean;
  change_charge_method_on_exit: boolean;
  ask_model_color: boolean;
  show_customer_info: boolean;
  show_entry_employee: boolean;
  // Admin delete
  admin_delete_vehicle: boolean;
  admin_delete_scope: string;
  // Printing
  print_vehicle_photo: boolean;
  print_exit_2nd_copy: boolean;
  print_address: boolean;
  print_control_number_ticket: boolean;
  print_control_number_receipt: boolean;
  print_customer_name: boolean;
  print_charge_method: boolean;
  print_disable_qr: boolean;
  print_disable_tolerance: boolean;
  print_large_model_font: boolean;
  print_damages: boolean;
  print_cpf_cnpj: boolean;
  // Business info
  business_address: string | null;
  business_phone: string | null;
  business_phone_type: string | null;
  business_cnpj: string | null;
  receipt_entry_text: string | null;
  welcome_text: string | null;
  receipt_footer_text: string | null;
  qr_code_value: string | null;
}

export function useSettings() {
 const { tenantId } = useTenant();
  const queryClient = useQueryClient();

  const { data: settings, isLoading } = useQuery({
    queryKey: ["settings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("settings").eq("tenant_id", tenantId)
        .select("*")
        .maybeSingle();

      if (error || !data) {
        console.error("Error fetching settings:", error);
        return null;
      }
      return data as unknown as Settings;
    },
  });

  const updateSettings = useMutation({
    mutationFn: async (newSettings: Partial<Settings>) => {
      const { data: currentSettings } = await supabase
        .from("settings").eq("tenant_id", tenantId)
        .select("id")
        .maybeSingle();

      if (currentSettings) {
        const { error } = await supabase
          .from("settings").eq("tenant_id", tenantId)
          .update(newSettings as any)
          .eq("id", currentSettings.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("settings").eq("tenant_id", tenantId)
          .insert([newSettings as any]);
        if (error) throw error;
      }
    },
    onMutate: async (newSettings) => {
      await queryClient.cancelQueries({ queryKey: ["settings"] });
      const previous = queryClient.getQueryData<Settings>(["settings"]);
      if (previous) {
        queryClient.setQueryData(["settings"], { ...previous, ...newSettings });
      }
      return { previous };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settings"] });
    },
    onError: (error, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["settings"], context.previous);
      }
      console.error("Error updating settings:", error);
      toast.error("Erro ao atualizar configurações");
    },
  });

  const uploadLogo = useMutation({
    mutationFn: async (file: File) => {
      const fileExt = file.name.split(".").pop();
      const fileName = `logo-${Math.random()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("logos")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from("logos")
        .getPublicUrl(filePath);

      await updateSettings.mutateAsync({ logo_url: publicUrl });
      return publicUrl;
    },
    onSuccess: () => {
      toast.success("Logotipo atualizado!");
    },
    onError: (error) => {
      console.error("Error uploading logo:", error);
      toast.error("Erro ao fazer upload do logotipo");
    },
  });

  return {
    settings,
    isLoading,
    updateSettings: updateSettings.mutate,
    uploadLogo: uploadLogo.mutate,
    isUpdating: updateSettings.isPending || uploadLogo.isPending,
  };
}
