import { ArrowLeft, MoreVertical, RefreshCw, DollarSign, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useTenant } from "@/hooks/use-tenant";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PrintableTicket, printTicket as triggerPrint } from "./PrintableTicket";
import { toast } from "@/hooks/use-toast";
import { useCashSession } from "@/hooks/use-cash-session";
import { useSettings } from "@/hooks/use-settings";
import { useUserRole } from "@/hooks/use-user-role";
import CashSessionDialog from "./CashSessionDialog";


interface Props {
  onBack: () => void;
  onMonthlyClick?: () => void;
  occupiedSpots: number;
  history: { plate: string; model: string; entryTime: Date; exitTime?: Date }[];
}

const formatCurrency = (value: number) =>
  `R$ ${value.toFixed(2).replace(".", ",")}`;

const MONTHS = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

function CaixaMesPage({ onBack }: { onBack: () => void }) {
  const now = new Date();
  const [month, setMonth] = useState(String(now.getMonth()));
  const [year, setYear] = useState(String(now.getFullYear()));
  const [entradas, setEntradas] = useState(0);
  const [despesas, setDespesas] = useState(0);

  const fetchData = async () => {
    const m = parseInt(month, 10);
    const y = parseInt(year, 10);
    const startDate = new Date(y, m, 1).toISOString();
    const endDate = new Date(y, m + 1, 1).toISOString();

    const [{ data: entradasData }, { data: despesasData }] = await Promise.all([
      supabase
        .from("parking_records")
        .select("amount")
        .gte("entry_time", startDate)
        .lt("entry_time", endDate)
        .not("exit_time", "is", null),
      (supabase as any)
        .from("expenses")
        .select("amount")
        .gte("created_at", startDate)
        .lt("created_at", endDate),
    ]);

    setEntradas((entradasData || []).reduce((sum, r) => sum + (r.amount || 0), 0));
    setDespesas((despesasData || []).reduce((sum, d) => sum + (d.amount || 0), 0));
  };

  useEffect(() => {
    fetchData();
  }, [month, year]);

  const emCaixa = entradas - despesas;
  const currentYear = now.getFullYear();

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-destructive text-destructive-foreground sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={onBack} className="p-1">
            <ArrowLeft className="h-6 w-6" />
          </button>
          <h1 className="text-xl font-bold">Caixa por mês</h1>
        </div>
      </header>

      {/* Month/Year filter */}
      <div className="container mx-auto px-4 py-3 flex items-center gap-2 border-b border-border">
        <Select value={month} onValueChange={setMonth}>
          <SelectTrigger className="flex-1">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {MONTHS.map((m, i) => (
              <SelectItem key={i} value={String(i)}>{m}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={year} onValueChange={setYear}>
          <SelectTrigger className="w-24">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {[currentYear - 1, currentYear, currentYear + 1].map((y) => (
              <SelectItem key={y} value={String(y)}>{y}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button size="icon" variant="destructive" onClick={fetchData}>
          <Search className="h-5 w-5" />
        </Button>
      </div>

      {/* Results */}
      <main className="container mx-auto px-4 flex flex-col items-center justify-center py-20 space-y-8">
        <div className="text-center space-y-1">
          <h2 className="text-3xl font-bold">Em caixa</h2>
          <p className="text-3xl">
            R${" "}
            <span className="font-bold text-green-600">
              {emCaixa.toFixed(2).replace(".", ",")}
            </span>
          </p>
        </div>

        <div className="w-full max-w-xs border-t border-border" />

        <div className="flex w-full max-w-xs justify-between">
          <div className="text-center space-y-1">
            <h3 className="text-lg font-bold">Entradas</h3>
            <p>
              R${" "}
              <span className="font-bold text-green-600">
                {entradas.toFixed(2).replace(".", ",")}
              </span>
            </p>
          </div>
          <div className="text-center space-y-1">
            <h3 className="text-lg font-bold">Despesas</h3>
            <p>
              R${" "}
              <span className="font-bold text-red-600">
                {despesas.toFixed(2).replace(".", ",")}
              </span>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function CaixaPage({ onBack, onMonthlyClick, occupiedSpots, history }: Props) {
  const [subView, setSubView] = useState<"main" | "mes">("main");
  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [expenseDesc, setExpenseDesc] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("30.00");
  const [expensePrint, setExpensePrint] = useState(false);
  const [totalDespesas, setTotalDespesas] = useState(0);
  const [closeDialog, setCloseDialog] = useState(false);
  const { settings } = useSettings();
  const { isAdmin, isGerente } = useUserRole();
  const { session: cashSession, isOpen: cashOpen, openSession, closeSession } = useCashSession();
  const adminGerente = isAdmin || isGerente;
  const canToggleCash = settings?.cash_register_admin_only ? adminGerente : true;
  const cashEnabled = settings?.cash_register_enabled ?? true;

  const [monthlyStats, setMonthlyStats] = useState({
    quantity: 0,
    late: 0,
    nextDue: 0,
    toReceive: 0,
    received30: 0,
  });

  const [paymentTotals, setPaymentTotals] = useState({
    dinheiro: 0,
    debito: 0,
    credito: 0,
    pix: 0,
  });

  const fetchTodayData = async () => {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999);

    // Fetch today's payments by method
    const { data: records } = await supabase
      .from("parking_records")
      .select("amount, payment_method")
      .gte("exit_time", todayStart.toISOString())
      .lte("exit_time", todayEnd.toISOString())
      .not("exit_time", "is", null);

    if (records) {
      const totals = { dinheiro: 0, debito: 0, credito: 0, pix: 0 };
      records.forEach((r) => {
        const method = (r.payment_method || "").toLowerCase();
        const amt = r.amount || 0;
        if (method === "dinheiro") totals.dinheiro += amt;
        else if (method === "debito") totals.debito += amt;
        else if (method === "credito") totals.credito += amt;
        else if (method === "pix") totals.pix += amt;
      });
      setPaymentTotals(totals);
    }

    // Fetch today's expenses
    const { data: expenses } = await (supabase as any)
      .from("expenses")
      .select("amount")
      .gte("created_at", todayStart.toISOString())
      .lte("created_at", todayEnd.toISOString());

    if (expenses) {
      setTotalDespesas(expenses.reduce((sum, e) => sum + (e.amount || 0), 0));
    }
  };

  const handleAddExpense = async () => {
    const amt = parseFloat(expenseAmount);
    if (!expenseDesc.trim() || isNaN(amt) || amt <= 0) {
      toast({ title: "Preencha descrição e valor válido", variant: "destructive" });
      return;
    }
    const { error } = await (supabase as any).from("expenses").insert({ description: expenseDesc.trim(), amount: amt });
    if (error) {
      toast({ title: "Erro ao cadastrar despesa", variant: "destructive" });
    } else {
      toast({ title: "Despesa cadastrada!" });
      
      if (expensePrint) {
        setTimeout(() => {
          triggerPrint();
          setExpenseDesc("");
          setExpenseAmount("30.00");
          setShowExpenseForm(false);
          fetchTodayData();
        }, 500);
      } else {
        setExpenseDesc("");
        setExpenseAmount("30.00");
        setShowExpenseForm(false);
        fetchTodayData();
      }
    }
  };


  const paymentSummary = {
    caixaInicial: 0,
    dinheiro: paymentTotals.dinheiro,
    debito: paymentTotals.debito,
    credito: paymentTotals.credito,
    pix: paymentTotals.pix,
    aReceber: occupiedSpots * 12,
    despesas: totalDespesas,
  };

  const total =
    paymentSummary.caixaInicial +
    paymentSummary.dinheiro +
    paymentSummary.debito +
    paymentSummary.credito +
    paymentSummary.pix +
    paymentSummary.aReceber -
    paymentSummary.despesas;

  useEffect(() => {
    fetchTodayData();
  }, []);

  useEffect(() => {
    const fetchMonthly = async () => {
      const { data, error } = await supabase
        .from("monthly_customers")
        .select("*")
        .eq("is_active", true);

      if (!error && data) {
        const now = new Date();
        now.setHours(0, 0, 0, 0);
        
        const late = data.filter((c) => {
          if (!c.start_date) return false;
          const dueDate = new Date(c.start_date + 'T12:00:00');
          const diffDays = Math.floor((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
          return diffDays < 0;
        }).length;

        const nextDue = data.filter((c) => {
          if (!c.start_date) return false;
          const dueDate = new Date(c.start_date + 'T12:00:00');
          const diffDays = Math.floor((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
          return diffDays >= 0 && diffDays <= 7;
        }).length;

        setMonthlyStats({
          quantity: data.length,
          late,
          nextDue,
          toReceive: data.reduce((sum, c) => sum + (c.monthly_price || 0), 0),
          received30: 0,
        });
      }
    };
    fetchMonthly();
  }, []);

  const totalMes = monthlyStats.toReceive + monthlyStats.received30;

  if (subView === "mes") {
    return <CaixaMesPage onBack={() => setSubView("main")} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-destructive text-destructive-foreground sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-1">
              <ArrowLeft className="h-6 w-6" />
            </button>
            <h1 className="text-xl font-bold">Caixa</h1>
          </div>
          <Button variant="ghost" size="icon" className="text-destructive-foreground/80 hover:text-destructive-foreground hover:bg-destructive/80">
            <MoreVertical className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-4 space-y-4">
        <div className="rounded-lg bg-card border border-border p-4 space-y-2">
          <SummaryRow label="Caixa inicial" value={paymentSummary.caixaInicial} />
          <SummaryRow label="Dinheiro" value={paymentSummary.dinheiro} />
          <SummaryRow label="Débito" value={paymentSummary.debito} />
          <SummaryRow label="Cartão de crédito" value={paymentSummary.credito} />
          <SummaryRow label="PIX" value={paymentSummary.pix} />
          <SummaryRow label="A receber (veículos no pátio)" value={paymentSummary.aReceber} />
          <SummaryRow label="Despesas" value={paymentSummary.despesas} />
          <div className="border-t border-border pt-3 mt-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold">Total</span>
              <RefreshCw className="h-4 w-4 text-muted-foreground" />
            </div>
            <span className="text-lg font-bold">{formatCurrency(total)}</span>
          </div>
        </div>

        <Button
          className="w-full py-6 text-base font-bold bg-muted text-foreground hover:bg-muted/80 border border-border"
          variant="outline"
          onClick={() => setSubView("mes")}
        >
          CAIXA DO MÊS
        </Button>

        <Button
          className="w-full py-6 text-base font-bold bg-muted text-foreground hover:bg-muted/80 border border-border"
          variant="outline"
          onClick={() => setShowExpenseForm(!showExpenseForm)}
        >
          CADASTRAR DESPESA
        </Button>

        {showExpenseForm && (
          <div className="rounded-lg bg-card border border-border p-4 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold">Descrição</span>
              <Input
                placeholder="Descrição da despesa"
                value={expenseDesc}
                onChange={(e) => setExpenseDesc(e.target.value)}
                className="flex-1 border-0 border-b border-border rounded-none focus-visible:ring-0 px-1"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold">Valor</span>
              <Input
                type="number"
                step="0.01"
                value={expenseAmount}
                onChange={(e) => setExpenseAmount(e.target.value)}
                className="flex-1 border-0 border-b border-border rounded-none focus-visible:ring-0 px-1"
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Imprimir ticket</span>
              <Switch checked={expensePrint} onCheckedChange={setExpensePrint} />
            </div>
            <div className="flex gap-3">
              <Button className="flex-1 py-5 font-bold" variant="destructive" onClick={handleAddExpense}>
                CADASTRAR
              </Button>
              <Button className="flex-1 py-5 font-bold bg-muted text-foreground hover:bg-muted/80" variant="outline" onClick={() => setShowExpenseForm(false)}>
                CANCELAR
              </Button>
            </div>
          </div>
        )}

        <div 
          className="rounded-lg bg-card border border-border p-4 space-y-2 cursor-pointer hover:bg-accent/50 transition-colors"
          onClick={onMonthlyClick}
        >
          <h2 className="text-lg font-bold text-center mb-3">Controle de mensalistas</h2>
          <SummaryRowText label="Quantidade" value={String(monthlyStats.quantity)} />
          <SummaryRowText label="Em atraso" value={String(monthlyStats.late)} />
          <SummaryRowText label="Próximo(s) do vencimento" value={String(monthlyStats.nextDue)} />
          <SummaryRow label="Valor a receber" value={monthlyStats.toReceive} />
          <SummaryRow label="Valor recebido (30 dias)" value={monthlyStats.received30} />
          <div className="border-t border-border pt-3 mt-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold">Total/mês</span>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </div>
            <span className="text-lg font-bold">{formatCurrency(totalMes)}</span>
          </div>
        </div>

        <Button
          className="w-full py-6 text-base font-bold bg-muted text-foreground hover:bg-muted/80 border border-border"
          variant="outline"
        >
          RELATÓRIOS
        </Button>

        {cashEnabled && (
          <Button
            className="w-full py-6 text-base font-bold"
            variant="destructive"
            disabled={!canToggleCash}
            onClick={() => {
              if (!canToggleCash) {
                toast({ title: "Apenas administradores podem abrir/fechar o caixa", variant: "destructive" });
                return;
              }
              setCloseDialog(true);
            }}
          >
            {cashOpen ? "FECHAR CAIXA" : "ABRIR CAIXA"}
          </Button>
        )}
      </main>
      <CashSessionDialog
        open={closeDialog}
        onOpenChange={setCloseDialog}
        mode={cashOpen ? "close" : "open"}
        expectedTotal={cashSession?.initial_amount}
        onConfirm={(amount, notes) => {
          if (cashOpen && cashSession) {
            closeSession({ id: cashSession.id, finalAmount: amount, notes });
          } else {
            openSession(amount);
          }
          setCloseDialog(false);
        }}
      />
      <PrintableTicket
        data={{
          controlNumber: 0,
          plate: "DESPESA",
          model: expenseDesc,
          entryTime: new Date(),
          total: parseFloat(expenseAmount),
          type: "exit", // Using exit layout for expenses
          observations: "Comprovante de Despesa"
        }}
      />
    </div>
  );
}


function SummaryRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-sm text-foreground">{label}</span>
      <span className="text-sm font-medium">{formatCurrency(value)}</span>
    </div>
  );
}

function SummaryRowText({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-sm text-foreground">{label}</span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
}
