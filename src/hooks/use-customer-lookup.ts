import { useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface CustomerData {
  plate: string;
  model: string | null;
  color: string | null;
  name: string | null;
  phone: string | null;
  category: string | null;
}

export function useCustomerLookup() {
  const [loading, setLoading] = useState(false);

  const lookupByPlate = useCallback(async (plate: string): Promise<CustomerData | null> => {
    if (!plate || plate.length < 7) return null;
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("customers")
        .select("*")
        .eq("plate", plate.toUpperCase())
        .maybeSingle();

      if (error || !data) return null;
      return {
        plate: data.plate,
        model: data.model,
        color: data.color,
        name: data.name,
        phone: data.phone,
        category: data.category,
      };
    } catch {
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const saveCustomer = useCallback(async (customer: CustomerData) => {
    const { error } = await supabase
      .from("customers")
      .upsert(
        {
          plate: customer.plate.toUpperCase(),
          model: customer.model,
          color: customer.color,
          name: customer.name,
          phone: customer.phone,
          category: customer.category,
        },
        { onConflict: "plate" }
      );
    if (error) console.error("Error saving customer:", error);
  }, []);

  return { lookupByPlate, saveCustomer, loading };
}
