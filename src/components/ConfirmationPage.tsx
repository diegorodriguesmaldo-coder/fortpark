import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  details: {
    procedimento: string;
    data: string;
    horario: string;
    profissional: string;
  };
  onBackToHome: () => void;
  onViewAppointments: () => void;
}

export default function ConfirmationPage({ details, onBackToHome, onViewAppointments }: Props) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-background border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3 flex items-center">
          <button onClick={onBackToHome} className="p-1 -ml-1">
            <ArrowLeft className="h-6 w-6 text-foreground" />
          </button>
          <h1 className="text-lg font-semibold ml-4">Confirmação de Agendamento</h1>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center px-6 py-12">
        <div className="bg-success/20 p-4 rounded-full mb-6">
          <CheckCircle2 className="h-20 w-20 text-success" />
        </div>
        
        <h2 className="text-3xl font-bold text-foreground mb-8">Tudo certo!</h2>

        <div className="w-full max-w-sm bg-card rounded-2xl border shadow-sm p-6 space-y-4 mb-12">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground font-medium">Procedimento</span>
            <span className="text-foreground font-semibold">{details.procedimento}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground font-medium">Data</span>
            <span className="text-foreground font-semibold">{details.data}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground font-medium">Horário</span>
            <span className="text-foreground font-semibold">{details.horario}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground font-medium">Profissional</span>
            <span className="text-foreground font-semibold">{details.profissional}</span>
          </div>
        </div>

        <div className="w-full max-w-sm space-y-3 mt-auto">
          <Button onClick={onBackToHome} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-6 rounded-xl text-lg">
            Ir para Início
          </Button>
          <Button onClick={onViewAppointments} variant="outline" className="w-full border-primary text-primary hover:bg-primary/5 font-bold py-6 rounded-xl text-lg">
            Ver Meus Agendamentos
          </Button>
        </div>
      </main>
    </div>
  );
}
