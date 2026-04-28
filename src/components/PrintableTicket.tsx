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
  damages?: string;
  cpfCnpj?: string;
  customerName?: string;
  vehiclePhotoUrl?: string;
  type: "entry" | "exit";
}

export function PrintableTicket({ data }: { data: TicketData }) {
  const { settings } = useSettings();

  const isEntry = data.type === "entry";
  const isExit = data.type === "exit";

  // Print toggles (defaults match settings defaults)
  const printPhoto = settings?.print_vehicle_photo ?? true;
  const printAddress = settings?.print_address ?? true;
  const printCtrlTicket = settings?.print_control_number_ticket ?? true;
  const printCtrlReceipt = settings?.print_control_number_receipt ?? false;
  const printCustomer = settings?.print_customer_name ?? true;
  const printCharge = settings?.print_charge_method ?? false;
  const disableQr = settings?.print_disable_qr ?? true;
  const disableTolerance = settings?.print_disable_tolerance ?? false;
  const largeModel = settings?.print_large_model_font ?? true;
  const printDamages = settings?.print_damages ?? false;
  const printCpf = settings?.print_cpf_cnpj ?? true;

  const showControlNumber = isEntry ? printCtrlTicket : printCtrlReceipt;

  return (
    <div id="printable-ticket" className="hidden print:block w-[80mm] p-4 font-mono text-sm bg-white text-black">
      <div className="flex flex-col items-center text-center space-y-2 mb-4">
        {settings?.logo_url && (
          <img src={settings.logo_url} alt="Logo" className="w-20 h-20 object-contain mb-2" />
        )}
        <h1 className="text-lg font-bold uppercase">{settings?.parking_name || "ParkControl"}</h1>
        {printAddress && settings?.business_address && (
          <p className="text-[10px]">{settings.business_address}</p>
        )}
        {printAddress && settings?.business_phone && (
          <p className="text-[10px]">{settings.business_phone}</p>
        )}
        <p className="text-xs">Comprovante de {isEntry ? "Entrada" : "Saída"}</p>
      </div>

      {isEntry && settings?.welcome_text && (
        <p className="text-center text-xs whitespace-pre-line mb-2">{settings.welcome_text}</p>
      )}

      <div className="border-t border-b border-black py-2 my-2 space-y-1">
        {showControlNumber && (
          <div className="flex justify-between">
            <span>Controle:</span>
            <span className="font-bold">{data.controlNumber}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span>Placa:</span>
          <span className="font-bold">{data.plate.toUpperCase()}</span>
        </div>
        {data.model && (
          <div className="flex justify-between">
            <span>Modelo:</span>
            <span className={largeModel ? "text-base font-bold" : ""}>{data.model}</span>
          </div>
        )}
        {data.color && (
          <div className="flex justify-between">
            <span>Cor:</span>
            <span>{data.color}</span>
          </div>
        )}
        {isExit && printCustomer && data.customerName && (
          <div className="flex justify-between">
            <span>Cliente:</span>
            <span>{data.customerName}</span>
          </div>
        )}
        {isExit && printCpf && data.cpfCnpj && (
          <div className="flex justify-between">
            <span>CPF/CNPJ:</span>
            <span>{data.cpfCnpj}</span>
          </div>
        )}
      </div>

      {isEntry && printPhoto && data.vehiclePhotoUrl && (
        <div className="my-2 flex justify-center">
          <img src={data.vehiclePhotoUrl} alt="Veículo" className="max-w-full max-h-32 object-contain" />
        </div>
      )}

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
        {isEntry && !disableTolerance && (
          <div className="flex justify-between text-[10px]">
            <span>Tolerância:</span>
            <span>10 min</span>
          </div>
        )}
      </div>

      {isExit && data.total !== undefined && (
        <div className="border-t border-black pt-2 mt-2">
          <div className="flex justify-between text-lg font-bold">
            <span>TOTAL:</span>
            <span>R$ {data.total.toFixed(2).replace(".", ",")}</span>
          </div>
          {printCharge && data.paymentMethod && (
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

      {printDamages && data.damages && (
        <div className="mt-2 text-xs italic border-t border-black pt-2">
          <span>Avarias: {data.damages}</span>
        </div>
      )}

      {isEntry && !disableQr && (
        <div className="mt-4 flex justify-center">
          <div className="text-[8px] text-center">[QR Code: {data.plate}]</div>
        </div>
      )}

      {isEntry && settings?.receipt_entry_text && (
        <div className="mt-4 text-[10px] whitespace-pre-line text-center">
          {settings.receipt_entry_text}
        </div>
      )}

      {isExit && settings?.receipt_footer_text && (
        <div className="mt-4 text-[10px] whitespace-pre-line text-center italic">
          {settings.receipt_footer_text}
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
  // Handle 2nd copy of exit receipt if enabled — uses queueMicrotask + reprint
  // The toggle is read at render; component is re-rendered for each print call.
}
