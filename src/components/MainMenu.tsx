import { LogIn, QrCode, ParkingSquare, Receipt } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  onEntrada: () => void;
  onSaida: () => void;
  onPatio: () => void;
  onCaixa: () => void;
  onToggleCashSession?: () => void;
  caixaCount?: number;
  canAccessCaixa?: boolean;
  cashRegisterEnabled?: boolean;
  cashSessionOpen?: boolean;
  canToggleCashSession?: boolean;
  printerConfigured?: boolean;
}

const buttons = [
  { key: "entrada", label: "ENTRADA", icon: LogIn, bg: "bg-emerald-600 hover:bg-emerald-700" },
  { key: "saida", label: "SAÍDA", icon: QrCode, bg: "bg-red-600 hover:bg-red-700" },
  { key: "patio", label: "PÁTIO", icon: ParkingSquare, bg: "bg-blue-600 hover:bg-blue-700" },
  { key: "caixa", label: "CAIXA", icon: Receipt, bg: "bg-amber-500 hover:bg-amber-600" },
] as const;

export default function MainMenu({
  onEntrada,
  onSaida,
  onPatio,
  onCaixa,
  onToggleCashSession,
  caixaCount,
  canAccessCaixa = true,
  cashRegisterEnabled = true,
  cashSessionOpen = false,
  canToggleCashSession = true,
  printerConfigured = false,
}: Props) {
  const handlers: Record<string, () => void> = {
    entrada: onEntrada,
    saida: onSaida,
    patio: onPatio,
    caixa: onCaixa,
  };

  const visibleButtons = canAccessCaixa
    ? buttons
    : buttons.filter((b) => b.key !== "caixa");

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        {visibleButtons.map((btn, i) => (
          <motion.button
            key={btn.key}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
            onClick={handlers[btn.key]}
            className={`relative flex flex-col items-center justify-center rounded-xl ${btn.bg} text-white p-5 gap-2 transition-colors shadow-lg`}
          >
            {btn.key === "caixa" && caixaCount !== undefined && caixaCount > 0 && (
              <span className="absolute top-2 right-2 bg-destructive text-destructive-foreground text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                {caixaCount}
              </span>
            )}
            <btn.icon className="h-8 w-8" />
            <span className="text-sm font-bold tracking-wide">{btn.label}</span>
          </motion.button>
        ))}
      </div>

      {cashRegisterEnabled && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          disabled={!canToggleCashSession}
          onClick={onToggleCashSession}
          className="w-full rounded-lg bg-muted border border-border py-3 text-base font-bold text-foreground hover:bg-muted/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {cashSessionOpen ? "FECHAR CAIXA" : "ABRIR CAIXA"}
        </motion.button>
      )}

      {!printerConfigured && (
        <p className="text-center text-destructive text-sm">
          Impressora Bluetooth não configurada
        </p>
      )}
    </div>
  );
}
