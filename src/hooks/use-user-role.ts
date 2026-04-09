import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";

export type AppRole = "admin" | "gerente" | "operador";

export function useUserRole() {
  const { user } = useAuth();
  const [role, setRole] = useState<AppRole | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setRole(null);
      setLoading(false);
      return;
    }

    const fetchRole = async () => {
      const { data, error } = await supabase.rpc("get_user_role", {
        _user_id: user.id,
      });
      if (!error && data) {
        setRole(data as AppRole);
      } else {
        setRole("operador");
      }
      setLoading(false);
    };

    fetchRole();
  }, [user]);

  const isAdmin = role === "admin";
  const isGerente = role === "gerente";
  const canAccessAdmin = isAdmin || isGerente;

  return { role, loading, isAdmin, isGerente, canAccessAdmin };
}
