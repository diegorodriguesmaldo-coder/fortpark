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
          created_at: string | null
          id: string
          logo_url: string | null
          parking_name: string | null
          pix_key: string | null
          pix_key_type: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          logo_url?: string | null
          parking_name?: string | null
          pix_key?: string | null
          pix_key_type?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          logo_url?: string | null
          parking_name?: string | null
          pix_key?: string | null
          pix_key_type?: string | null
          updated_at?: string | null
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
