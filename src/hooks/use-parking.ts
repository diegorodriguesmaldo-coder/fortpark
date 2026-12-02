import { useState, useCallback, useEffect } from 'react';
import { useSupabaseClient } from '@/integrations/supabase/hooks';
import { useTenant } from './use-tenant';
import type { ParkingSpot } from '@/types/parking';

export const useParking = () => {
  const supabase = useSupabaseClient();
  const { tenantId } = useTenant();
  const [isLoading, setIsLoading] = useState(false);
  const [spots, setSpots] = useState<ParkingSpot[]>([]);
  const [stats, setStats] = useState({ occupied: 0, available: 0 });
  const [history, setHistory] = useState<any[]>([]);

  // Fetch parking data when tenant changes
  useEffect(() => {
    if (!tenantId) return;

    const fetchData = async () => {
      setIsLoading(true);
      try {
        // Fetch spots (assuming a 'spots' table exists or we derive from records)
        // For now, let's assume we fetch active records to determine occupancy
        const { data: records, error: recError } = await supabase
          .from('parking_records')
          .select('*')
          .eq('tenant_id', tenantId)
          .eq('status', 'active');

        if (recError) throw recError;

        // Mocking spots based on records for now if no dedicated spots table
        // In a real app, you'd have a 'spots' table. Let's assume 20 spots for demo.
        const totalSpots = 20;
        const occupiedCount = records?.length || 0;
        
        const generatedSpots: ParkingSpot[] = Array.from({ length: totalSpots }, (_, i) => {
          const record = records?.find((r: any) => r.spot_id === i + 1); // Assuming spot_id exists
          return {
            id: i + 1,
            status: record ? 'occupied' : 'available',
            vehicle: record ? { plate: record.plate, model: 'Unknown', category: 'car' } : undefined
          };
        });

        setSpots(generatedSpots);
        setStats({
          occupied: occupiedCount,
          available: totalSpots - occupiedCount
        });
        setHistory(records || []);

      } catch (error) {
        console.error('Error fetching parking data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [tenantId, supabase]);

  const registerEntry = useCallback(async (spotId: number, plate: string, model?: string, phone?: string, category?: string, color?: string) => {
    if (!tenantId) throw new Error('No active tenant');
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('parking_records')
        .insert({
          plate,
          tenant_id: tenantId,
          entry_time: new Date().toISOString(),
          status: 'active',
          spot_id: spotId,
          model,
          phone,
          category,
          color
        })
        .select()
        .single();
      
      if (error) throw error;
      
      // Update local state
      setSpots(prev => prev.map(s => s.id === spotId ? { ...s, status: 'occupied', vehicle: { plate, model, category } } : s));
      setStats(prev => ({ ...prev, occupied: prev.occupied + 1, available: prev.available - 1 }));
      
      return true;
    } catch (error) {
      console.error(error);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [supabase, tenantId]);

  const registerExit = useCallback(async (spotId: number) => {
    setIsLoading(true);
    try {
      // Find active record for this spot
      const { data: record } = await supabase
        .from('parking_records')
        .select('id')
        .eq('spot_id', spotId)
        .eq('status', 'active')
        .single();

      if (record) {
        await supabase
          .from('parking_records')
          .update({
            exit_time: new Date().toISOString(),
            status: 'completed'
          })
          .eq('id', record.id);
      }
      
      // Update local state
      setSpots(prev => prev.map(s => s.id === spotId ? { ...s, status: 'available', vehicle: undefined } : s));
      setStats(prev => ({ ...prev, occupied: Math.max(0, prev.occupied - 1), available: prev.available + 1 }));
      
      return true;
    } catch (error) {
      console.error(error);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [supabase]);

  return {
    spots,
    stats,
    history,
    registerEntry,
    registerExit,
    isLoading
  };
};
