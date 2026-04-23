import { useState } from "react";
import { ArrowLeft, BarChart3, Clock, Search, DollarSign, Settings, Wrench, ShoppingBag, Handshake, CalendarCheck, Receipt, Users, Tag, Printer, Megaphone, ShieldCheck, Phone, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import ReportsPage from "@/components/ReportsPage";
import HistoryPage from "@/components/HistoryPage";
import PlateHistoryPage from "@/components/PlateHistoryPage";
import PricingPage from "@/components/PricingPage";
import MonthlyCustomersPage from "@/components/MonthlyCustomersPage";
import EmployeesPage from "@/components/EmployeesPage";
import PartnershipsPage from "@/components/PartnershipsPage";
import PromotionsPage from "@/components/PromotionsPage";
import SettingsPage from "@/components/SettingsPage";

const adminMenuItems = [
  { label: "RELATÓRIOS", icon: BarChart3, key: "relatorios" },
  { label: "HISTÓRICO", icon: Clock, key: "historico" },
  { label: "HISTÓRICO POR PLACA", icon: Search, key: "historico-placa" },
  { label: "FORMA DE COBRANÇA E PREÇOS", icon: DollarSign, key: "precos" },
  { label: "OUTRAS CONFIGURAÇÕES", icon: Settings, key: "config" },
  { label: "SERVIÇOS E PREÇOS", icon: Wrench, key: "servicos" },
  { label: "PRODUTOS E PREÇOS", icon: ShoppingBag, key: "produtos" },
  { label: "CONVÊNIOS", icon: Handshake, key: "convenios" },
  { label: "MENSALISTAS", icon: CalendarCheck, key: "mensalistas" },
  { label: "DESPESAS", icon: Receipt, key: "despesas" },
  { label: "FUNCIONÁRIOS", icon: Users, key: "funcionarios" },
  { label: "PROMOÇÃO", icon: Tag, key: "promocao" },
  { label: "IMPRESSORA", icon: Printer, key: "impressora" },
  { label: "ANÚNCIOS", icon: Megaphone, key: "anuncios" },
  { label: "ASSINAR LICENÇA", icon: ShieldCheck, key: "licenca" },
  { label: "CONTATO", icon: Phone, key: "contato" },
  { label: "POLÍTICA DE PRIVACIDADE", icon: FileText, key: "politica" },
];

interface AdminPageProps {
  onBack: () => void;
}

type AdminView = "menu" | "relatorios" | "historico" | "historico-placa" | "precos" | "mensalistas" | "funcionarios" | "convenios" | "promocao" | "config";

const viewMap: Record<string, AdminView> = {
  relatorios: "relatorios",
  historico: "historico",
  "historico-placa": "historico-placa",
  precos: "precos",
  mensalistas: "mensalistas",
  funcionarios: "funcionarios",
  convenios: "convenios",
  promocao: "promocao",
  config: "config",
};

export default function AdminPage({ onBack }: AdminPageProps) {
  const [adminView, setAdminView] = useState<AdminView>("menu");
  const goMenu = () => setAdminView("menu");

  if (adminView === "relatorios") return <ReportsPage onBack={goMenu} />;
  if (adminView === "historico") return <HistoryPage onBack={goMenu} />;
  if (adminView === "historico-placa") return <PlateHistoryPage onBack={goMenu} />;
  if (adminView === "precos") return <PricingPage onBack={goMenu} />;
  if (adminView === "mensalistas") return <MonthlyCustomersPage onBack={goMenu} />;
  if (adminView === "funcionarios") return <EmployeesPage onBack={goMenu} />;
  if (adminView === "convenios") return <PartnershipsPage onBack={goMenu} />;
  if (adminView === "promocao") return <PromotionsPage onBack={goMenu} />;
  if (adminView === "config") return <SettingsPage onBack={goMenu} />;

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      <header className="bg-destructive text-destructive-foreground sticky top-0 z-10 shrink-0">
        <div className="container mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={onBack} className="text-destructive-foreground/80 hover:text-destructive-foreground">
            <ArrowLeft className="h-6 w-6" />
          </button>
          <h1 className="text-xl font-bold tracking-tight">Administração</h1>
        </div>
      </header>

      <ScrollArea className="flex-1">
        <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
          {adminMenuItems.map((item) => (
            <Button
              key={item.label}
              variant="secondary"
              className="w-full h-14 text-base font-bold tracking-wide shrink-0 bg-white text-black hover:bg-white/90 border border-border justify-start gap-3 px-4"
              onClick={() => {
                const target = viewMap[item.key];
                if (target) setAdminView(target);
              }}
            >
              <item.icon className={`shrink-0 ${item.key === 'impressora' ? 'h-5 w-5' : 'h-4 w-4'}`} />
              {item.label}
            </Button>
          ))}
        </div>
      </ScrollArea>

      <div className="container mx-auto px-4 py-4 shrink-0 border-t border-border bg-background">
        <Button
          variant="destructive"
          className="w-full h-14 text-base font-bold tracking-wide"
          onClick={onBack}
        >
          SAIR DO MODO ADMIN
        </Button>
      </div>
    </div>
  );
}
