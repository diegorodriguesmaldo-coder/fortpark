import { motion } from "framer-motion";
import { Car, CircleCheck, CircleX, LayoutGrid } from "lucide-react";

interface Props {
  total: number;
  available: number;
  occupied: number;
  reserved: number;
}

const cards = [
  { key: "total", label: "Total de Vagas", icon: LayoutGrid, color: "text-primary" },
  { key: "available", label: "Disponíveis", icon: CircleCheck, color: "text-available" },
  { key: "occupied", label: "Ocupadas", icon: CircleX, color: "text-occupied" },
  { key: "reserved", label: "Reservadas", icon: Car, color: "text-reserved" },
] as const;

export default function StatsCards(props: Props) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((c, i) => (
        <motion.div
          key={c.key}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="rounded-lg bg-card border border-border p-5"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted-foreground">{c.label}</span>
            <c.icon className={`h-5 w-5 ${c.color}`} />
          </div>
          <p className="text-3xl font-bold tracking-tight">{props[c.key]}</p>
        </motion.div>
      ))}
    </div>
  );
}
