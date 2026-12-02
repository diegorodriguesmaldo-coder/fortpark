import { useState, useCallback, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { ParkingSpot } from '@/types/parking';

export const useParking = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [spots, setSpots] = useState<ParkingSpot[]>([]);
  const [stats, setStats] = useState({ occupied: 0, available: 20 });
  const [history, setHistory] = useState<any[]>([]);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      // Buscar registros ativos para calcular ocupação
      const { data: records, error } = await supabase
        .from('parking_records')
        .select('*')
        .eq('status', 'active');

      if (error) throw error;

      const occupiedCount = records?.length || 0;
      const totalSpots = 20; // Valor padrão ou vindo de settings
      
      // Gerar spots mockados baseados nos registros
      const generatedSpots: ParkingSpot[] = Array.from({ length: totalSpots }, (_, i) => {
        const record = records?.find((r: any) => r.spot_id === i + 1);
        return {
          id: i + 1,
          status: record ? 'occupied' : 'available',
          vehicle: record ? { plate: record.plate, model: record.model || 'Unknown', category: record.category || 'car' } : undefined
        };
      });

      setSpots(generatedSpots);
      setStats({
        occupied: occupiedCount,
        available: totalSpots - occupiedCount
      });
      setHistory(records || []);
    } catch (error) {
      console.error('Erro ao buscar dados do estacionamento:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const registerEntry = useCallback(async (spotId: number, plate: string, model?: string, phone?: string, category?: string, color?: string) => {
    setIsLoading(true);
    try {
      const { error } = await supabase
        .from('parking_records')
        .insert({
          plate,
          spot_id: spotId,
          entry_time: new Date().toISOString(),
          status: 'active',
          model,
          phone,
          category,
          color
        });
      
      if (error) throw error;
      
      await fetchData(); // Recarregar dados após entrada
      return true;
    } catch (error) {
      console.error(error);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [fetchData]);

  const registerExit = useCallback(async (spotId: number) => {
    setIsLoading(true);
    try {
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
      
      await fetchData(); // Recarregar dados após saída
      return true;
    } catch (error) {
      console.error(error);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [fetchData]);

  return {
    spots,
    stats,
    history,
    registerEntry,
    registerExit,
    isLoading
  };
};
