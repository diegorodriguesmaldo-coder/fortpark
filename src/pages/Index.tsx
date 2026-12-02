import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Printer, MoreVertical, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useParking } from "@/hooks/use-parking";
import { useVoicePlate } from "@/hooks/use-voice-plate";
import { useTheme } from "@/hooks/use-theme";
import { useAuth } from "@/hooks/use-auth";
import { useUserRole } from "@/hooks/use-user-role";
import { useSettings } from "@/hooks/use-settings";
import { useCashSession } from "@/hooks/use-cash-session";
import DashboardPanel from "@/components/DashboardPanel";
import MainMenu from "@/components/MainMenu";
import PatioPage from "@/components/PatioPage";
import QrScannerPage from "@/components/QrScannerPage";
import VehicleEntryDialog from "@/components/VehicleEntryDialog";
import VehicleEntryPage from "@/components/VehicleEntryPage";
import VehicleExitPage from "@/components/VehicleExitPage";
import CaixaPage from "@/components/CaixaPage";
import AdminPage from "@/components/AdminPage";
import MonthlyCustomersPage from "@/components/MonthlyCustomersPage";
import CashSessionDialog from "@/components/CashSessionDialog";
import { toast } from "sonner";
import type { ParkingSpot } from "@/types/parking";

type View = "home" | "patio" | "caixa" | "entrada" | "saida" | "qr-scan" | "admin" | "mensalistas";

const Index = () => {
  const navigate = useNavigate();
  const { spots, stats, history, registerEntry, registerExit } = useParking();
  const { signOut } = useAuth();
  const { canAccessAdmin, isAdmin, isGerente, role } = useUserRole();
  const { theme, toggleTheme } = useTheme();
  const { settings } = useSettings();
  const { session: cashSession, isOpen: cashOpen, openSession, closeSession } = useCashSession();

  const [selectedSpot, setSelectedSpot] = useState<ParkingSpot | null>(null);
  const { plate: voicePlate, isListening, startListening, stopListening, recognizePlateFromImage, browserSupportsSpeechRecognition } = useVoicePlate();
  const [exitSpot, setExitSpot] = useState<ParkingSpot | null>(null);
  const [view, setView] = useState<View>("home");
  const [entryMode, setEntryMode] = useState<"entry" | "exit" | null>(null);
  const [cashDialog, setCashDialog] = useState<{ open: boolean; mode: "open" | "close" }>({ open: false, mode: "open" });

  const seqEnabled = settings?.sequential_numbering_enabled ?? false;
  const seqStart = settings?.sequential_numbering_start ?? 1;
  const [controlNumber] = useState(() =>
    seqEnabled ? seqStart + history.length : Math.floor(10000 + Math.random() * 90000)
  );

  // Permissions derived
  const isOperador = role === "operador";
  const empCanViewCaixa = settings?.emp_view_caixa ?? false;
  const canAccessCaixa = !isOperador || empCanViewCaixa;
  const adminGerente = isAdmin || isGerente;
  const canToggleCashSession = settings?.cash_register_admin_only ? adminGerente : true;
  const cashRegisterEnabled = settings?.cash_register_enabled ?? true;

  const handleEntrada = () => setView("entrada");
  const handleSaida = () => setView("qr-scan");

  const handleQrScan = useCallback((code: string) => {
    const found = spots.find(
      (s) => s.status === "occupied" && s.vehicle?.plate === code.toUpperCase()
    );
    if (found) {
      setExitSpot(found);
      setView("saida");
    } else {
      const spotId = parseInt(code);
      const spotById = spots.find((s) => s.status === "occupied" && s.id === spotId);
      if (spotById) {
        setExitSpot(spotById);
        setView("saida");
      }
    }
  }, [spots]);

  const handleToggleCashSession = () => {
    if (!canToggleCashSession) {
      toast.error("Apenas administradores podem abrir/fechar o caixa");
      return;
    }
    setCashDialog({ open: true, mode: cashOpen ? "close" : "open" });
  };

  const handleConfirmCashSession = (amount: number, notes?: string) => {
    if (cashDialog.mode === "open") {
      openSession(amount);
    } else if (cashSession) {
      closeSession({ id: cashSession.id, finalAmount: amount, notes });
    }
    setCashDialog({ ...cashDialog, open: false });
  };

  if (view === "qr-scan") {
    return <QrScannerPage onBack={() => setView("home")} onScan={handleQrScan} />;
  }

  if (view === "entrada") {
    return (
      <VehicleEntryPage
        controlNumber={controlNumber}
        onBack={() => setView("home")}
        onSubmit={async (data) => {
          const availableSpot = spots.find((s) => s.status === "available");
          if (availableSpot) {
            const success = await registerEntry(availableSpot.id, data.plate, data.model || data.category, data.phone, data.category, data.color);
            if (success) {
              if (settings?.stay_on_entry_screen) {
                // stay
              } else {
                setView("home");
              }
            }
          } else {
            toast.error("Não há vagas disponíveis no pátio!");
          }
        }}
      />
    );
  }

  if (view === "saida" && exitSpot) {
    return (
      <VehicleExitPage
        spot={exitSpot}
        controlNumber={controlNumber}
        onBack={() => { setView("patio"); setExitSpot(null); }}
        onConfirmExit={(id, amount, paymentMethod) => {
          registerExit(id, amount, paymentMethod);
          setExitSpot(null);
          setView("home");
          setEntryMode(null);
        }}
      />
    );
  }

  if (view === "caixa") {
    return (
      <CaixaPage
        onBack={() => setView("home")}
        onMonthlyClick={() => setView("mensalistas")}
        occupiedSpots={stats?.occupied || 0}
        history={history}
      />
    );
  }

  if (view === "mensalistas") {
    return <MonthlyCustomersPage onBack={() => setView("caixa")} />;
  }

  if (view === "admin") {
    return <AdminPage onBack={() => setView("home")} />;
  }

  if (view === "patio") {
    return (
      <PatioPage
        spots={spots}
        onBack={() => { setView("home"); setEntryMode(null); }}
        onExit={(id) => {
          const spot = spots.find(s => s.id === id);
          if (spot) {
            setExitSpot(spot);
            setView("saida");
          }
          setEntryMode(null);
        }}
        onExitPage={(spot) => {
          setExitSpot(spot);
          setView("saida");
        }}
      />
    );
  }

  const showExits = !(isOperador && settings?.emp_hide_exit_count);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-destructive text-destructive-foreground sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {settings?.logo_url && (
              <img src={settings.logo_url} alt="Logo" className="h-8 w-8 object-contain bg-white rounded-sm p-0.5" />
            )}
            <h1 className="text-xl font-bold tracking-tight">{settings?.parking_name || "ParkControl"}</h1>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="text-destructive-foreground/80 hover:text-destructive-foreground hover:bg-destructive/80" onClick={toggleTheme}>
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </Button>
            <Button variant="ghost" size="icon" className="text-destructive-foreground/80 hover:text-destructive-foreground hover:bg-destructive/80">
              <Printer className="h-5 w-5" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-destructive-foreground/80 hover:text-destructive-foreground hover:bg-destructive/80">
                  <MoreVertical className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {canAccessAdmin && (
                  <DropdownMenuItem onClick={() => setView("admin")}>
                    Administração
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem onClick={async () => { await signOut(); navigate("/login"); }}>
                  Sair
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-4 space-y-6">
        <DashboardPanel
          parkingName={settings?.parking_name || "ParkControl"}
          logoUrl={settings?.logo_url}
          occupied={stats?.occupied || 0}
          exits={showExits ? history.length : 0}
          cars={spots.filter((s) => s.status === "occupied" && s.vehicle?.category && !["moto"].includes(s.vehicle?.category) && !["grande", "caminhonete"].includes(s.vehicle?.category)).length}
          vans={spots.filter((s) => s.status === "occupied" && s.vehicle?.category && ["grande", "caminhonete"].includes(s.vehicle?.category)).length}
          motos={spots.filter((s) => s.status === "occupied" && s.vehicle?.category === "moto").length}
          canViewFinancials={canAccessAdmin}
        />

        {view === "home" && (
          <MainMenu
            onEntrada={handleEntrada}
            onSaida={handleSaida}
            onPatio={() => { setEntryMode(null); setView("patio"); }}
            onCaixa={() => setView("caixa")}
            onToggleCashSession={handleToggleCashSession}
            caixaCount={history.length}
            canAccessCaixa={canAccessCaixa}
            cashRegisterEnabled={cashRegisterEnabled}
            cashSessionOpen={cashOpen}
            canToggleCashSession={canToggleCashSession}
          />
        )}
      </main>

      <VehicleEntryDialog
        spot={selectedSpot}
        onClose={() => setSelectedSpot(null)}
        onEntry={async (id, plate, model) => {
          const success = await registerEntry(id, plate, model);
          if (success) {
            setSelectedSpot(null);
            setView("home");
            setEntryMode(null);
          }
        }}
        onExit={(id) => {
          const spot = spots.find(s => s.id === id);
          if (spot) {
            setExitSpot(spot);
            setView("saida");
          }
          setSelectedSpot(null);
          setEntryMode(null);
        }}
      />

      <CashSessionDialog
        open={cashDialog.open}
        onOpenChange={(o) => setCashDialog({ ...cashDialog, open: o })}
        mode={cashDialog.mode}
        onConfirm={handleConfirmCashSession}
        expectedTotal={cashSession?.initial_amount}
      />
    </div>
  );
};

export default Index;



