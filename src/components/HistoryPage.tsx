import { useState } from "react";
import { ArrowLeft, RefreshCw, XCircle, Pencil, Trash2, Star, CreditCard, Car, LogIn, LogOut, CalendarCheck, Banknote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

interface HistoryEntry {
  id: string;
  plate: string;
  model: string;
  type: "entry" | "exit" | "monthly";
  entryTime: string;
  exitTime?: string;
  paymentMethod?: "cash" | "credit" | "debit" | "pix";
  amount?: number;
  customerName?: string;
  spotLabel?: string;
}

interface CaixaRecord {
  openDate: string;
  openBy: string;
  closeDate?: string;
  closeBy?: string;
  isOpen: boolean;
  entries: HistoryEntry[];
}

const mockCaixas: CaixaRecord[] = [
  {
    openDate: "10-03-2026 - 06:36:55",
    openBy: "Fort Park",
    isOpen: true,
    entries: [
      { id: "1", plate: "ABC-1234", model: "Gol", type: "entry", entryTime: "07:15", spotLabel: "A1" },
      { id: "2", plate: "DEF-5678", model: "Civic", type: "exit", entryTime: "06:30", exitTime: "08:30", paymentMethod: "pix", amount: 12.0, spotLabel: "A3" },
      { id: "3", plate: "GHI-9012", model: "Onix", type: "entry", entryTime: "09:00", spotLabel: "B2" },
      { id: "4", plate: "JKL-3456", model: "HB20", type: "monthly", entryTime: "09:45", paymentMethod: "pix", amount: 150.0, customerName: "João Silva", spotLabel: "C1" },
      { id: "5", plate: "MNO-7890", model: "Corolla", type: "exit", entryTime: "08:00", exitTime: "10:20", paymentMethod: "cash", amount: 12.0, spotLabel: "B4" },
      { id: "6", plate: "PQR-1122", model: "Fit", type: "exit", entryTime: "07:45", exitTime: "11:00", paymentMethod: "credit", amount: 12.0, spotLabel: "D2" },
    ],
  },
  {
    openDate: "09-03-2026 - 06:58:07",
    openBy: "Fort Park",
    closeDate: "10-03-2026 - 06:36:51",
    closeBy: "Fort Park",
    isOpen: false,
    entries: [
      { id: "7", plate: "STU-3344", model: "Polo", type: "entry", entryTime: "07:00", spotLabel: "A2" },
      { id: "8", plate: "VWX-5566", model: "Kicks", type: "exit", entryTime: "08:00", exitTime: "12:00", paymentMethod: "debit", amount: 12.0, spotLabel: "C3" },
    ],
  },
  {
    openDate: "06-03-2026 - 07:11:12",
    openBy: "Fort Park",
    closeDate: "09-03-2026 - 06:58:04",
    closeBy: "Fort Park",
    isOpen: false,
    entries: [],
  },
];

const formatCurrency = (value: number) =>
  `R$ ${value.toFixed(2).replace(".", ",")}`;

// Ícone PIX brasileiro oficial
const PixIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 512 512" className={className} fill="currentColor">
    <path d="M382.56 349.37c-16.89 0-32.78-6.58-44.74-18.53l-69.05-69.05c-4.45-4.26-12.22-4.31-16.76 0l-69.34 69.34c-11.96 11.95-27.85 18.53-44.74 18.53h-11.27l87.47 87.47c24.7 24.7 64.74 24.7 89.44 0l87.78-87.78h-8.79zM137.93 162.34c16.89 0 32.78 6.58 44.74 18.53l69.34 69.34c4.62 4.62 12.06 4.62 16.76 0l69.05-69.05c11.96-11.96 27.85-18.53 44.74-18.53h8.79l-87.78-87.78c-24.7-24.7-64.74-24.7-89.44 0l-87.47 87.47h11.27z" />
    <path d="M448.26 214.11l-42.39-42.39c-1.26.53-2.57.92-3.91 1.18-2.36.46-4.81.68-7.4.68-12.62 0-24.49-4.91-33.42-13.84l-69.05-69.05c-8.92-8.73-23.74-8.73-32.85 0l-69.34 69.34c-8.93 8.93-20.8 13.84-33.42 13.84-2.59 0-5.04-.22-7.4-.68-1.34-.26-2.65-.65-3.91-1.18l-42.68 42.68c-24.7 24.7-24.7 64.74 0 89.44l42.68 42.68c1.26-.53 2.57-.92 3.91-1.18 2.36-.46 4.81-.68 7.4-.68 12.62 0 24.49 4.91 33.42 13.84l69.34 69.34c4.38 4.38 10.19 6.79 16.43 6.79s12.05-2.41 16.43-6.79l69.05-69.05c8.93-8.93 20.8-13.84 33.42-13.84 2.59 0 5.04.22 7.4.68 1.34.26 2.65.65 3.91 1.18l42.39-42.39c24.7-24.7 24.7-64.75-.01-89.44z" opacity="0.3" />
  </svg>
);

const getTypeIcon = (type: string) => {
  switch (type) {
    case "entry": return LogIn;
    case "exit": return LogOut;
    case "monthly": return CalendarCheck;
    default: return Car;
  }
};

const getTypeLabel = (type: string) => {
  switch (type) {
    case "entry": return "Entrada";
    case "exit": return "Saída";
    case "monthly": return "Mensalista";
    default: return type;
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case "entry": return "text-green-600";
    case "exit": return "text-blue-600";
    case "monthly": return "text-amber-600";
    default: return "text-muted-foreground";
  }
};

const getPaymentLabel = (method?: string) => {
  switch (method) {
    case "cash": return "Dinheiro";
    case "credit": return "Crédito";
    case "debit": return "Débito";
    case "pix": return "PIX";
    default: return "";
  }
};

const PaymentIcon = ({ method }: { method?: string }) => {
  switch (method) {
    case "pix": return <PixIcon className="h-4 w-4 text-[#32BCAD]" />;
    case "credit": return <CreditCard className="h-4 w-4 text-blue-500" />;
    case "debit": return <CreditCard className="h-4 w-4 text-orange-500" />;
    case "cash": return <Banknote className="h-4 w-4 text-green-600" />;
    default: return null;
  }
};

interface HistoryPageProps {
  onBack: () => void;
}

export default function HistoryPage({ onBack }: HistoryPageProps) {
  const [selectedCaixa, setSelectedCaixa] = useState<number | null>(null);
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [editingEntry, setEditingEntry] = useState<HistoryEntry | null>(null);
  const [editPayment, setEditPayment] = useState<string>("cash");
  const [ratingEntry, setRatingEntry] = useState<HistoryEntry | null>(null);
  const [deleteEntry, setDeleteEntry] = useState<HistoryEntry | null>(null);

  const selectedCaixaData = selectedCaixa !== null ? mockCaixas[selectedCaixa] : null;

  const handleCaixaSelect = (index: number) => {
    setSelectedCaixa(index);
    setEntries([...mockCaixas[index].entries]);
  };

  const handleClearCaixa = () => {
    setSelectedCaixa(null);
    setEntries([]);
  };

  const handleEditPayment = () => {
    if (!editingEntry) return;
    setEntries((prev) =>
      prev.map((e) =>
        e.id === editingEntry.id
          ? { ...e, paymentMethod: editPayment as HistoryEntry["paymentMethod"] }
          : e
      )
    );
    toast.success("Forma de pagamento atualizada!");
    setEditingEntry(null);
  };

  const handleSendRating = () => {
    if (!ratingEntry) return;
    const phone = "5511999999999";
    const message = encodeURIComponent(
      `Olá! Gostaríamos de saber sua opinião sobre nosso serviço de estacionamento.\n\nAvalie de 1 a 5:\n1 ⭐ - Insatisfeito\n2 ⭐⭐ - Pouco satisfeito\n3 ⭐⭐⭐ - Neutro\n4 ⭐⭐⭐⭐ - Satisfeito\n5 ⭐⭐⭐⭐⭐ - Totalmente satisfeito\n\nResponda com o número da sua avaliação. Obrigado!`
    );
    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
    toast.success("Avaliação enviada via WhatsApp!");
    setRatingEntry(null);
  };

  const handleDelete = () => {
    if (!deleteEntry) return;
    setEntries((prev) => prev.filter((e) => e.id !== deleteEntry.id));
    toast.success("Registro excluído!");
    setDeleteEntry(null);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-destructive text-destructive-foreground">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={onBack} className="text-destructive-foreground hover:bg-destructive/80">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-xl font-bold">Histórico</h1>
          </div>
          <Button variant="ghost" size="icon" className="text-destructive-foreground hover:bg-destructive/80">
            <RefreshCw className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {/* Selected caixa display */}
      {selectedCaixaData && (
        <div className="border-b border-border px-4 py-3 flex items-center justify-between">
          <span className="text-sm font-bold text-foreground">
            Caixa: {selectedCaixaData.openDate}
          </span>
          <button onClick={handleClearCaixa} className="text-muted-foreground hover:text-foreground">
            <XCircle className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* Entries list - layout similar to PatioPage */}
      {selectedCaixaData && (
        <div className="flex-1 overflow-y-auto">
          {entries.length === 0 ? (
            <div className="flex items-center justify-center py-16 text-muted-foreground text-sm">
              Nenhum registro neste caixa
            </div>
          ) : (
            entries.map((entry) => (
                <div key={entry.id} className="border-b border-border">
                  <div className="flex items-start px-4 py-3">
                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-xl font-bold text-foreground">{entry.id} - {entry.plate}</p>
                      <p className="text-base font-bold text-foreground">{entry.model}</p>
                      {entry.customerName && (
                        <p className="text-sm text-muted-foreground">
                          {entry.type === "monthly" ? "Mensalista" : "Cliente"}: {entry.customerName}
                        </p>
                      )}
                      <p className="text-sm text-muted-foreground">
                        Entrada: {entry.entryTime}
                      </p>
                      {entry.exitTime && (
                        <p className="text-sm text-muted-foreground">
                          Saída: {entry.exitTime}
                        </p>
                      )}
                      {entry.amount !== undefined && (
                        <div className="flex items-baseline gap-4 mt-1">
                          <span className="text-sm text-muted-foreground">Permanência:</span>
                          <span className="text-base font-bold text-destructive">
                            {formatCurrency(entry.amount)}
                          </span>
                        </div>
                      )}
                      {entry.amount !== undefined && entry.paymentMethod && (
                        <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-0.5">
                          <PaymentIcon method={entry.paymentMethod} />
                          {getPaymentLabel(entry.paymentMethod)}
                        </p>
                      )}
                      <p className="text-sm text-muted-foreground mt-0.5">
                        Ent: Fort Park
                        {entry.exitTime && <span className="ml-4">Saí: Fort Park</span>}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col items-end gap-1 shrink-0 ml-2">
                      <div className="flex items-center gap-1">
                        <PaymentIcon method={entry.paymentMethod} />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 text-muted-foreground"
                          onClick={() => {
                            setEditingEntry(entry);
                            setEditPayment(entry.paymentMethod || "cash");
                          }}
                        >
                          <Pencil className="h-5 w-5" />
                        </Button>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 text-amber-500"
                          onClick={() => setRatingEntry(entry)}
                        >
                          <Star className="h-5 w-5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 text-destructive"
                          onClick={() => setDeleteEntry(entry)}
                        >
                          <Trash2 className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
          )}
        </div>
      )}

      {/* Caixa selection */}
      {!selectedCaixaData && (
        <>
          <div className="bg-muted/50 py-3 px-4">
            <h3 className="text-lg font-bold text-center">
              Escolha o histórico para acessar o histórico
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto">
            {mockCaixas.map((caixa, index) => (
              <div
                key={index}
                className="border-b border-border cursor-pointer px-4 py-3 hover:bg-muted/30 transition-colors"
                onClick={() => handleCaixaSelect(index)}
              >
                <p className="text-destructive font-medium">
                  Aberto: {caixa.openDate}
                </p>
                <p className="text-sm text-muted-foreground">Por: {caixa.openBy}</p>
                {caixa.isOpen ? (
                  <p className="text-destructive font-bold mt-1">Caixa aberto</p>
                ) : (
                  caixa.closeDate && (
                    <div className="mt-2">
                      <p className="text-destructive font-medium">Fechado: {caixa.closeDate}</p>
                      <p className="text-sm text-muted-foreground">Por: {caixa.closeBy}</p>
                    </div>
                  )
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {/* Edit Payment Dialog */}
      <Dialog open={!!editingEntry} onOpenChange={(open) => !open && setEditingEntry(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" />
              Editar Forma de Pagamento
            </DialogTitle>
          </DialogHeader>
          {editingEntry && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Placa: <span className="font-mono font-bold">{editingEntry.plate}</span>
              </p>
              <RadioGroup value={editPayment} onValueChange={setEditPayment} className="space-y-2">
                {[
                  { value: "cash", label: "Dinheiro" },
                  { value: "credit", label: "Crédito" },
                  { value: "debit", label: "Débito" },
                  { value: "pix", label: "PIX" },
                ].map((opt) => (
                  <div key={opt.value} className="flex items-center gap-2">
                    <RadioGroupItem value={opt.value} id={`pay-${opt.value}`} className="border-destructive text-destructive" />
                    <Label htmlFor={`pay-${opt.value}`} className="text-base">{opt.label}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          )}
          <DialogFooter className="flex flex-row justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setEditingEntry(null)}>CANCELAR</Button>
            <Button variant="destructive" onClick={handleEditPayment}>SALVAR</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Rating Dialog */}
      <Dialog open={!!ratingEntry} onOpenChange={(open) => !open && setRatingEntry(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Star className="h-5 w-5 text-amber-500" />
              Solicitar Avaliação
            </DialogTitle>
          </DialogHeader>
          {ratingEntry && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Enviar pedido de avaliação via WhatsApp para o cliente do veículo{" "}
                <span className="font-mono font-bold">{ratingEntry.plate}</span>?
              </p>
              <div className="bg-muted rounded-lg p-3 text-sm space-y-1">
                <p className="font-medium">Escala de avaliação:</p>
                <p>1 ⭐ - Insatisfeito</p>
                <p>2 ⭐⭐ - Pouco satisfeito</p>
                <p>3 ⭐⭐⭐ - Neutro</p>
                <p>4 ⭐⭐⭐⭐ - Satisfeito</p>
                <p>5 ⭐⭐⭐⭐⭐ - Totalmente satisfeito</p>
              </div>
            </div>
          )}
          <DialogFooter className="flex flex-row justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setRatingEntry(null)}>CANCELAR</Button>
            <Button variant="destructive" onClick={handleSendRating}>ENVIAR VIA WHATSAPP</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deleteEntry} onOpenChange={(open) => !open && setDeleteEntry(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <Trash2 className="h-5 w-5" />
              Excluir Registro
            </DialogTitle>
          </DialogHeader>
          {deleteEntry && (
            <p className="text-sm text-muted-foreground">
              Tem certeza que deseja excluir o registro do veículo{" "}
              <span className="font-mono font-bold">{deleteEntry.plate}</span> do histórico?
            </p>
          )}
          <DialogFooter className="flex flex-row justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setDeleteEntry(null)}>CANCELAR</Button>
            <Button variant="destructive" onClick={handleDelete}>EXCLUIR</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
