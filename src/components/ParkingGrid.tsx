import { motion } from "framer-motion";
import { Car, Bike } from "lucide-react";
import type { ParkingSpot } from "@/types/parking";

const COLOR_MAP: Record<string, string> = {
  "Vermelho": "#e53935", "Preto": "#212121", "Branco": "#fafafa", "Prata": "#9e9e9e",
  "Azul": "#1e88e5", "Cinza": "#757575", "Verde": "#43a047", "Amarelo": "#fdd835",
  "Marrom": "#6d4c41", "Bege": "#d7ccc8",
};

interface Props {
  spots: ParkingSpot[];
  onSpotClick: (spot: ParkingSpot) => void;
}

const statusStyles: Record<string, string> = {
  available: "bg-available/15 border-available/30 hover:bg-available/25",
  occupied: "bg-occupied/15 border-occupied/30 hover:bg-occupied/25",
  reserved: "bg-reserved/15 border-reserved/30 hover:bg-reserved/25",
};

const dotStyles: Record<string, string> = {
  available: "bg-available",
  occupied: "bg-occupied",
  reserved: "bg-reserved",
};

export default function ParkingGrid({ spots, onSpotClick }: Props) {
  return (
    <div className="rounded-lg bg-card border border-border p-6">
      <h2 className="text-lg font-semibold mb-4">Mapa de Vagas</h2>
      <div className="grid grid-cols-5 gap-3">
        {spots.map((spot, i) => (
          <motion.button
            key={spot.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.02 }}
            onClick={() => onSpotClick(spot)}
            className={`relative flex flex-col items-center justify-center rounded-md border p-4 transition-colors cursor-pointer ${statusStyles[spot.status]}`}
          >
            <div className={`absolute top-2 right-2 h-2 w-2 rounded-full ${dotStyles[spot.status]} ${spot.status === "available" ? "animate-pulse-slow" : ""}`} />
            {spot.status === "occupied" ? (
              (() => {
                const isMoto = spot.vehicle?.category === "moto";
                const VIcon = isMoto ? Bike : Car;
                const vColor = spot.vehicle?.color ? COLOR_MAP[spot.vehicle.color] || undefined : undefined;
                return <VIcon className="h-6 w-6 mb-1" style={vColor ? { color: vColor } : undefined} />;
              })()
            ) : (
              <span className="text-lg font-bold text-foreground">{spot.label}</span>
            )}
            {spot.vehicle && (
              <span className="text-xs text-muted-foreground mt-1 truncate max-w-full">
                {spot.vehicle.plate}
              </span>
            )}
            {spot.status === "available" && (
              <span className="text-[10px] text-available mt-1">Livre</span>
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
