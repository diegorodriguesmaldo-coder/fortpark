import { useState } from "react";
import { ArrowLeft, RefreshCw, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface CaixaRecord {
  openDate: string;
  openBy: string;
  closeDate?: string;
  closeBy?: string;
  isOpen: boolean;
  employee?: string;
  vehicles?: { type: string; quantity: number; amount: number }[];
  summary?: {
    totalExits: number;
    totalCash: number;
    totalCredit: number;
    totalDebit: number;
    totalPix: number;
  };
}

interface ReportsPageProps {
  onBack: () => void;
}

const mockCaixas: CaixaRecord[] = [
  {
    openDate: "10-03-2026 - 06:36:55",
    openBy: "Fort Park",
    isOpen: true,
    employee: "Julio",
    vehicles: [
      { type: "Veículos pequenos", quantity: 2, amount: 24.0 },
    ],
    summary: {
      totalExits: 2,
      totalCash: 24.0,
      totalCredit: 0,
      totalDebit: 0,
      totalPix: 0,
    },
  },
  {
    openDate: "09-03-2026 - 06:58:07",
    openBy: "Fort Park",
    closeDate: "10-03-2026 - 06:36:51",
    closeBy: "Fort Park",
    isOpen: false,
    employee: "Julio",
    vehicles: [
      { type: "Veículos pequenos", quantity: 1, amount: 12.0 },
    ],
    summary: {
      totalExits: 1,
      totalCash: 12.0,
      totalCredit: 0,
      totalDebit: 0,
      totalPix: 0,
    },
  },
  {
    openDate: "06-03-2026 - 07:11:12",
    openBy: "Fort Park",
    closeDate: "09-03-2026 - 06:58:04",
    closeBy: "Fort Park",
    isOpen: false,
    employee: "Julio",
    vehicles: [],
    summary: {
      totalExits: 0,
      totalCash: 0,
      totalCredit: 0,
      totalDebit: 0,
      totalPix: 0,
    },
  },
  {
    openDate: "05-03-2026 - 07:54:56",
    openBy: "Fort Park",
    isOpen: false,
    employee: "Julio",
    vehicles: [],
    summary: {
      totalExits: 0,
      totalCash: 0,
      totalCredit: 0,
      totalDebit: 0,
      totalPix: 0,
    },
  },
];

const formatCurrency = (value: number) =>
  `R$ ${value.toFixed(2).replace(".", ",")}`;

export default function ReportsPage({ onBack }: ReportsPageProps) {
  const [reportType, setReportType] = useState("diario");
  const [simplified, setSimplified] = useState(false);
  const [createSpreadsheet, setCreateSpreadsheet] = useState(false);
  const [reportBy, setReportBy] = useState("funcionario");
  const [selectedCaixa, setSelectedCaixa] = useState<number | null>(null);
  const [selectedCaixaFinal, setSelectedCaixaFinal] = useState<number | null>(null);
  const [periodoStep, setPeriodoStep] = useState<"inicial" | "final">("inicial");
  const [showReport, setShowReport] = useState(false);

  const isPeriodo = reportType === "periodo";

  const handleGenerateReport = () => {
    if (isPeriodo) {
      if (selectedCaixa === null || selectedCaixaFinal === null) return;
    } else {
      if (selectedCaixa === null) return;
    }
    setShowReport(true);
  };

  const handleCaixaSelect = (index: number) => {
    if (isPeriodo) {
      if (periodoStep === "inicial") {
        setSelectedCaixa(index);
        setSelectedCaixaFinal(null);
        setPeriodoStep("final");
      } else {
        setSelectedCaixaFinal(index);
      }
    } else {
      setSelectedCaixa(index);
    }
  };

  const handleReportTypeChange = (value: string) => {
    setReportType(value);
    setSelectedCaixa(null);
    setSelectedCaixaFinal(null);
    setPeriodoStep("inicial");
  };

  const selectedCaixaData = selectedCaixa !== null ? mockCaixas[selectedCaixa] : null;
  const selectedCaixaFinalData = selectedCaixaFinal !== null ? mockCaixas[selectedCaixaFinal] : null;

  const reportTitle = simplified
    ? (isPeriodo ? "Relatório por Período Simplificado" : "Relatório Diário Simplificado")
    : (isPeriodo ? "Relatório por Período" : "Relatório Diário");

  const canGenerate = isPeriodo
    ? selectedCaixa !== null && selectedCaixaFinal !== null
    : selectedCaixa !== null;

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-destructive text-destructive-foreground sticky top-0 z-10 shrink-0">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="text-destructive-foreground/80 hover:text-destructive-foreground">
              <ArrowLeft className="h-6 w-6" />
            </button>
            <h1 className="text-xl font-bold tracking-tight">Relatório</h1>
          </div>
          <button className="text-destructive-foreground/80 hover:text-destructive-foreground">
            <RefreshCw className="h-5 w-5" />
          </button>
        </div>
      </header>

      <ScrollArea className="flex-1">
        <div className="container mx-auto px-4 py-4 space-y-4">
          {/* Report Type */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-center">Escolha o tipo de relatório</h2>
            <RadioGroup value={reportType} onValueChange={handleReportTypeChange} className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <RadioGroupItem value="diario" id="diario" className="border-destructive text-destructive" />
                <Label htmlFor="diario" className="text-base font-medium">Diário</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="periodo" id="periodo" className="border-destructive text-destructive" />
                <Label htmlFor="periodo" className="text-base font-medium">Por período</Label>
              </div>
            </RadioGroup>
          </div>

          <Separator />

          {/* Caixa */}
          {isPeriodo ? (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-muted-foreground">
                  {selectedCaixaData ? selectedCaixaData.openDate : "Caixa inicial"}
                </span>
                {selectedCaixaData && (
                  <button
                    className="text-muted-foreground/60 hover:text-muted-foreground"
                    onClick={() => { setSelectedCaixa(null); setSelectedCaixaFinal(null); setPeriodoStep("inicial"); }}
                  >
                    <XCircle className="h-5 w-5" />
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-muted-foreground">
                  {selectedCaixaFinalData ? selectedCaixaFinalData.openDate : "Caixa final"}
                </span>
                {selectedCaixaFinalData && (
                  <button
                    className="text-muted-foreground/60 hover:text-muted-foreground"
                    onClick={() => { setSelectedCaixaFinal(null); setPeriodoStep("final"); }}
                  >
                    <XCircle className="h-5 w-5" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-muted-foreground">
                {selectedCaixaData ? selectedCaixaData.openDate : "Caixa"}
              </span>
              {selectedCaixaData && (
                <button
                  className="text-muted-foreground/60 hover:text-muted-foreground"
                  onClick={() => setSelectedCaixa(null)}
                >
                  <XCircle className="h-5 w-5" />
                </button>
              )}
            </div>
          )}

          {/* Report by */}
          <Select value={reportBy} onValueChange={setReportBy}>
            <SelectTrigger className="w-full h-12 text-base">
              <SelectValue placeholder="Relatório por funcionário" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="funcionario">Relatório por funcionário</SelectItem>
              <SelectItem value="geral">Relatório geral</SelectItem>
            </SelectContent>
          </Select>

          <Separator />

          {/* Options + Generate button */}
          <div className="flex items-end justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="simplified"
                  checked={simplified}
                  onCheckedChange={(v) => setSimplified(v === true)}
                />
                <Label htmlFor="simplified" className="text-base">Simplificado</Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox
                  id="spreadsheet"
                  checked={createSpreadsheet}
                  onCheckedChange={(v) => setCreateSpreadsheet(v === true)}
                />
                <Label htmlFor="spreadsheet" className="text-base">Criar planilha</Label>
              </div>
            </div>
            <Button
              variant="destructive"
              className="h-12 px-6 text-base font-bold tracking-wide"
              onClick={handleGenerateReport}
              disabled={!canGenerate}
            >
              GERAR RELATÓRIO
            </Button>
          </div>

          {/* Caixa list */}
          <div className="bg-muted/50 py-3 px-4 -mx-4">
            <h3 className="text-lg font-bold text-center">
              {isPeriodo
                ? (periodoStep === "inicial" ? "Selecione o caixa inicial" : "Selecione o caixa final")
                : "Selecione o caixa"}
            </h3>
          </div>

          <div className="space-y-0">
            {mockCaixas.map((caixa, index) => (
              <div
                key={index}
                className={`py-3 border-b border-border cursor-pointer px-2 rounded transition-colors ${
                  selectedCaixa === index || (isPeriodo && selectedCaixaFinal === index)
                    ? "bg-destructive/10 border-l-4 border-l-destructive"
                    : "hover:bg-muted/30"
                }`}
                onClick={() => handleCaixaSelect(index)}
              >
                <p className="text-destructive font-medium">
                  Aberto: &nbsp;{caixa.openDate}
                </p>
                <p className="text-sm text-muted-foreground">Por: {caixa.openBy}</p>

                {caixa.isOpen ? (
                  <p className="text-destructive font-bold mt-1">Caixa aberto</p>
                ) : (
                  caixa.closeDate && (
                    <div className="mt-2">
                      <p className="text-destructive font-medium">
                        Fechado: {caixa.closeDate}
                      </p>
                      <p className="text-sm text-muted-foreground">Por: {caixa.closeBy}</p>
                    </div>
                  )
                )}
              </div>
            ))}
          </div>
        </div>
      </ScrollArea>

      {/* Report Dialog */}
      <Dialog open={showReport} onOpenChange={setShowReport}>
        <DialogContent className="max-w-md max-h-[85vh] flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-lg">
              <span className="text-primary">ℹ️</span> Relatório
            </DialogTitle>
          </DialogHeader>
          <ScrollArea className="flex-1 pr-2">
            {selectedCaixaData && (
              <div className="font-mono text-sm space-y-2 whitespace-pre-wrap">
                <p className="text-center font-bold">
                  {"********** " + reportTitle + " **********"}
                </p>
                <div className="space-y-1">
                  <p>* Data abertura: {selectedCaixaData.openDate} *</p>
                  <p>* Aberto por: {selectedCaixaData.openBy} *</p>
                  {selectedCaixaData.closeDate && (
                    <>
                      <p>* Data fechamento: {selectedCaixaData.closeDate} *</p>
                      <p>* Fechado por: {selectedCaixaData.closeBy} *</p>
                    </>
                  )}
                  <p>** Funcionário: {selectedCaixaData.employee} **</p>
                </div>

                <p className="text-center">{"=".repeat(32)}</p>

                {selectedCaixaData.vehicles && selectedCaixaData.vehicles.length > 0 ? (
                  selectedCaixaData.vehicles.map((v, i) => (
                    <div key={i}>
                      <p>{`>> ${v.type}`}</p>
                      <p>Quantidade: {v.quantity}</p>
                      <p>Arrecadação estacionamento: {formatCurrency(v.amount)}</p>
                      <p className="text-center">{"=".repeat(32)}</p>
                    </div>
                  ))
                ) : (
                  <div>
                    <p>Nenhum veículo registrado neste período.</p>
                    <p className="text-center">{"=".repeat(32)}</p>
                  </div>
                )}

                <p className="text-center">{"=".repeat(32)}</p>

                {selectedCaixaData.summary && (
                  <div className="space-y-1">
                    <p className="text-center font-bold">### Resumo ###</p>
                    <p>Qtd saídas registradas: {selectedCaixaData.summary.totalExits}</p>
                    <p>Total dinheiro: {formatCurrency(selectedCaixaData.summary.totalCash)}</p>
                    <p>Total crédito: {formatCurrency(selectedCaixaData.summary.totalCredit)}</p>
                    <p>Total débito: {formatCurrency(selectedCaixaData.summary.totalDebit)}</p>
                    <p>Total PIX: {formatCurrency(selectedCaixaData.summary.totalPix)}</p>
                  </div>
                )}
              </div>
            )}
          </ScrollArea>
          <DialogFooter className="flex flex-row justify-end gap-4 pt-2">
            <Button variant="ghost" onClick={() => setShowReport(false)} className="font-bold text-base">
              FECHAR
            </Button>
            <Button variant="ghost" onClick={() => window.print()} className="font-bold text-base">
              IMPRIMIR
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
