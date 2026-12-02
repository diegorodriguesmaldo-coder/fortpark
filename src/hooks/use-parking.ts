import { useState, useCallback } from 'react';
import { useSupabaseClient } from '@/integrations/supabase/hooks';
import { useTenant } from './use-tenant';

export const useParking = () => {
  const supabase = useSupabaseClient();
  const { tenantId } = useTenant();
  const [isLoading, setIsLoading] = useState(false);

  const registerEntry = useCallback(async (plate: string, customerId?: string) => {
    if (!tenantId) throw new Error('No active tenant');
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('parking_records')
        .insert({
          plate,
          customer_id: customerId,
          tenant_id: tenantId,
          entry_time: new Date().toISOString(),
          status: 'active'
        })
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } finally {
      setIsLoading(false);
    }
  }, [supabase, tenantId]);

  const registerExit = useCallback(async (recordId: string, amount?: number) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('parking_records')
        .update({
          exit_time: new Date().toISOString(),
          status: 'completed',
          total_amount: amount
        })
        .eq('id', recordId)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } finally {
      setIsLoading(false);
    }
  }, [supabase]);

  return {
    registerEntry,
    registerExit,
    isLoading
  };
};
