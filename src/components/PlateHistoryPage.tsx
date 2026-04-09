import { useState } from "react";
import { ArrowLeft, Search, CreditCard, Banknote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface ParkingRecord {
  id: string;
  plate: string;
  model: string | null;
  entry_time: string;
  exit_time: string | null;
  amount: number | null;
  payment_method: string | null;
  operator_entry: string | null;
  operator_exit: string | null;
  spot_label: string | null;
}

const PixIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 512 512" className={className} fill="currentColor">
    <path d="M382.56 349.37c-16.89 0-32.78-6.58-44.74-18.53l-69.05-69.05c-4.45-4.26-12.22-4.31-16.76 0l-69.34 69.34c-11.96 11.95-27.85 18.53-44.74 18.53h-11.27l87.47 87.47c24.7 24.7 64.74 24.7 89.44 0l87.78-87.78h-8.79zM137.93 162.34c16.89 0 32.78 6.58 44.74 18.53l69.34 69.34c4.62 4.62 12.06 4.62 16.76 0l69.05-69.05c11.96-11.96 27.85-18.53 44.74-18.53h8.79l-87.78-87.78c-24.7-24.7-64.74-24.7-89.44 0l-87.47 87.47h11.27z" />
    <path d="M448.26 214.11l-42.39-42.39c-1.26.53-2.57.92-3.91 1.18-2.36.46-4.81.68-7.4.68-12.62 0-24.49-4.91-33.42-13.84l-69.05-69.05c-8.92-8.73-23.74-8.73-32.85 0l-69.34 69.34c-8.93 8.93-20.8 13.84-33.42 13.84-2.59 0-5.04-.22-7.4-.68-1.34-.26-2.65-.65-3.91-1.18l-42.68 42.68c-24.7 24.7-24.7 64.74 0 89.44l42.68 42.68c1.26-.53 2.57-.92 3.91-1.18 2.36-.46 4.81-.68 7.4-.68 12.62 0 24.49 4.91 33.42 13.84l69.34 69.34c4.38 4.38 10.19 6.79 16.43 6.79s12.05-2.41 16.43-6.79l69.05-69.05c8.93-8.93 20.8-13.84 33.42-13.84 2.59 0 5.04.22 7.4.68 1.34.26 2.65.65 3.91 1.18l42.39-42.39c24.7-24.7 24.7-64.75-.01-89.44z" opacity="0.3" />
  </svg>
);

const PaymentIcon = ({ method }: { method?: string | null }) => {
  switch (method) {
    case "pix": return <PixIcon className="h-6 w-6 text-[#32BCAD]" />;
    case "credit": return <CreditCard className="h-6 w-6 text-blue-500" />;
    case "debit": return <CreditCard className="h-6 w-6 text-orange-500" />;
    case "cash": return <Banknote className="h-6 w-6 text-green-600" />;
    default: return null;
  }
};

const formatCurrency = (value: number) =>
  `R$ ${value.toFixed(2).replace(".", ",")}`;

const formatDateTime = (dateStr: string) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }) + " - " + d.toLocaleTimeString("pt-BR");
};

const calcDuration = (entry: string, exit: string) => {
  const diff = new Date(exit).getTime() - new Date(entry).getTime();
  const hours = Math.floor(diff / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};

interface PlateHistoryPageProps {
  onBack: () => void;
}

export default function PlateHistoryPage({ onBack }: PlateHistoryPageProps) {
  const [plate, setPlate] = useState("");
  const [records, setRecords] = useState<ParkingRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    const cleanPlate = plate.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
    if (cleanPlate.length < 3) {
      toast.error("Digite pelo menos 3 caracteres da placa");
      return;
    }

    setLoading(true);
    setSearched(true);

    const { data, error } = await supabase
      .from("parking_records")
      .select("*")
      .ilike("plate", `%${cleanPlate}%`)
      .order("entry_time", { ascending: false });

    if (error) {
      toast.error("Erro ao buscar histórico");
      console.error(error);
    } else {
      setRecords((data as ParkingRecord[]) || []);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-destructive text-destructive-foreground">
        <div className="flex items-center gap-3 px-4 py-3">
          <Button variant="ghost" size="icon" onClick={onBack} className="text-destructive-foreground hover:bg-destructive/80">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">Histórico de acessos</h1>
        </div>
      </header>

      {/* Search bar */}
      <div className="px-4 py-4 border-b border-border bg-background">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 flex-1">
            <span className="text-lg font-bold text-foreground whitespace-nowrap">Placa</span>
            <Input
              value={plate}
              onChange={(e) => setPlate(e.target.value.toUpperCase())}
              placeholder="ABC1234"
              className="text-lg font-mono font-bold border-0 border-b-2 border-destructive rounded-none bg-transparent focus-visible:ring-0 focus-visible:border-destructive px-1"
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
          </div>
          <Button
            onClick={handleSearch}
            disabled={loading}
            className="bg-muted-foreground/60 hover:bg-muted-foreground/80 text-white font-bold px-6"
          >
            CONSULTAR
          </Button>
        </div>
      </div>

      {/* Results */}
      {searched && (
        <>
          {/* Count header */}
          <div className="bg-muted/50 py-2 px-4 border-b border-border">
            <p className="text-center text-base font-bold text-foreground">
              Número de acessos: {records.length}
            </p>
          </div>

          {/* Records list */}
          <div className="flex-1 overflow-y-auto">
            {records.length === 0 ? (
              <div className="flex items-center justify-center py-16 text-muted-foreground text-sm">
                Nenhum registro encontrado para esta placa
              </div>
            ) : (
              records.map((record) => (
                <div key={record.id} className="border-b border-border px-4 py-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-0.5">
                      <p className="text-sm text-muted-foreground">
                        Entrada: {formatDateTime(record.entry_time)}
                      </p>
                      {record.exit_time && (
                        <p className="text-sm text-muted-foreground">
                          Saída: {formatDateTime(record.exit_time)}
                        </p>
                      )}
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm text-muted-foreground">Permanência:</span>
                        {record.exit_time ? (
                          <span className="text-sm text-muted-foreground">
                            {calcDuration(record.entry_time, record.exit_time)}
                          </span>
                        ) : (
                          <span className="text-sm text-muted-foreground">Em aberto</span>
                        )}
                        <span className="text-base font-bold text-foreground ml-4">
                          {formatCurrency(record.amount ?? 0)}
                        </span>
                      </div>
                      {record.operator_exit && (
                        <p className="text-sm text-muted-foreground">
                          Saí: {record.operator_exit}
                        </p>
                      )}
                      <p className="text-sm text-muted-foreground">
                        Ent: {record.operator_entry || "Fort Park"}
                      </p>
                    </div>

                    {/* Payment icon */}
                    <div className="shrink-0 ml-4 flex items-center justify-center pt-6">
                      <PaymentIcon method={record.payment_method} />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}
