import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./use-auth";

export function useTenant() {
  const { user } = useAuth();
  const [tenantId, setTenantId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setTenantId(null);
      setLoading(false);
      return;
    }

    const fetchTenant = async () => {
      const { data, error } = await supabase
        .from("user_tenants")
        .select("tenant_id")
        .eq("user_id", user.id)
        .single();

      if (data) {
        setTenantId(data.tenant_id);
      } else {
        console.error("No tenant found for user", error);
      }
      setLoading(false);
    };

    fetchTenant();
  }, [user]);

  return { tenantId, loading };
}
