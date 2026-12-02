import { useState, useEffect, useRef } from "react";
import { ArrowLeft, MoreVertical, Camera, ChevronDown, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { searchVehicleModels } from "@/data/vehicle-models";
import { useCustomerLookup } from "@/hooks/use-customer-lookup";
import { useSettings } from "@/hooks/use-settings";
import { PrintableTicket, printTicket as triggerPrint } from "./PrintableTicket";
import { toast } from "sonner";


const COLORS = [
  { name: "Vermelho", value: "#e53935" },
  { name: "Preto", value: "#212121" },
  { name: "Branco", value: "#fafafa" },
  { name: "Prata", value: "#9e9e9e" },
  { name: "Azul", value: "#1e88e5" },
  { name: "Cinza", value: "#757575" },
  { name: "Verde", value: "#43a047" },
  { name: "Amarelo", value: "#fdd835" },
  { name: "Marrom", value: "#6d4c41" },
  { name: "Bege", value: "#d7ccc8" },
];

interface Props {
  controlNumber: number;
  onBack: () => void;
  onSubmit: (data: {
    plate: string;
    category: string;
    model: string;
    color: string;
    name: string;
    phone: string;
    observations: string;
    printTicket: boolean;
  }) => void;
}

export default function VehicleEntryPage({ controlNumber, onBack, onSubmit }: Props) {
  const [plate, setPlate] = useState(props.initialPlate || "");
  const [category, setCategory] = useState("pequeno");
  const [model, setModel] = useState("");
  const [color, setColor] = useState("Vermelho");
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [observations, setObservations] = useState("");
  const { settings } = useSettings();

useEffect(() => {
  if (props.initialPlate) {
    setPlate(props.initialPlate);
  }
}, [props.initialPlate]);


  const [printTicket, setPrintTicket] = useState(false);
  const [isReturningCustomer, setIsReturningCustomer] = useState(false);

  const showModelColor = settings?.ask_model_color ?? true;
  const showPhotoButton = settings?.car_photo_on_entry ?? true;
  const showObservations = settings?.observations_enabled ?? true;

  // Suggestions autocomplete
  const [modelSuggestions, setModelSuggestions] = useState<ReturnType<typeof searchVehicleModels>>([]);
  const [showModelSuggestions, setShowModelSuggestions] = useState(false);
  const [plateSuggestions, setPlateSuggestions] = useState<any[]>([]);
  const [showPlateSuggestions, setShowPlateSuggestions] = useState(false);
  const modelInputRef = useRef<HTMLInputElement>(null);

  // Customer lookup
  const { lookupByPlate, searchCustomersByPlate, saveCustomer, loading: lookupLoading } = useCustomerLookup();
  const lookupTimeoutRef = useRef<NodeJS.Timeout>();
  const plateSearchTimeoutRef = useRef<NodeJS.Timeout>();


  const selectedColor = COLORS.find((c) => c.name === color) || COLORS[0];

  const [isSelectingSuggestion, setIsSelectingSuggestion] = useState(false);

  const fillCustomerData = (customer: any) => {
    setIsSelectingSuggestion(true);
    setIsReturningCustomer(true);
    if (customer.model) setModel(customer.model);
    if (customer.color) setColor(customer.color);
    if (customer.name) setName(customer.name);
    if (customer.phone) setPhone(customer.phone);
    if (customer.category) setCategory(customer.category);
    setPlate(customer.plate);
    setPlateSuggestions([]);
    setShowPlateSuggestions(false);
    // Reset the flag after a short delay
    setTimeout(() => setIsSelectingSuggestion(false), 500);
  };


  // Auto-lookup customer and search suggestions when plate changes
  useEffect(() => {
    if (isSelectingSuggestion) return;
    if (lookupTimeoutRef.current) clearTimeout(lookupTimeoutRef.current);
    if (plateSearchTimeoutRef.current) clearTimeout(plateSearchTimeoutRef.current);

    if (plate.length >= 2) {
      plateSearchTimeoutRef.current = setTimeout(async () => {
        const results = await searchCustomersByPlate(plate);
        setPlateSuggestions(results);
        setShowPlateSuggestions(results.length > 0);
      }, 300);
    } else {
      setPlateSuggestions([]);
      setShowPlateSuggestions(false);
    }

    if (plate.length >= 7) {
      lookupTimeoutRef.current = setTimeout(async () => {
        const customer = await lookupByPlate(plate);
        if (customer) {
          fillCustomerData(customer);
          toast.success("Cliente encontrado! Dados preenchidos automaticamente.");
        } else {
          setIsReturningCustomer(false);
        }
      }, 500);
    } else {
      setIsReturningCustomer(false);
    }

    return () => {
      if (lookupTimeoutRef.current) clearTimeout(lookupTimeoutRef.current);
      if (plateSearchTimeoutRef.current) clearTimeout(plateSearchTimeoutRef.current);
    };
  }, [plate, lookupByPlate, searchCustomersByPlate]);


  // Model autocomplete
  useEffect(() => {
    const results = searchVehicleModels(model);
    setModelSuggestions(results);
    setShowModelSuggestions(results.length > 0 && model.length >= 2);
  }, [model]);

  const sendWhatsAppReceipt = (phoneNumber: string) => {
    const cleanPhone = phoneNumber.replace(/\D/g, "");
    const fullPhone = cleanPhone.startsWith("55") ? cleanPhone : `55${cleanPhone}`;
    const now = new Date();
    const dateStr = now.toLocaleDateString("pt-BR");
    const timeStr = now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    const message = `🅿️ *Comprovante de Entrada*\n\n` +
      `📋 Controle: *${controlNumber}*\n` +
      `🚗 Placa: *${plate.toUpperCase()}*\n` +
      (model ? `🏎️ Modelo: ${model}\n` : "") +
      (color ? `🎨 Cor: ${color}\n` : "") +
      `📂 Categoria: ${category === "pequeno" ? "Pequeno" : category === "grande" ? "Grande" : "Moto"}\n` +
      `📅 Data: ${dateStr}\n` +
      `🕐 Hora: ${timeStr}\n` +
      (observations ? `📝 Obs: ${observations}\n` : "") +
      `\nObrigado pela preferência!`;
    const url = `https://wa.me/${fullPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  const handleSubmit = async () => {
    if (!plate.trim()) return;
    // Save/update customer in DB
    await saveCustomer({
      plate: plate.toUpperCase(),
      model,
      color,
      name,
      phone,
      category,
    });

    // Se tem WhatsApp e impressão desabilitada, envia comprovante via WhatsApp
    if (phone.trim() && !printTicket) {
      sendWhatsAppReceipt(phone);
    }

    if (printTicket) {
      // Delay to ensure the component is rendered with the logo from settings
      setTimeout(() => {
        triggerPrint();
        onSubmit({ plate, category, model, color, name, phone, observations, printTicket });
      }, 500);
    } else {
      onSubmit({ plate, category, model, color, name, phone, observations, printTicket });
    }
  };


  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-destructive text-destructive-foreground sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-1">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <h1 className="text-xl font-bold">Entrada</h1>
          </div>
          <Button variant="ghost" size="icon" className="text-destructive-foreground/80 hover:text-destructive-foreground hover:bg-destructive/80">
            <MoreVertical className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-4 py-4 space-y-0">
          {/* Control Number + Placa */}
          <div className="flex items-end gap-4 pb-4">
            <div className="flex-shrink-0">
              <p className="text-3xl font-black text-foreground">{controlNumber}</p>
              <p className="text-xs text-muted-foreground">Nº de Controle</p>
            </div>
            <div className="flex-1 relative">
              <Input
                placeholder="Placa"
                value={plate}
                onChange={(e) => setPlate(e.target.value.toUpperCase())}
                onBlur={() => {
                  // Delay to allow click on suggestion
                  setTimeout(() => setShowPlateSuggestions(false), 200);
                }}
                className="text-xl uppercase border-0 border-b border-border rounded-none bg-transparent px-0 h-auto pb-1 focus-visible:ring-0 focus-visible:border-destructive"
              />
              {showPlateSuggestions && (
                <div className="absolute left-0 top-full mt-1 z-20 bg-card border border-border rounded-md shadow-lg max-h-[200px] overflow-y-auto w-full">
                  {plateSuggestions.map((customer) => (
                    <button
                      key={customer.plate}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => fillCustomerData(customer)}
                      className="flex flex-col w-full px-3 py-2 hover:bg-muted text-sm text-left"
                    >
                      <span className="text-foreground font-bold">{customer.plate}</span>
                      <div className="flex justify-between text-muted-foreground text-xs">
                        <span>{customer.model} {customer.color}</span>
                        <span>{customer.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
              {lookupLoading && (
                <Loader2 className="absolute right-0 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-muted-foreground" />
              )}
              {isReturningCustomer && (
                <span className="absolute right-0 top-1/2 -translate-y-1/2 text-xs text-green-600 font-medium">
                  ✓ Cliente
                </span>
              )}

            </div>
          </div>

          <Separator />

          {/* Categoria */}
          <div className="py-4">
            <p className="text-sm text-muted-foreground mb-3">Categoria do veículo</p>
            <RadioGroup value={category} onValueChange={setCategory} className="flex gap-6">
              <div className="flex items-center gap-2">
                <RadioGroupItem value="pequeno" id="pequeno" />
                <Label htmlFor="pequeno" className="text-sm cursor-pointer">Pequeno</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="grande" id="grande" />
                <Label htmlFor="grande" className="text-sm cursor-pointer">Grande</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="moto" id="moto" />
                <Label htmlFor="moto" className="text-sm cursor-pointer">Moto</Label>
              </div>
            </RadioGroup>
          </div>

          {showModelColor && <Separator />}

          {/* Modelo + Cor */}
          {showModelColor && (
          <div className="flex items-end gap-4 py-4">
            <div className="flex-1 relative">
              <Input
                ref={modelInputRef}
                placeholder="Modelo"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                onFocus={() => {
                  if (modelSuggestions.length > 0) setShowModelSuggestions(true);
                }}
                onBlur={() => {
                  setTimeout(() => setShowModelSuggestions(false), 200);
                }}
                className="border-0 border-b border-border rounded-none bg-transparent px-0 h-auto pb-1 focus-visible:ring-0 focus-visible:border-destructive"
              />
              {showModelSuggestions && (
                <div className="absolute left-0 top-full mt-1 z-20 bg-card border border-border rounded-md shadow-lg max-h-[200px] overflow-y-auto w-full">
                  {modelSuggestions.map((v) => (
                    <button
                      key={v.model}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        setModel(v.model);
                        setShowModelSuggestions(false);
                        if (v.type === "moto") setCategory("moto");
                      }}
                      className="flex items-center gap-2 w-full px-3 py-2 hover:bg-muted text-sm text-left"
                    >
                      <span className="text-foreground font-medium">{v.model}</span>
                      <span className="text-muted-foreground text-xs ml-auto">
                        {v.type === "moto" ? "Moto" : "Carro"}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="relative">
              <button
                onClick={() => setShowColorPicker(!showColorPicker)}
                className="flex items-center gap-2 pb-1 border-b border-border"
              >
                <span className="text-sm text-muted-foreground">Cor</span>
                <span
                  className="w-5 h-5 rounded border border-border"
                  style={{ backgroundColor: selectedColor.value }}
                />
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              </button>
              {showColorPicker && (
                <div className="absolute right-0 top-full mt-1 z-20 bg-card border border-border rounded-md shadow-lg p-2 min-w-[140px]">
                  {COLORS.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => { setColor(c.name); setShowColorPicker(false); }}
                      className="flex items-center gap-2 w-full px-2 py-1.5 hover:bg-muted rounded text-sm"
                    >
                      <span className="w-4 h-4 rounded border border-border" style={{ backgroundColor: c.value }} />
                      <span className="text-foreground">{c.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          )}

          {showPhotoButton && (
            <>
              <Separator />
              <div className="py-6 flex items-center justify-center relative">
                <div className="text-muted-foreground/30">
                  <svg width="120" height="60" viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15 45 L25 20 L95 20 L105 45 Z" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <rect x="5" y="40" width="110" height="15" rx="3" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <circle cx="25" cy="55" r="6" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <circle cx="95" cy="55" r="6" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <rect x="35" y="25" width="15" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                    <rect x="55" y="25" width="30" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                  </svg>
                </div>
                <button className="absolute right-4 p-3 bg-muted rounded-lg text-muted-foreground">
                  <Camera className="h-6 w-6" />
                </button>
              </div>
            </>
          )}

          {/* Serviços */}
          <div className="py-4 space-y-3">
            <div>
              <p className="text-base font-semibold text-foreground">Serviços</p>
              <p className="text-xs text-muted-foreground">Nenhum serviço selecionado</p>
            </div>
            <div className="flex gap-4">
              <div className="flex-1 space-y-1">
                <Label className="text-xs text-muted-foreground">Nome</Label>
                <Input
                  placeholder="Nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border-0 border-b border-border rounded-none bg-transparent px-0 h-auto pb-1 focus-visible:ring-0 focus-visible:border-destructive"
                />
              </div>
              <div className="flex-1 space-y-1">
                <Label className="text-xs text-muted-foreground">Celular</Label>
                <Input
                  placeholder="(11) 99123-1234"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="border-0 border-b border-border rounded-none bg-transparent px-0 h-auto pb-1 focus-visible:ring-0 focus-visible:border-destructive"
                />
              </div>
            </div>
            <Button
              variant="secondary"
              className="w-full bg-muted hover:bg-muted/80 text-muted-foreground font-semibold uppercase tracking-wide"
            >
              Selecionar Serviços
            </Button>
          </div>

          {showObservations && (
            <>
              <Separator />
              <div className="py-4">
                <Input
                  placeholder="Observações"
                  value={observations}
                  onChange={(e) => setObservations(e.target.value)}
                  className="border-0 border-b border-border rounded-none bg-transparent px-0 h-auto pb-1 focus-visible:ring-0 focus-visible:border-destructive"
                />
              </div>
            </>
          )}

          <Separator />

          {/* Imprimir ticket + Entrar */}
          <div className="py-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Imprimir ticket</span>
              <Switch checked={printTicket} onCheckedChange={setPrintTicket} />
            </div>
            <Button
              onClick={handleSubmit}
              className="w-full bg-destructive hover:bg-destructive/90 text-destructive-foreground font-bold text-lg py-6 uppercase"
            >
              Entrar
            </Button>
          </div>
        </div>
      </div>
      <PrintableTicket
        data={{
          controlNumber,
          plate,
          model,
          color,
          entryTime: new Date(),
          type: "entry",
          observations
        }}
      />
    </div>
  );
}


