import { useState } from "react";
import { Eye, EyeOff, RefreshCw, Car, Bike, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface Props {
  parkingName: string;
  logoUrl?: string | null;
  occupied: number;
  exits: number;
  cars: number;
  vans: number;
  motos: number;
  canViewFinancials?: boolean;
}

export default function DashboardPanel({
  parkingName,
  logoUrl,
  occupied,
  exits,
  cars,
  vans,
  motos,
  canViewFinancials = true
}: Props) {

  const [visible, setVisible] = useState(true);

  const financial = {
    caixaInicial: 100.0,
    dinheiro: 0.0,
    cartaoPix: 0.0,
    aReceber: 0.0,
    despesas: 0.0,
    total: 0.0
  };

  const fmt = (v: number) => visible ? `R$ ${v.toFixed(2)}` : "R$ ••••";

  return (
    <div className="space-y-3">
      {/* Eye toggle + parking name */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="text-muted-foreground hover:text-foreground h-6 w-6"
          onClick={() => setVisible(!visible)}>
          
          {visible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
        </Button>
        <span className="text-xs text-muted-foreground">{parkingName}</span>
      </div>

      {/* Main content row - always side by side */}
      <div className="flex flex-row gap-3">
        {/* Financial box or logo */}
        {!canViewFinancials || !visible ?
        <div className="rounded-lg bg-card border border-border p-2.5 w-44 shrink-0 flex items-center justify-center overflow-hidden">
            {logoUrl ? (
              <img src={logoUrl} alt="Logo" className="w-full h-full object-contain" />
            ) : (
              <span className="text-lg font-bold text-primary">{parkingName}</span>
            )}
          </div> :


        <div className="rounded-lg bg-card border border-border p-2.5 text-[11px] space-y-1 w-44 shrink-0">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Caixa Inicial</span>
            <span className="font-medium">{fmt(financial.caixaInicial)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Dinheiro</span>
            <span className="font-medium">{fmt(financial.dinheiro)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Cartão | Pix</span>
            <span className="font-medium">{fmt(financial.cartaoPix)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">A Receber</span>
            <span className="font-medium">{fmt(financial.aReceber)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Despesas</span>
            <span className="font-medium">{fmt(financial.despesas)}</span>
          </div>
          <Separator className="my-1" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <RefreshCw className="h-3 w-3 text-primary cursor-pointer hover:text-primary/80" />
              <span className="font-semibold text-xs">Total</span>
            </div>
            <span className="font-bold text-xs">{fmt(financial.total)}</span>
          </div>
        </div>
        }

        {/* Right side - counts */}
        <div className="flex-col flex-1 gap-3 flex items-center justify-center">
          <div className="flex items-start gap-5">
            <div className="text-center">
              <p className="font-bold text-4xl">{visible ? occupied : "••"}</p>
              <p className="text-[10px] text-muted-foreground">Estacionados</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-4xl">{visible ? exits : "••"}</p>
              <p className="text-[10px] text-muted-foreground">Saída(s)</p>
            </div>
          </div>

          <Separator />
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1">
              <Car className="text-primary w-[25px] h-[25px]" />
              <span className="font-medium">{visible ? cars : "••"}</span>
            </div>
            <div className="flex items-center gap-1">
              <Truck className="h-4.5 w-4.5 text-primary" />
              <span className="font-medium">{visible ? vans : "••"}</span>
            </div>
            <div className="flex items-center gap-1">
              <Bike className="text-primary w-[23px] h-[23px]" />
              <span className="font-medium">{visible ? motos : "••"}</span>
            </div>
          </div>
        </div>
      </div>
    </div>);

}