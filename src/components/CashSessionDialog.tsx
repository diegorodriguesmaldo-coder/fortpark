import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  mode: "open" | "close";
  onConfirm: (amount: number, notes?: string) => void;
  expectedTotal?: number;
}

export default function CashSessionDialog({ open, onOpenChange, mode, onConfirm, expectedTotal }: Props) {
  const [amount, setAmount] = useState("0.00");
  const [notes, setNotes] = useState("");

  const handleConfirm = () => {
    const v = parseFloat(amount);
    if (isNaN(v) || v < 0) return;
    onConfirm(v, notes || undefined);
    setAmount("0.00");
    setNotes("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{mode === "open" ? "Abrir caixa" : "Fechar caixa"}</DialogTitle>
          <DialogDescription>
            {mode === "open"
              ? "Informe o valor inicial em dinheiro disponível no caixa."
              : `Informe o valor final conferido no caixa.${
                  expectedTotal !== undefined ? ` Total esperado: R$ ${expectedTotal.toFixed(2).replace(".", ",")}` : ""
                }`}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label>Valor (R$)</Label>
            <Input type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </div>
          {mode === "close" && (
            <div className="space-y-2">
              <Label>Observações</Label>
              <Input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Opcional" />
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
          <Button onClick={handleConfirm}>{mode === "open" ? "ABRIR CAIXA" : "FECHAR CAIXA"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
