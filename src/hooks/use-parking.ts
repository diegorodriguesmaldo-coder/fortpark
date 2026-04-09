import { useState, useCallback } from "react";
import type { ParkingSpot, VehicleEntry, ParkingRecord } from "@/types/parking";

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

  const registerEntry = useCallback((spotId: number, plate: string, model: string, phone?: string, category?: string, color?: string) => {
    setSpots((prev) =>
      prev.map((s) =>
        s.id === spotId
          ? {
              ...s,
              status: "occupied" as const,
              vehicle: { plate: plate.toUpperCase(), model, category, color, entryTime: new Date(), spotId, phone },
            }
          : s
      )
    );
  }, []);

  const registerExit = useCallback((spotId: number) => {
    setSpots((prev) => {
      const spot = prev.find((s) => s.id === spotId);
      if (spot?.vehicle) {
        setHistory((h) => [
          { ...spot.vehicle!, exitTime: new Date() },
          ...h,
        ]);
      }
      return prev.map((s) =>
        s.id === spotId ? { ...s, status: "available" as const, vehicle: undefined } : s
      );
    });
  }, []);

  const stats = {
    total: TOTAL_SPOTS,
    available: spots.filter((s) => s.status === "available").length,
    occupied: spots.filter((s) => s.status === "occupied").length,
    reserved: spots.filter((s) => s.status === "reserved").length,
  };

  return { spots, stats, history, registerEntry, registerExit };
}
