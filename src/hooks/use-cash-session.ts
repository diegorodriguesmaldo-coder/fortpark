import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useTenant } from "./use-tenant";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";

export interface CashSession {
  id: string;
  opened_by: string;
  opened_by_name: string | null;
  opened_at: string;
  closed_by: string | null;
  closed_by_name: string | null;
  closed_at: string | null;
  initial_amount: number;
  final_amount: number | null;
  total_income: number | null;
  total_expenses: number | null;
  notes: string | null;
}

export function useCashSession() {
 const { tenantId } = useTenant();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: session, isLoading } = useQuery({
    queryKey: ["cash_session", "current"],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from("cash_sessions").eq("tenant_id", tenantId)
        .select("*")
        .is("closed_at", null)
        .order("opened_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      if (error) {
        console.error(error);
        return null;
      }
      return data as CashSession | null;
    },
  });

  const openSession = useMutation({
    mutationFn: async (initialAmount: number) => {
      if (!user) throw new Error("Não autenticado");
      const { error } = await (supabase as any).from("cash_sessions").eq("tenant_id", tenantId).insert({
        opened_by: user.id,
        opened_by_name: user.email,
        initial_amount: initialAmount,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cash_session"] });
      toast.success("Caixa aberto!");
    },
    onError: (e: any) => toast.error(e.message ?? "Erro ao abrir caixa"),
  });

  const closeSession = useMutation({
    mutationFn: async ({ id, finalAmount, notes }: { id: string; finalAmount: number; notes?: string }) => {
      if (!user) throw new Error("Não autenticado");
      const { error } = await (supabase as any)
        .from("cash_sessions").eq("tenant_id", tenantId)
        .update({
          closed_by: user.id,
          closed_by_name: user.email,
          closed_at: new Date().toISOString(),
          final_amount: finalAmount,
          notes: notes ?? null,
        })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cash_session"] });
      toast.success("Caixa fechado!");
    },
    onError: (e: any) => toast.error(e.message ?? "Erro ao fechar caixa"),
  });

  return {
    session,
    isOpen: !!session,
    isLoading,
    openSession: openSession.mutate,
    closeSession: closeSession.mutate,
    isMutating: openSession.isPending || closeSession.isPending,
  };
}
