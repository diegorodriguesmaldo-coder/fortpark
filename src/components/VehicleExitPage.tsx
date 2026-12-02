import { useState, useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { ParkingSpot } from "@/types/parking";
import { supabase } from "@/integrations/supabase/client";
import { PrintableTicket, printTicket as triggerPrint } from "./PrintableTicket";
import { useSettings } from "@/hooks/use-settings";
import { toast } from "sonner";
import PixPaymentDialog from "./PixPaymentDialog";
import { useSettings } from "@/hooks/use-settings";


interface Props {
  spot: ParkingSpot;
  controlNumber: number;
  onBack: () => void;
  onConfirmExit: (spotId: number, amount: number, paymentMethod: string) => void;
}


type PaymentMethod = "especie" | "debito" | "credito" | "pix";

interface PricingRule {
  category: string;
  charge_type: string;
  first_hour_price: number;
  additional_hour_price: number;
  daily_max_price: number | null;
}

export default function VehicleExitPage({ spot, controlNumber, onBack, onConfirmExit }: Props) {
  const { settings } = useSettings();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("especie");
  const [valorRecebido, setValorRecebido] = useState("");
  const [cpfCnpj, setCpfCnpj] = useState("");
  const [printReceipt, setPrintReceipt] = useState(!(settings?.disable_exit_print ?? false));
  const [elapsed, setElapsed] = useState("");
  const [total, setTotal] = useState(0);
  const [pricingRule, setPricingRule] = useState<PricingRule | null>(null);

  // Update default print state when settings load
  useEffect(() => {
    if (settings) setPrintReceipt(!settings.disable_exit_print);
  }, [settings?.disable_exit_print]);

  const showCustomerInfo = settings?.show_customer_info ?? true;
  const skipReceivedAmount = settings?.skip_received_amount ?? false;
  const changeChargeOnExit = settings?.change_charge_method_on_exit ?? false;

  const vehicle = spot.vehicle!;

  useEffect(() => {
    const fetchPricingRule = async () => {
      const { data, error } = await supabase
        .from("pricing_rules")
        .select("category, charge_type, first_hour_price, additional_hour_price, daily_max_price")
        .eq("category", vehicle.category || "pequeno")
        .eq("is_active", true)
        .maybeSingle();

      if (error) {
        console.error("Error fetching pricing rule:", error);
        toast.error("Erro ao buscar regras de preço");
        return;
      }
      if (data) setPricingRule(data as PricingRule);
    };
    fetchPricingRule();
  }, [vehicle.category]);

  useEffect(() => {
    const calc = () => {
      const now = new Date();
      const diff = now.getTime() - vehicle.entryTime.getTime();
      const hrs = Math.floor(diff / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      const pad = (n: number) => String(n).padStart(2, "0");
      setElapsed(`${pad(hrs)}:${pad(mins)}:${pad(secs)}`);
      
      if (!pricingRule) {
        setTotal(0);
        return;
      }


      let calculatedTotal = 0;
      if (pricingRule.charge_type === "rotativo") {
        const totalHrs = Math.ceil(diff / 3600000) || 1;
        calculatedTotal = pricingRule.first_hour_price + Math.max(0, totalHrs - 1) * pricingRule.additional_hour_price;
        if (pricingRule.daily_max_price && pricingRule.daily_max_price > 0) {
          calculatedTotal = Math.min(calculatedTotal, pricingRule.daily_max_price);
        }
      } else {
        // diaria ou meia_diaria - use o valor fixo salvo em daily_max_price
        calculatedTotal = pricingRule.daily_max_price || 0;
      }
      setTotal(calculatedTotal);
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [vehicle.entryTime, pricingRule]);

  const troco = valorRecebido ? Math.max(0, parseFloat(valorRecebido.replace(",", ".")) - total) : 0;

  const paymentLabels: Record<PaymentMethod, string> = {
    especie: "Espécie",
    debito: "Débito",
    credito: "Crédito",
    pix: "PIX",
  };

  const sendWhatsAppReceipt = (phoneNumber: string) => {
    const cleanPhone = phoneNumber.replace(/\D/g, "");
    const fullPhone = cleanPhone.startsWith("55") ? cleanPhone : `55${cleanPhone}`;
    const now = new Date();
    const dateStr = now.toLocaleDateString("pt-BR");
    const timeStr = now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    const entryTimeStr = vehicle.entryTime.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    const message = `🅿️ *Comprovante de Saída*\n\n` +
      `📋 Controle: *${controlNumber}*\n` +
      `🚗 Placa: *${vehicle.plate}*\n` +
      (vehicle.model ? `🏎️ Modelo: ${vehicle.model}\n` : "") +
      `🕐 Entrada: ${vehicle.entryTime.toLocaleDateString("pt-BR")} ${entryTimeStr}\n` +
      `🕐 Saída: ${dateStr} ${timeStr}\n` +
      `⏱️ Permanência: ${elapsed}\n` +
      `💰 Total: *R$ ${total.toFixed(2).replace(".", ",")}*\n` +
      `💳 Pagamento: ${paymentLabels[paymentMethod]}\n` +
      (cpfCnpj ? `📄 CPF/CNPJ: ${cpfCnpj}\n` : "") +
      `\nObrigado pela preferência!`;
    const url = `https://wa.me/${fullPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  const handleExit = () => {
    // Se tem WhatsApp e impressão desabilitada, envia comprovante via WhatsApp
    if (vehicle.phone?.trim() && !printReceipt) {
      sendWhatsAppReceipt(vehicle.phone);
    }
    
    if (printReceipt) {
      setTimeout(() => {
        triggerPrint();
        onConfirmExit(spot.id, total, paymentMethod);
      }, 500);
    } else {
      onConfirmExit(spot.id, total, paymentMethod);
    }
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
            <h1 className="text-xl font-bold">Pagamento</h1>
          </div>
        </div>
      </header>

      <div className="flex-1 px-4 py-2 space-y-4">
        {/* Info grid */}
        <div className="grid grid-cols-2 border-b border-border pb-3">
          <div>
            <p className="text-2xl font-bold text-foreground">{controlNumber}</p>
            <p className="text-sm text-muted-foreground">Nº</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">{vehicle.plate}</p>
            <p className="text-sm text-muted-foreground">Placa</p>
          </div>
        </div>

        {showCustomerInfo && (vehicle.phone || (vehicle as any).name) && (
          <div className="grid grid-cols-2 border-b border-border pb-3">
            <div>
              <p className="text-base font-bold text-foreground truncate">{(vehicle as any).name || "—"}</p>
              <p className="text-sm text-muted-foreground">Cliente</p>
            </div>
            <div>
              <p className="text-base font-bold text-foreground truncate">{vehicle.phone || "—"}</p>
              <p className="text-sm text-muted-foreground">Telefone</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 border-b border-border pb-3">
          <div>
            <p className="text-2xl font-bold text-foreground">{elapsed}</p>
            <p className="text-sm text-muted-foreground">Permanência</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">R$ {total.toFixed(2).replace(".", ",")}</p>
            <p className="text-sm text-muted-foreground">Total ({pricingRule?.charge_type === "rotativo" ? "Rotativo" : pricingRule?.charge_type === "diaria" ? "Diária" : pricingRule?.charge_type === "meia_diaria" ? "Meia Diária" : "..."})</p>
          </div>
        </div>

        {!skipReceivedAmount && (
        <div className="grid grid-cols-2 border-b border-border pb-3">
          <div>
            <p className="text-2xl font-bold text-foreground">R$ {troco.toFixed(2).replace(".", ",")}</p>
            <p className="text-sm text-muted-foreground">Troco</p>
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="text-2xl font-bold text-foreground">R$</span>
              <Input
                value={valorRecebido}
                onChange={(e) => setValorRecebido(e.target.value)}
                placeholder=""
                className="text-2xl font-bold border-0 border-b border-border rounded-none px-1 h-auto py-0 shadow-none focus-visible:ring-0"
              />
            </div>
            <p className="text-sm text-muted-foreground">Valor recebido</p>
          </div>
        </div>
        )}

        {/* CPF/CNPJ */}
        <div className="border-b border-border pb-3">
          <Input
            value={cpfCnpj}
            onChange={(e) => setCpfCnpj(e.target.value)}
            placeholder="CPF/CNPJ"
            className="text-lg border-0 border-b border-border rounded-none px-0 shadow-none focus-visible:ring-0"
          />
          <p className="text-sm text-muted-foreground mt-1">CPF/CNPJ</p>
        </div>

        {/* Payment method */}
        <RadioGroup
          value={paymentMethod}
          onValueChange={(v) => setPaymentMethod(v as PaymentMethod)}
          className="flex items-center gap-6 border-b border-border pb-3"
        >
          {[
            { value: "especie", label: "Espécie" },
            { value: "debito", label: "Débito" },
            { value: "credito", label: "Crédito" },
            { value: "pix", label: "PIX" },
          ].map((m) => (
            <div key={m.value} className="flex items-center gap-1.5">
              <RadioGroupItem value={m.value} id={`pay-${m.value}`} />
              <Label htmlFor={`pay-${m.value}`} className="text-sm font-medium">{m.label}</Label>
            </div>
          ))}
        </RadioGroup>

        {/* Print toggle */}
        <div className="flex items-center justify-between border-b border-border pb-3">
          <span className="text-muted-foreground">Imprimir recibo</span>
          <Switch checked={printReceipt} onCheckedChange={setPrintReceipt} />
        </div>

        {/* Exit button */}
        <Button
          onClick={handleExit}
          className="w-full h-12 text-lg font-bold bg-destructive text-destructive-foreground hover:bg-destructive/90"
        >
          SAÍDA
        </Button>
      </div>
      <PrintableTicket
        data={{
          controlNumber,
          plate: vehicle.plate,
          model: vehicle.model,
          entryTime: vehicle.entryTime,
          exitTime: new Date(),
          elapsed,
          total,
          paymentMethod: paymentLabels[paymentMethod],
          type: "exit"
        }}
      />
    </div>
  );
}
