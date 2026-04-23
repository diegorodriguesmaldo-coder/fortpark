import { useSettings } from "@/hooks/use-settings";

interface TicketData {
  controlNumber: number;
  plate: string;
  model?: string;
  color?: string;
  entryTime: Date;
  exitTime?: Date;
  elapsed?: string;
  total?: number;
  paymentMethod?: string;
  observations?: string;
  type: "entry" | "exit";
}

export function PrintableTicket({ data }: { data: TicketData }) {
  const { settings } = useSettings();

  return (
    <div id="printable-ticket" className="hidden print:block w-[80mm] p-4 font-mono text-sm bg-white text-black">
      <div className="flex flex-col items-center text-center space-y-2 mb-4">
        {settings?.logo_url && (
          <img src={settings.logo_url} alt="Logo" className="w-20 h-20 object-contain mb-2" />
        )}
        <h1 className="text-lg font-bold uppercase">{settings?.parking_name || "ParkControl"}</h1>
        <p className="text-xs">Comprovante de {data.type === "entry" ? "Entrada" : "Saída"}</p>
      </div>

      <div className="border-t border-b border-black py-2 my-2 space-y-1">
        <div className="flex justify-between">
          <span>Controle:</span>
          <span className="font-bold">{data.controlNumber}</span>
        </div>
        <div className="flex justify-between">
          <span>Placa:</span>
          <span className="font-bold">{data.plate.toUpperCase()}</span>
        </div>
        {data.model && (
          <div className="flex justify-between">
            <span>Modelo:</span>
            <span>{data.model}</span>
          </div>
        )}
        {data.color && (
          <div className="flex justify-between">
            <span>Cor:</span>
            <span>{data.color}</span>
          </div>
        )}
      </div>

      <div className="space-y-1 mb-4">
        <div className="flex justify-between">
          <span>Entrada:</span>
          <span>{data.entryTime.toLocaleString("pt-BR")}</span>
        </div>
        {data.exitTime && (
          <div className="flex justify-between">
            <span>Saída:</span>
            <span>{data.exitTime.toLocaleString("pt-BR")}</span>
          </div>
        )}
        {data.elapsed && (
          <div className="flex justify-between">
            <span>Permanência:</span>
            <span>{data.elapsed}</span>
          </div>
        )}
      </div>

      {data.type === "exit" && data.total !== undefined && (
        <div className="border-t border-black pt-2 mt-2">
          <div className="flex justify-between text-lg font-bold">
            <span>TOTAL:</span>
            <span>R$ {data.total.toFixed(2).replace(".", ",")}</span>
          </div>
          {data.paymentMethod && (
            <div className="flex justify-between text-xs mt-1">
              <span>Pagamento:</span>
              <span className="uppercase">{data.paymentMethod}</span>
            </div>
          )}
        </div>
      )}

      {data.observations && (
        <div className="mt-4 text-xs italic border-t border-black pt-2">
          <span>Obs: {data.observations}</span>
        </div>
      )}

      <div className="mt-6 text-center text-[10px] space-y-1">
        <p>Obrigado pela preferência!</p>
        <p>{new Date().toLocaleString("pt-BR")}</p>
      </div>
    </div>
  );
}

export function printTicket() {
  window.print();
}
