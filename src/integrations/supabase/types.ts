export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      cash_sessions: {
        Row: {
          closed_at: string | null
          closed_by: string | null
          closed_by_name: string | null
          created_at: string
          final_amount: number | null
          id: string
          initial_amount: number
          notes: string | null
          opened_at: string
          opened_by: string
          opened_by_name: string | null
          total_expenses: number | null
          total_income: number | null
        }
        Insert: {
          closed_at?: string | null
          closed_by?: string | null
          closed_by_name?: string | null
          created_at?: string
          final_amount?: number | null
          id?: string
          initial_amount?: number
          notes?: string | null
          opened_at?: string
          opened_by: string
          opened_by_name?: string | null
          total_expenses?: number | null
          total_income?: number | null
        }
        Update: {
          closed_at?: string | null
          closed_by?: string | null
          closed_by_name?: string | null
          created_at?: string
          final_amount?: number | null
          id?: string
          initial_amount?: number
          notes?: string | null
          opened_at?: string
          opened_by?: string
          opened_by_name?: string | null
          total_expenses?: number | null
          total_income?: number | null
        }
        Relationships: []
      }
      customers: {
        Row: {
          category: string | null
          color: string | null
          created_at: string
          id: string
          model: string | null
          name: string | null
          phone: string | null
          plate: string
          updated_at: string
        }
        Insert: {
          category?: string | null
          color?: string | null
          created_at?: string
          id?: string
          model?: string | null
          name?: string | null
          phone?: string | null
          plate: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          color?: string | null
          created_at?: string
          id?: string
          model?: string | null
          name?: string | null
          phone?: string | null
          plate?: string
          updated_at?: string
        }
        Relationships: []
      }
      employees: {
        Row: {
          created_at: string
          email: string | null
          id: string
          is_active: boolean
          name: string
          phone: string | null
          pin_code: string | null
          role: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean
          name: string
          phone?: string | null
          pin_code?: string | null
          role?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean
          name?: string
          phone?: string | null
          pin_code?: string | null
          role?: string
          updated_at?: string
        }
        Relationships: []
      }
      expenses: {
        Row: {
          amount: number
          created_at: string
          description: string
          id: string
        }
        Insert: {
          amount?: number
          created_at?: string
          description: string
          id?: string
        }
        Update: {
          amount?: number
          created_at?: string
          description?: string
          id?: string
        }
        Relationships: []
      }
      monthly_customers: {
        Row: {
          category: string | null
          color: string | null
          created_at: string
          email: string | null
          end_date: string | null
          id: string
          is_active: boolean
          model: string | null
          monthly_price: number
          name: string
          notes: string | null
          payment_day: number | null
          phone: string | null
          plate: string
          spot_label: string | null
          start_date: string
          updated_at: string
        }
        Insert: {
          category?: string | null
          color?: string | null
          created_at?: string
          email?: string | null
          end_date?: string | null
          id?: string
          is_active?: boolean
          model?: string | null
          monthly_price?: number
          name: string
          notes?: string | null
          payment_day?: number | null
          phone?: string | null
          plate: string
          spot_label?: string | null
          start_date?: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          color?: string | null
          created_at?: string
          email?: string | null
          end_date?: string | null
          id?: string
          is_active?: boolean
          model?: string | null
          monthly_price?: number
          name?: string
          notes?: string | null
          payment_day?: number | null
          phone?: string | null
          plate?: string
          spot_label?: string | null
          start_date?: string
          updated_at?: string
        }
        Relationships: []
      }
      parking_records: {
        Row: {
          amount: number | null
          category: string | null
          created_at: string
          customer_name: string | null
          entry_time: string
          exit_time: string | null
          id: string
          model: string | null
          operator_entry: string | null
          operator_exit: string | null
          payment_method: string | null
          plate: string
          spot_label: string | null
        }
        Insert: {
          amount?: number | null
          category?: string | null
          created_at?: string
          customer_name?: string | null
          entry_time?: string
          exit_time?: string | null
          id?: string
          model?: string | null
          operator_entry?: string | null
          operator_exit?: string | null
          payment_method?: string | null
          plate: string
          spot_label?: string | null
        }
        Update: {
          amount?: number | null
          category?: string | null
          created_at?: string
          customer_name?: string | null
          entry_time?: string
          exit_time?: string | null
          id?: string
          model?: string | null
          operator_entry?: string | null
          operator_exit?: string | null
          payment_method?: string | null
          plate?: string
          spot_label?: string | null
        }
        Relationships: []
      }
      partnerships: {
        Row: {
          company_name: string
          contact_name: string | null
          created_at: string
          discount_percent: number | null
          discount_type: string | null
          id: string
          is_active: boolean
          max_hours_free: number | null
          notes: string | null
          phone: string | null
          updated_at: string
        }
        Insert: {
          company_name: string
          contact_name?: string | null
          created_at?: string
          discount_percent?: number | null
          discount_type?: string | null
          id?: string
          is_active?: boolean
          max_hours_free?: number | null
          notes?: string | null
          phone?: string | null
          updated_at?: string
        }
        Update: {
          company_name?: string
          contact_name?: string | null
          created_at?: string
          discount_percent?: number | null
          discount_type?: string | null
          id?: string
          is_active?: boolean
          max_hours_free?: number | null
          notes?: string | null
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      pricing_rules: {
        Row: {
          additional_hour_price: number
          category: string
          charge_type: string
          created_at: string
          daily_max_price: number | null
          description: string | null
          end_time: string | null
          first_hour_price: number
          id: string
          is_active: boolean
          monthly_price: number | null
          overnight_price: number | null
          start_time: string | null
          updated_at: string
        }
        Insert: {
          additional_hour_price?: number
          category?: string
          charge_type?: string
          created_at?: string
          daily_max_price?: number | null
          description?: string | null
          end_time?: string | null
          first_hour_price?: number
          id?: string
          is_active?: boolean
          monthly_price?: number | null
          overnight_price?: number | null
          start_time?: string | null
          updated_at?: string
        }
        Update: {
          additional_hour_price?: number
          category?: string
          charge_type?: string
          created_at?: string
          daily_max_price?: number | null
          description?: string | null
          end_time?: string | null
          first_hour_price?: number
          id?: string
          is_active?: boolean
          monthly_price?: number | null
          overnight_price?: number | null
          start_time?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          id: string
          parking_name: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          display_name?: string | null
          id?: string
          parking_name?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          id?: string
          parking_name?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      promotions: {
        Row: {
          conditions: string | null
          created_at: string
          description: string | null
          discount_percent: number | null
          discount_value: number | null
          end_date: string | null
          id: string
          is_active: boolean
          name: string
          start_date: string | null
          updated_at: string
        }
        Insert: {
          conditions?: string | null
          created_at?: string
          description?: string | null
          discount_percent?: number | null
          discount_value?: number | null
          end_date?: string | null
          id?: string
          is_active?: boolean
          name: string
          start_date?: string | null
          updated_at?: string
        }
        Update: {
          conditions?: string | null
          created_at?: string
          description?: string | null
          discount_percent?: number | null
          discount_value?: number | null
          end_date?: string | null
          id?: string
          is_active?: boolean
          name?: string
          start_date?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      settings: {
        Row: {
          admin_delete_scope: string
          admin_delete_vehicle: boolean
          allow_lower_amount: boolean
          allow_pay_later: boolean
          ask_model_color: boolean
          block_daily_history: boolean
          business_address: string | null
          business_cnpj: string | null
          business_phone: string | null
          business_phone_type: string | null
          car_photo_on_entry: boolean
          cash_register_admin_only: boolean
          cash_register_enabled: boolean
          change_charge_method_on_exit: boolean
          created_at: string | null
          damage_photo_enabled: boolean
          damage_registration_enabled: boolean
          damage_registration_mode: string
          disable_exit_print: boolean
          emp_allow_lower_amount: boolean
          emp_cancel_entry: boolean
          emp_change_payment: boolean
          emp_hide_exit_count: boolean
          emp_register_monthly: boolean
          emp_update_observations: boolean
          emp_view_caixa: boolean
          emp_view_history: boolean
          emp_view_reports: boolean
          fixed_qr_code: boolean
          id: string
          logo_url: string | null
          numbered_prisms_count: number
          numbered_prisms_enabled: boolean
          observations_enabled: boolean
          parking_name: string | null
          pix_key: string | null
          pix_key_type: string | null
          plate_recognition: boolean
          print_address: boolean
          print_charge_method: boolean
          print_control_number_receipt: boolean
          print_control_number_ticket: boolean
          print_cpf_cnpj: boolean
          print_customer_name: boolean
          print_damages: boolean
          print_disable_qr: boolean
          print_disable_tolerance: boolean
          print_exit_2nd_copy: boolean
          print_large_model_font: boolean
          print_vehicle_photo: boolean
          qr_code_value: string | null
          receipt_entry_text: string | null
          receipt_footer_text: string | null
          sequential_numbering_enabled: boolean
          sequential_numbering_start: number
          show_customer_info: boolean
          show_entry_employee: boolean
          show_observations_in_patio: boolean
          skip_received_amount: boolean
          stay_on_entry_screen: boolean
          updated_at: string | null
          welcome_text: string | null
          whatsapp_enabled: boolean
          whatsapp_type: string
          yearly_access_history: boolean
        }
        Insert: {
          admin_delete_scope?: string
          admin_delete_vehicle?: boolean
          allow_lower_amount?: boolean
          allow_pay_later?: boolean
          ask_model_color?: boolean
          block_daily_history?: boolean
          business_address?: string | null
          business_cnpj?: string | null
          business_phone?: string | null
          business_phone_type?: string | null
          car_photo_on_entry?: boolean
          cash_register_admin_only?: boolean
          cash_register_enabled?: boolean
          change_charge_method_on_exit?: boolean
          created_at?: string | null
          damage_photo_enabled?: boolean
          damage_registration_enabled?: boolean
          damage_registration_mode?: string
          disable_exit_print?: boolean
          emp_allow_lower_amount?: boolean
          emp_cancel_entry?: boolean
          emp_change_payment?: boolean
          emp_hide_exit_count?: boolean
          emp_register_monthly?: boolean
          emp_update_observations?: boolean
          emp_view_caixa?: boolean
          emp_view_history?: boolean
          emp_view_reports?: boolean
          fixed_qr_code?: boolean
          id?: string
          logo_url?: string | null
          numbered_prisms_count?: number
          numbered_prisms_enabled?: boolean
          observations_enabled?: boolean
          parking_name?: string | null
          pix_key?: string | null
          pix_key_type?: string | null
          plate_recognition?: boolean
          print_address?: boolean
          print_charge_method?: boolean
          print_control_number_receipt?: boolean
          print_control_number_ticket?: boolean
          print_cpf_cnpj?: boolean
          print_customer_name?: boolean
          print_damages?: boolean
          print_disable_qr?: boolean
          print_disable_tolerance?: boolean
          print_exit_2nd_copy?: boolean
          print_large_model_font?: boolean
          print_vehicle_photo?: boolean
          qr_code_value?: string | null
          receipt_entry_text?: string | null
          receipt_footer_text?: string | null
          sequential_numbering_enabled?: boolean
          sequential_numbering_start?: number
          show_customer_info?: boolean
          show_entry_employee?: boolean
          show_observations_in_patio?: boolean
          skip_received_amount?: boolean
          stay_on_entry_screen?: boolean
          updated_at?: string | null
          welcome_text?: string | null
          whatsapp_enabled?: boolean
          whatsapp_type?: string
          yearly_access_history?: boolean
        }
        Update: {
          admin_delete_scope?: string
          admin_delete_vehicle?: boolean
          allow_lower_amount?: boolean
          allow_pay_later?: boolean
          ask_model_color?: boolean
          block_daily_history?: boolean
          business_address?: string | null
          business_cnpj?: string | null
          business_phone?: string | null
          business_phone_type?: string | null
          car_photo_on_entry?: boolean
          cash_register_admin_only?: boolean
          cash_register_enabled?: boolean
          change_charge_method_on_exit?: boolean
          created_at?: string | null
          damage_photo_enabled?: boolean
          damage_registration_enabled?: boolean
          damage_registration_mode?: string
          disable_exit_print?: boolean
          emp_allow_lower_amount?: boolean
          emp_cancel_entry?: boolean
          emp_change_payment?: boolean
          emp_hide_exit_count?: boolean
          emp_register_monthly?: boolean
          emp_update_observations?: boolean
          emp_view_caixa?: boolean
          emp_view_history?: boolean
          emp_view_reports?: boolean
          fixed_qr_code?: boolean
          id?: string
          logo_url?: string | null
          numbered_prisms_count?: number
          numbered_prisms_enabled?: boolean
          observations_enabled?: boolean
          parking_name?: string | null
          pix_key?: string | null
          pix_key_type?: string | null
          plate_recognition?: boolean
          print_address?: boolean
          print_charge_method?: boolean
          print_control_number_receipt?: boolean
          print_control_number_ticket?: boolean
          print_cpf_cnpj?: boolean
          print_customer_name?: boolean
          print_damages?: boolean
          print_disable_qr?: boolean
          print_disable_tolerance?: boolean
          print_exit_2nd_copy?: boolean
          print_large_model_font?: boolean
          print_vehicle_photo?: boolean
          qr_code_value?: string | null
          receipt_entry_text?: string | null
          receipt_footer_text?: string | null
          sequential_numbering_enabled?: boolean
          sequential_numbering_start?: number
          show_customer_info?: boolean
          show_entry_employee?: boolean
          show_observations_in_patio?: boolean
          skip_received_amount?: boolean
          stay_on_entry_screen?: boolean
          updated_at?: string | null
          welcome_text?: string | null
          whatsapp_enabled?: boolean
          whatsapp_type?: string
          yearly_access_history?: boolean
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_user_role: { Args: { _user_id: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_manager: { Args: { _user_id: string }; Returns: boolean }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "gerente" | "operador"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "gerente", "operador"],
    },
  },
} as const
