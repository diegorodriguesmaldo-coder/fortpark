import type { ParkingRecord } from "@/types/parking";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { motion } from "framer-motion";

interface Props {
  records: ParkingRecord[];
}

export default function HistoryTable({ records }: Props) {
  if (records.length === 0) {
    return (
      <div className="rounded-lg bg-card border border-border p-6">
        <h2 className="text-lg font-semibold mb-4">Histórico</h2>
        <p className="text-muted-foreground text-sm text-center py-8">
          Nenhum registro ainda. Registre a saída de um veículo para ver o histórico.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg bg-card border border-border p-6">
      <h2 className="text-lg font-semibold mb-4">Histórico Recente</h2>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Placa</TableHead>
              <TableHead>Modelo</TableHead>
              <TableHead>Entrada</TableHead>
              <TableHead>Saída</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.slice(0, 10).map((r, i) => (
              <motion.tr
                key={`${r.plate}-${i}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="border-b border-border"
              >
                <TableCell className="font-mono font-semibold">{r.plate}</TableCell>
                <TableCell>{r.model}</TableCell>
                <TableCell className="text-muted-foreground">
                  {r.entryTime.toLocaleTimeString("pt-BR")}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {r.exitTime?.toLocaleTimeString("pt-BR") ?? "—"}
                </TableCell>
              </motion.tr>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
