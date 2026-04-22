import { useState, useEffect, useRef } from "react";
import { ArrowLeft, Plus, Pencil, Trash2, Phone, Search, ChevronDown, CalendarIcon, HandCoins, FileCheck, Smartphone, Send, Wallet, CreditCard, Banknote, QrCode, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { searchVehicleModels, VehicleModel } from "@/data/vehicle-models";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "@/lib/utils";

const COLORS = [
  { name: "Branco", value: "#fafafa" },
  { name: "Preto", value: "#212121" },
  { name: "Prata", value: "#9e9e9e" },
  { name: "Cinza", value: "#757575" },
  { name: "Vermelho", value: "#e53935" },
  { name: "Azul", value: "#1e88e5" },
  { name: "Verde", value: "#43a047" },
  { name: "Amarelo", value: "#fdd835" },
  { name: "Bege", value: "#d7ccc8" },
  { name: "Marrom", value: "#6d4c41" },
];

interface MonthlyCustomer {
  id: string;
  name: string;
  phone: string | null;
  email: string | null;
  plate: string;
  model: string | null;
  color: string | null;
  category: string | null;
  spot_label: string | null;
  monthly_price: number;
  payment_day: number | null;
  start_date: string;
  end_date: string | null;
  is_active: boolean;
  notes: string | null;
}

const emptyForm = {
  name: "",
  phone: "",
  email: "",
  plate: "",
  model: "",
  color: "Branco",
  category: "pequeno",
  monthly_price: 0,
  payment_day: 1,
  start_date: new Date(),
  notes: "",
  is_active: true,
};

interface MonthlyCustomersPageProps {
  onBack: () => void;
}

export default function MonthlyCustomersPage({ onBack }: MonthlyCustomersPageProps) {
  const [customers, setCustomers] = useState<MonthlyCustomer[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [selectedCustomerForPayment, setSelectedCustomerForPayment] = useState<MonthlyCustomer | null>(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string | null>(null);
  
  // Model autocomplete
  const [modelSuggestions, setModelSuggestions] = useState<VehicleModel[]>([]);
  const [showModelSuggestions, setShowModelSuggestions] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const modelInputRef = useRef<HTMLInputElement>(null);

  const selectedColor = COLORS.find((c) => c.name === form.color) || COLORS[0];

  useEffect(() => {
    const results = searchVehicleModels(form.model);
    setModelSuggestions(results);
    setShowModelSuggestions(results.length > 0 && form.model.length >= 2);
  }, [form.model]);

  const fetchCustomers = async () => {
    const { data, error } = await supabase
      .from("monthly_customers")
      .select("*")
      .order("name");
    if (!error) setCustomers(data as MonthlyCustomer[]);
    setLoading(false);
  };

  useEffect(() => { fetchCustomers(); }, []);

  const handleSave = async () => {
    if (!form.name.trim() || !form.plate.trim()) {
      toast.error("Nome e placa são obrigatórios");
      return;
    }
    const payload = {
      name: form.name,
      phone: form.phone || null,
      email: form.email || null,
      plate: form.plate.toUpperCase(),
      model: form.model || null,
      color: form.color || null,
      category: form.category,
      monthly_price: form.monthly_price,
      payment_day: form.start_date.getDate(),
      start_date: format(form.start_date, 'yyyy-MM-dd'),
      notes: form.notes || null,
      is_active: form.is_active,
    };

    if (editingId) {
      const { error } = await supabase.from("monthly_customers").update(payload).eq("id", editingId);
      if (error) { toast.error("Erro ao atualizar"); return; }
      toast.success("Mensalista atualizado!");
    } else {
      const { error } = await supabase.from("monthly_customers").insert(payload);
      if (error) { toast.error("Erro ao cadastrar"); return; }
      toast.success("Mensalista cadastrado!");
    }
    setDialogOpen(false);
    setEditingId(null);
    setForm(emptyForm);
    fetchCustomers();
  };

  const handleEdit = (c: MonthlyCustomer) => {
    setEditingId(c.id);
    setForm({
      name: c.name,
      phone: c.phone || "",
      email: c.email || "",
      plate: c.plate,
      model: c.model || "",
      color: c.color || "Branco",
      category: c.category || "pequeno",
      monthly_price: c.monthly_price,
      payment_day: c.payment_day ?? 1,
      start_date: c.start_date ? new Date(c.start_date + 'T12:00:00') : new Date(),
      notes: c.notes || "",
      is_active: c.is_active,
    });
    setDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    const { error } = await supabase.from("monthly_customers").delete().eq("id", deleteId);
    if (error) { toast.error("Erro ao excluir"); return; }
    toast.success("Mensalista excluído!");
    setDeleteId(null);
    fetchCustomers();
  };

  const handlePayment = (method: string) => {
    if (!selectedCustomerForPayment || !method) return;
    toast.success(`Pagamento de ${selectedCustomerForPayment.name} via ${method} registrado com sucesso!`);
    // Not closing dialog as requested
  };

  const openPayment = (customer: MonthlyCustomer) => {
    setSelectedCustomerForPayment(customer);
    setSelectedPaymentMethod(null);
    setPaymentDialogOpen(true);
  };

  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.plate.toLowerCase().includes(search.toLowerCase())
  );

  const formatCurrency = (v: number) => `R$ ${v.toFixed(2).replace(".", ",")}`;

  const sendReceipt = (c: MonthlyCustomer) => {
    if (!c.phone) {
      toast.error("Telefone não cadastrado");
      return;
    }
    const phone = c.phone.replace(/\D/g, "");
    const message = `Olá ${c.name}, segue o comprovante de pagamento da sua mensalidade do veículo ${c.plate}. Obrigado!`;
    window.open(`https://wa.me/55${phone}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-destructive text-destructive-foreground sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3 flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onBack} className="text-destructive-foreground hover:bg-destructive/80 p-0 h-auto w-auto">
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <h1 className="text-xl font-bold uppercase">Mensalistas</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-4 space-y-4">
        {/* Search and Cadastrar */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder="Pesquisar..." 
              value={search} 
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 h-12 text-base border-border bg-card"
            />
          </div>
          
          <Button 
            className="w-full h-12 text-base font-bold uppercase" 
            variant="destructive"
            onClick={() => { setEditingId(null); setForm(emptyForm); setDialogOpen(true); }}
          >
            Cadastrar
          </Button>
        </div>

        <div className="space-y-3">
          {loading ? (
            <div className="flex items-center justify-center py-16 text-muted-foreground">Carregando...</div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <p>Nenhum mensalista encontrado</p>
            </div>
          ) : (
            filtered.map((c) => {
              const dueDate = c.start_date ? new Date(c.start_date + 'T12:00:00') : new Date();
              const today = new Date();
              today.setHours(0, 0, 0, 0);
              
              const diffTime = dueDate.getTime() - today.getTime();
              const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
              
              const isLate = diffDays < 0;
              const isNearDue = diffDays >= 0 && diffDays <= 7;
              
              const formattedDate = format(dueDate, 'dd/MM/yy');

              const handleWhatsApp = () => {
                if (!c.phone) {
                  toast.error("Telefone não cadastrado");
                  return;
                }
                const phone = c.phone.replace(/\D/g, "");
                const message = `Olá ${c.name}, informamos que sua mensalidade do veículo ${c.plate} venceu em ${formattedDate}. Por favor, realize o pagamento para continuar utilizando nossos serviços.`;
                window.open(`https://wa.me/55${phone}?text=${encodeURIComponent(message)}`, "_blank");
              };


              const onOpenPayment = () => {
                openPayment(c);
              };

              return (
                <div key={c.id} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-4 flex items-center justify-between shadow-sm">
                  <div className="space-y-1">
                    <h3 className="text-lg font-black text-zinc-900 dark:text-zinc-100 leading-tight uppercase">{c.name}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase">
                        {c.model ? `${c.model} ` : ""}{c.plate}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${c.is_active ? "bg-green-100 text-green-700" : "bg-zinc-100 text-zinc-500"}`}>
                        {c.is_active ? "Ativo" : "Inativo"}
                      </span>
                      {isLate && c.is_active && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase bg-red-100 text-red-700">
                          Atrasado
                        </span>
                      )}
                      {isNearDue && c.is_active && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase bg-orange-100 text-orange-700">
                          Próximo ao Vencimento
                        </span>
                      )}
                    </div>
                    <div className="space-y-0.5 mt-2">
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">
                        Vencimento: <span className="font-bold text-zinc-700 dark:text-zinc-300">{formattedDate}</span>
                      </p>
                      <p className={cn(
                        "text-sm font-bold", 
                        isLate ? "text-red-600" : isNearDue ? "text-orange-600" : "text-green-600"
                      )}>
                        {formatCurrency(c.monthly_price)} - {isLate ? "Pendente" : "OK"}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <div className="flex gap-2">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-10 w-10 bg-green-50 dark:bg-green-950/30 hover:bg-green-100 dark:hover:bg-green-900/50 text-green-600"
                        onClick={handleWhatsApp}
                        title="Enviar cobrança via WhatsApp"
                      >
                        <div className="relative">
                          <Smartphone className="h-5 w-5" />
                          <Mail className="h-3 w-3 absolute -top-1 -right-1 text-green-600 fill-white" />
                        </div>
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-10 w-10 bg-amber-50 dark:bg-amber-950/30 hover:bg-amber-100 dark:hover:bg-amber-900/50 text-amber-600"
                        onClick={onOpenPayment}
                        title="Receber Pagamento"
                      >
                        <HandCoins className="h-6 w-6" />
                      </Button>
                    </div>
                    <div className="flex gap-2 justify-end">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-10 w-10 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-400"
                        onClick={() => handleEdit(c)}
                      >
                        <Pencil className="h-5 w-5" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-10 w-10 bg-red-50 dark:bg-red-950/30 hover:bg-red-100 dark:hover:bg-red-900/50 text-destructive"
                        onClick={() => setDeleteId(c.id)}
                      >
                        <Trash2 className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </main>

      {/* Form Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-sm max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingId ? "Editar Mensalista" : "Novo Mensalista"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-sm text-muted-foreground uppercase font-bold">Tipo de Veículo</Label>
              <RadioGroup 
                value={form.category} 
                onValueChange={(v) => setForm({ ...form, category: v })} 
                className="flex gap-4"
              >
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="pequeno" id="carro" />
                  <Label htmlFor="carro" className="cursor-pointer">Carro</Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="moto" id="moto" />
                  <Label htmlFor="moto" className="cursor-pointer">Moto</Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="grande" id="caminhao" />
                  <Label htmlFor="caminhao" className="cursor-pointer">Caminhão</Label>
                </div>
              </RadioGroup>
            </div>

            <div><Label>Nome *</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="h-11" /></div>
            <div><Label>Placa *</Label><Input value={form.plate} onChange={(e) => setForm({ ...form, plate: e.target.value.toUpperCase() })} className="font-mono h-11" /></div>
            
            <div className="relative">
              <Label>Modelo</Label>
              <Input 
                ref={modelInputRef}
                value={form.model} 
                onChange={(e) => setForm({ ...form, model: e.target.value })} 
                onFocus={() => { if (modelSuggestions.length > 0) setShowModelSuggestions(true); }}
                onBlur={() => { setTimeout(() => setShowModelSuggestions(false), 200); }}
                className="h-11"
              />
              {showModelSuggestions && (
                <div className="absolute left-0 top-full mt-1 z-50 bg-card border border-border rounded-md shadow-lg max-h-[200px] overflow-y-auto w-full">
                  {modelSuggestions.map((v) => (
                    <button
                      key={v.model}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        setForm({ ...form, model: v.model, category: v.type === "moto" ? "moto" : "pequeno" });
                        setShowModelSuggestions(false);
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
              <Label>Cor</Label>
              <button
                onClick={() => setShowColorPicker(!showColorPicker)}
                className="flex items-center gap-2 w-full h-11 px-3 border border-input rounded-md bg-transparent"
              >
                <span
                  className="w-5 h-5 rounded border border-border"
                  style={{ backgroundColor: selectedColor.value }}
                />
                <span className="text-sm">{form.color}</span>
                <ChevronDown className="h-4 w-4 ml-auto text-muted-foreground" />
              </button>
              {showColorPicker && (
                <div className="absolute left-0 top-full mt-1 z-50 bg-card border border-border rounded-md shadow-lg p-2 w-full grid grid-cols-2 gap-1">
                  {COLORS.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => { setForm({ ...form, color: c.name }); setShowColorPicker(false); }}
                      className="flex items-center gap-2 w-full px-2 py-1.5 hover:bg-muted rounded text-sm"
                    >
                      <span className="w-4 h-4 rounded border border-border" style={{ backgroundColor: c.value }} />
                      <span className="text-foreground">{c.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div><Label>Telefone</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="h-11" /></div>
              <div><Label>Email</Label><Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="h-11" /></div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div><Label>Valor mensal (R$)</Label><Input type="number" step="0.01" value={form.monthly_price} onChange={(e) => setForm({ ...form, monthly_price: parseFloat(e.target.value) || 0 })} className="h-11" /></div>
              <div>
                <Label>Data de vencimento</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full h-11 justify-start text-left font-normal border-input bg-background",
                        !form.start_date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {form.start_date ? format(form.start_date, 'dd/MM/yy') : <span>Selecione a data</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={form.start_date}
                      onSelect={(date) => {
                        if (date) {
                          setForm({ ...form, start_date: date });
                        }
                      }}
                      initialFocus
                      locale={ptBR}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div><Label>Observações</Label><Input value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="h-11" /></div>
            
            <div className="flex items-center gap-2">
              <Switch checked={form.is_active} onCheckedChange={(v) => setForm({ ...form, is_active: v })} />
              <Label>Ativo</Label>
            </div>
          </div>
          <DialogFooter className="flex flex-row justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setDialogOpen(false)}>CANCELAR</Button>
            <Button variant="destructive" onClick={handleSave}>SALVAR</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-destructive flex items-center gap-2"><Trash2 className="h-5 w-5" /> Excluir Mensalista</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">Tem certeza que deseja excluir este mensalista?</p>
          <DialogFooter className="flex flex-row justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setDeleteId(null)}>CANCELAR</Button>
            <Button variant="destructive" onClick={handleDelete}>EXCLUIR</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Payment Method Dialog */}
      <Dialog open={paymentDialogOpen} onOpenChange={setPaymentDialogOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 uppercase font-black">
              <HandCoins className="h-6 w-6 text-amber-600" /> 
              Registrar Pagamento
            </DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-zinc-500 mb-4 uppercase font-bold">
              Selecione o método de pagamento para <span className="text-zinc-900 dark:text-zinc-100">{selectedCustomerForPayment?.name}</span>:
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Button 
                variant="outline" 
                className={cn(
                  "h-16 flex flex-col gap-1 border-zinc-200 uppercase font-bold transition-all",
                  selectedPaymentMethod === "Dinheiro" 
                    ? "bg-green-600 text-white border-green-700 hover:bg-green-700" 
                    : "hover:border-amber-500 hover:bg-amber-50"
                )}
                onClick={() => setSelectedPaymentMethod("Dinheiro")}
              >
                <Banknote className={cn("h-5 w-5", selectedPaymentMethod === "Dinheiro" ? "text-white" : "text-green-600")} />
                <span className="text-xs font-bold uppercase">Dinheiro</span>
              </Button>
              <Button 
                variant="outline" 
                className={cn(
                  "h-16 flex flex-col gap-1 border-zinc-200 uppercase font-bold transition-all",
                  selectedPaymentMethod === "Pix" 
                    ? "bg-blue-600 text-white border-blue-700 hover:bg-blue-700" 
                    : "hover:border-amber-500 hover:bg-amber-50"
                )}
                onClick={() => setSelectedPaymentMethod("Pix")}
              >
                <QrCode className={cn("h-5 w-5", selectedPaymentMethod === "Pix" ? "text-white" : "text-blue-600")} />
                <span className="text-xs font-bold uppercase">Pix</span>
              </Button>
              <Button 
                variant="outline" 
                className={cn(
                  "h-16 flex flex-col gap-1 border-zinc-200 uppercase font-bold transition-all",
                  selectedPaymentMethod === "Débito" 
                    ? "bg-zinc-800 text-white border-zinc-900 hover:bg-zinc-900" 
                    : "hover:border-amber-500 hover:bg-amber-50"
                )}
                onClick={() => setSelectedPaymentMethod("Débito")}
              >
                <CreditCard className={cn("h-5 w-5", selectedPaymentMethod === "Débito" ? "text-white" : "text-zinc-600")} />
                <span className="text-xs font-bold uppercase">Cartão Débito</span>
              </Button>
              <Button 
                variant="outline" 
                className={cn(
                  "h-16 flex flex-col gap-1 border-zinc-200 uppercase font-bold transition-all",
                  selectedPaymentMethod === "Crédito" 
                    ? "bg-purple-600 text-white border-purple-700 hover:bg-purple-700" 
                    : "hover:border-amber-500 hover:bg-amber-50"
                )}
                onClick={() => setSelectedPaymentMethod("Crédito")}
              >
                <Wallet className={cn("h-5 w-5", selectedPaymentMethod === "Crédito" ? "text-white" : "text-purple-600")} />
                <span className="text-xs font-bold uppercase">Cartão Crédito</span>
              </Button>
            </div>
            <Button 
              variant="outline" 
              className={cn(
                "w-full mt-4 h-12 flex items-center justify-center gap-2 font-bold uppercase transition-all",
                selectedPaymentMethod 
                  ? "bg-blue-600 text-white hover:bg-blue-700 border-blue-700" 
                  : "border-blue-200 text-blue-600 hover:border-blue-500 hover:bg-blue-50"
              )}
              onClick={() => {
                if (selectedCustomerForPayment && selectedPaymentMethod) {
                  handlePayment(selectedPaymentMethod);
                  sendReceipt(selectedCustomerForPayment);
                } else {
                  toast.error("Selecione um método de pagamento");
                }
              }}
            >
              <FileCheck className="h-5 w-5" />
              Enviar Comprovante
            </Button>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setPaymentDialogOpen(false)} className="uppercase font-bold">CANCELAR</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
