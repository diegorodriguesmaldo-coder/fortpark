import { useState, useCallback, useEffect } from "react";
import type { ParkingSpot, VehicleEntry, ParkingRecord } from "@/types/parking";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const TOTAL_SPOTS = 20;

const createInitialSpots = (): ParkingSpot[] =>
  Array.from({ length: TOTAL_SPOTS }, (_, i) => ({
    id: i + 1,
    label: `${String.fromCharCode(65 + Math.floor(i / 5))}${(i % 5) + 1}`,
    status: "available",
  }));

export function useParking() {
  const [spots, setSpots] = useState<ParkingSpot[]>(createInitialSpots);
  const [history, setHistory] = useState<ParkingRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchParkingData = useCallback(async () => {
    setLoading(true);
    try {
      // Fetch active entries (in patio)
      const { data: activeRecords, error: activeError } = await supabase
        .from("parking_records")
        .select("*")
        .is("exit_time", null);

      if (activeError) throw activeError;

      // Fetch history (last 50 exits)
      const { data: historyRecords, error: historyError } = await supabase
        .from("parking_records")
        .select("*")
        .not("exit_time", "is", null)
        .order("exit_time", { ascending: false })
        .limit(50);

      if (historyError) throw historyError;

      // Update spots state
      setSpots((prev) => {
        const newSpots = createInitialSpots();
        activeRecords?.forEach((record, index) => {
          if (index < newSpots.length) {
            newSpots[index] = {
              id: newSpots[index].id,
              label: newSpots[index].label,
              status: "occupied",
              vehicle: {
                plate: record.plate,
                model: record.model || "",
                category: record.category || "pequeno",
                entryTime: new Date(record.entry_time),
                spotId: newSpots[index].id,
                phone: "", 
              },
            };
          }
        });
        return newSpots;
      });

      // Update history state
      setHistory(
        (historyRecords || []).map((r) => ({
          plate: r.plate,
          model: r.model || "",
          category: r.category || "pequeno",
          entryTime: new Date(r.entry_time),
          exitTime: new Date(r.exit_time!),
          spotId: 0,
        }))
      );
    } catch (error) {
      console.error("Error fetching parking data:", error);
      toast.error("Erro ao carregar dados do pátio");
    } finally {
      setLoading(false);
    }
  }, []);

  // Initialize data
  useEffect(() => {
    fetchParkingData();
  }, [fetchParkingData]);

  const registerEntry = useCallback(async (spotId: number, plate: string, model: string, phone?: string, category?: string, color?: string) => {
    // First check if vehicle is already in patio in memory
    const alreadyIn = spots.some(s => s.status === "occupied" && s.vehicle?.plate.toUpperCase() === plate.toUpperCase());
    if (alreadyIn) {
      toast.error("Este veículo já está no pátio!");
      return false;
    }

    // Check in database
    const { data: existing, error: checkError } = await supabase
      .from("parking_records")
      .select("id")
      .eq("plate", plate.toUpperCase())
      .is("exit_time", null)
      .maybeSingle();

    if (existing) {
      toast.error("Este veículo já está no pátio!");
      return false;
    }

    const entryTime = new Date();
    const currentSpot = spots.find(s => s.id === spotId);
    const spotLabel = currentSpot?.label || "";
    
    // Optimistic update
    setSpots((prev) =>
      prev.map((s) =>
        s.id === spotId
          ? {
              ...s,
              status: "occupied" as const,
              vehicle: { plate: plate.toUpperCase(), model, category, color, entryTime, spotId, phone },
            }
          : s
      )
    );

    // Save to DB
    const { error } = await supabase.from("parking_records").insert({
      plate: plate.toUpperCase(),
      model,
      category,
      entry_time: entryTime.toISOString(),
      spot_label: spotLabel,
    });

    if (error) {
      console.error("Error saving entry:", error);
      toast.error("Erro ao salvar entrada no banco de dados");
      // Rollback optimistic update
      fetchParkingData();
      return false;
    }

    return true;
  }, [spots, fetchParkingData]);

  const registerExit = useCallback(async (spotId: number, amount?: number, paymentMethod?: string) => {
    const spot = spots.find((s) => s.id === spotId);
    if (!spot?.vehicle) return;

    const v = spot.vehicle;
    const exitTime = new Date();

    // Update DB first
    const { error } = await supabase
      .from("parking_records")
      .update({
        exit_time: exitTime.toISOString(),
        amount: amount || 0,
        payment_method: paymentMethod || "especie",
      })
      .eq("plate", v.plate)
      .is("exit_time", null);

    if (error) {
      console.error("Error saving exit:", error);
      toast.error("Erro ao salvar saída no banco de dados");
      return;
    }

    // Update state
    setSpots((prev) =>
      prev.map((s) =>
        s.id === spotId ? { ...s, status: "available" as const, vehicle: undefined } : s
      )
    );
    
    setHistory((h) => [
      { ...v, exitTime },
      ...h,
    ]);

    toast.success("Saída registrada com sucesso!");
  }, [spots]);

  const stats = {
    total: TOTAL_SPOTS,
    available: spots.filter((s) => s.status === "available").length,
    occupied: spots.filter((s) => s.status === "occupied").length,
    reserved: spots.filter((s) => s.status === "reserved").length,
  };

  return { spots, stats, history, registerEntry, registerExit, loading };
}