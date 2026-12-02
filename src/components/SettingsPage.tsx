import { ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useTenant } from "@/hooks/use-tenant";
import { useSettings, type Settings } from "@/hooks/use-settings";
import { useRef, useState, useEffect } from "react";
import { toast } from "sonner";

interface SettingsPageProps {
  onBack: () => void;
}

interface ToggleRowProps {
  title: string;
  desc: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  titleClass?: string;
}

function ToggleRow({ title, desc, checked, onChange, titleClass }: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex-1 pr-4">
        <h3 className={titleClass ?? "font-medium"}>{title}</h3>
        <p className="text-sm text-muted-foreground leading-snug">{desc}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

export default function SettingsPage({ onBack }: SettingsPageProps) {
  const { settings, uploadLogo, updateSettings, isUpdating } = useSettings();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Local editable text fields (with explicit "ATUALIZAR" buttons)
  const [parkingName, setParkingName] = useState("");
  const [pixKey, setPixKey] = useState("");
  const [qrCode, setQrCode] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [cnpj, setCnpj] = useState("");
  const [receiptEntryText, setReceiptEntryText] = useState("");
  const [welcomeText, setWelcomeText] = useState("");
  const [receiptFooterText, setReceiptFooterText] = useState("");
  const [seqStart, setSeqStart] = useState(1);
  const [prismsCount, setPrismsCount] = useState(0);

  useEffect(() => {
    if (!settings) return;
    setParkingName(settings.parking_name ?? "");
    setPixKey(settings.pix_key ?? "");
    setQrCode(settings.qr_code_value ?? "");
    setAddress(settings.business_address ?? "");
    setPhone(settings.business_phone ?? "");
    setCnpj(settings.business_cnpj ?? "");
    setReceiptEntryText(settings.receipt_entry_text ?? "");
    setWelcomeText(settings.welcome_text ?? "");
    setReceiptFooterText(settings.receipt_footer_text ?? "");
    setSeqStart(settings.sequential_numbering_start ?? 1);
    setPrismsCount(settings.numbered_prisms_count ?? 0);
  }, [settings]);

  const set = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    updateSettings({ [key]: value } as Partial<Settings>);
  };

  const save = (patch: Partial<Settings>, msg = "Atualizado!") => {
    updateSettings(patch);
    toast.success(msg);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadLogo(file);
  };

  if (!settings) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      <header className="bg-destructive text-destructive-foreground sticky top-0 z-10 shrink-0">
        <div className="container mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={onBack} className="text-destructive-foreground/80 hover:text-destructive-foreground">
            <ArrowLeft className="h-6 w-6" />
          </button>
          <h1 className="text-xl font-bold tracking-tight">Configurações</h1>
        </div>
      </header>

      <ScrollArea className="flex-1">
        <div className="container mx-auto px-4 py-6 flex flex-col gap-8 pb-10">
          {/* Logo */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">Definir logotipo</h2>
                <p className="text-sm text-muted-foreground">Configurar imagem</p>
              </div>
              <div className="flex items-center gap-3">
                <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleLogoUpload} />
                <div
                  className="h-12 w-12 bg-muted rounded-md flex items-center justify-center overflow-hidden border cursor-pointer hover:bg-muted/80 transition-colors"
                  onClick={() => fileInputRef.current?.click()}
                >
                  {settings.logo_url ? (
                    <img src={settings.logo_url} alt="Logo" className="w-full h-full object-contain" />
                  ) : (
                    <span className="text-[10px] font-bold text-center leading-tight">
                      {isUpdating ? <Loader2 className="h-4 w-4 animate-spin" /> : "SEM LOGO"}
                    </span>
                  )}
                </div>
                <Button variant="outline" size="sm" className="font-bold" onClick={() => fileInputRef.current?.click()} disabled={isUpdating}>
                  {isUpdating ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                  {settings.logo_url ? "ALTERAR" : "DEFINIR"}
                </Button>
              </div>
            </div>
            <Separator />
          </section>

          {/* Cashier */}
          <section className="space-y-4">
            <ToggleRow
              title="Abertura/Fechamento de caixa"
              desc="Habilita a abertura/fechamento do caixa no início/final do expediente"
              titleClass="text-lg font-bold"
              checked={settings.cash_register_enabled}
              onChange={(v) => set("cash_register_enabled", v)}
            />
            <div className="flex items-center gap-2 mt-2">
              <Checkbox
                id="admin-only-cashier"
                checked={settings.cash_register_admin_only}
                onCheckedChange={(v) => set("cash_register_admin_only", !!v)}
              />
              <Label htmlFor="admin-only-cashier" className="text-sm font-medium cursor-pointer">
                Apenas administradores podem abrir/fechar o caixa
              </Label>
            </div>
            <Separator />
          </section>

          <ToggleRow
            title="Foto do carro na entrada"
            desc="Habilita opção para tirar foto do carro na entrada"
            titleClass="text-lg font-bold"
            checked={settings.car_photo_on_entry}
            onChange={(v) => set("car_photo_on_entry", v)}
          />
          <Separator />

          <ToggleRow
            title="Cartão QR Code fixo"
            desc="Habilita o uso de cartão QR Code, não sendo necessário o uso de impressora"
            titleClass="text-lg font-bold"
            checked={settings.fixed_qr_code}
            onChange={(v) => set("fixed_qr_code", v)}
          />
          <Separator />

          <ToggleRow
            title="Receber pagamento depois"
            desc="Habilita opção que permite o pagamento outro dia"
            titleClass="text-lg font-bold"
            checked={settings.allow_pay_later}
            onChange={(v) => set("allow_pay_later", v)}
          />
          <Separator />

          {/* Parking name */}
          <section className="space-y-4">
            <div className="space-y-2">
              <div className="flex gap-2">
                <Input value={parkingName} onChange={(e) => setParkingName(e.target.value)} className="h-12 text-lg font-medium" />
                <Button
                  className="h-12 px-6 font-bold bg-primary hover:bg-primary/90"
                  onClick={() => parkingName.trim() && save({ parking_name: parkingName.trim() }, "Nome atualizado!")}
                  disabled={isUpdating}
                >
                  ATUALIZAR
                </Button>
              </div>
              <p className="text-xs text-muted-foreground italic font-medium">
                * Atualizar nome do estacionamento. Cuidado com nomes muito longos
              </p>
            </div>
            <Separator />
          </section>

          {/* WhatsApp */}
          <section className="space-y-4">
            <ToggleRow
              title="Enviar tickets por WhatsApp"
              desc="Permite enviar ticket de entrada e comprovante de pagamento por WhatsApp"
              titleClass="text-lg font-bold"
              checked={settings.whatsapp_enabled}
              onChange={(v) => set("whatsapp_enabled", v)}
            />
            <RadioGroup
              value={settings.whatsapp_type}
              onValueChange={(v) => set("whatsapp_type", v)}
              className="mt-4 flex flex-col gap-3"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="personal" id="wa-personal" />
                <Label htmlFor="wa-personal" className="font-medium">WhatsApp</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="business" id="wa-business" />
                <Label htmlFor="wa-business" className="font-medium">WhatsApp Business</Label>
              </div>
            </RadioGroup>
            <Separator />
          </section>

          {/* Employee permissions */}
          <section className="space-y-6">
            <h2 className="text-lg font-bold">Permissões de funcionários + histórico</h2>
            <div className="space-y-6">
              <ToggleRow title="Funcionário alterar forma de pagamento" desc="Permite ao funcionário comum alterar a forma de pagamento após a saída ter sido registrada" checked={settings.emp_change_payment} onChange={(v) => set("emp_change_payment", v)} />
              <ToggleRow title="Funcionário comum ver caixa" desc="Permite ao funcionário comum visualizar o caixa" checked={settings.emp_view_caixa} onChange={(v) => set("emp_view_caixa", v)} />
              <ToggleRow title="Funcionário comum acessar relatórios" desc="Permite ao funcionário comum acessar os relatórios" checked={settings.emp_view_reports} onChange={(v) => set("emp_view_reports", v)} />
              <ToggleRow title="Funcionário não visualizar número de saídas" desc="Permite omitir do funcionário comum o número de veículos que já saíram até o momento" checked={settings.emp_hide_exit_count} onChange={(v) => set("emp_hide_exit_count", v)} />
              <ToggleRow title="Funcionário comum acessar histórico" desc="Permite ao funcionário comum acessar o histórico. Para isso é preciso que o funcionário tenha acesso ao caixa" checked={settings.emp_view_history} onChange={(v) => set("emp_view_history", v)} />
              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium text-destructive">Evitar acesso ao histórico diário</h3>
                  <p className="text-sm text-muted-foreground">Bloqueia o acesso do funcionário comum ao histórico diário</p>
                </div>
                <Switch checked={settings.block_daily_history} onCheckedChange={(v) => set("block_daily_history", v)} />
              </div>
              <ToggleRow title="Funcionário comum cancelar entrada" desc="Permite ao funcionário comum cancelar a entrada de veículos no pátio" checked={settings.emp_cancel_entry} onChange={(v) => set("emp_cancel_entry", v)} />
              <ToggleRow title="Funcionário comum cadastrar mensalista" desc="Permite ao funcionário comum cadastrar mensalistas" checked={settings.emp_register_monthly} onChange={(v) => set("emp_register_monthly", v)} />
            </div>
          </section>

          <Separator />

          {/* Numbering, damage, observations */}
          <section className="space-y-6 pb-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 pr-4">
                <h2 className="text-lg font-bold">Habilitar numeração sequencial</h2>
                <p className="text-sm text-muted-foreground">Informe o número inicial no campo ao lado e habilite o recurso em seguida</p>
              </div>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  value={seqStart}
                  onChange={(e) => setSeqStart(parseInt(e.target.value) || 0)}
                  onBlur={() => set("sequential_numbering_start", seqStart)}
                  className="w-24 h-9 text-center"
                />
                <Switch checked={settings.sequential_numbering_enabled} onCheckedChange={(v) => set("sequential_numbering_enabled", v)} />
              </div>
            </div>

            <div className="space-y-4">
              <ToggleRow title="Habilitar registro de avarias" desc="Permite habilitar espaço para registro de avarias" titleClass="text-lg font-bold" checked={settings.damage_registration_enabled} onChange={(v) => set("damage_registration_enabled", v)} />
              <RadioGroup value={settings.damage_registration_mode} onValueChange={(v) => set("damage_registration_mode", v)} className="flex flex-col gap-3 pl-1">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="completo" id="avaria-completo" />
                  <Label htmlFor="avaria-completo" className="font-medium">Completo</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="simplificado" id="avaria-simplificado" />
                  <Label htmlFor="avaria-simplificado" className="font-medium">Simplificado</Label>
                </div>
              </RadioGroup>
            </div>

            <ToggleRow title="Tirar foto de avarias" desc="Habilita espaço para tirar fotos de avarias" titleClass="text-lg font-bold" checked={settings.damage_photo_enabled} onChange={(v) => set("damage_photo_enabled", v)} />
            <ToggleRow title="Habilitar campo Observações" desc="Permite habilitar o campo para adicionar observações" titleClass="text-lg font-bold" checked={settings.observations_enabled} onChange={(v) => set("observations_enabled", v)} />
            <ToggleRow title="Funcionário atualizar observações" desc="Permite ao funcionário atualizar as observações após a entrada do veículo" titleClass="text-[15px] font-bold" checked={settings.emp_update_observations} onChange={(v) => set("emp_update_observations", v)} />
            <ToggleRow title="Exibir observações no pátio" desc="Permite exibir as observações do veículo na tela que apresenta os veículos que estão no pátio" titleClass="text-lg font-bold" checked={settings.show_observations_in_patio} onChange={(v) => set("show_observations_in_patio", v)} />
            <ToggleRow title="Reconhecer placa com uma foto" desc="Habilita recurso para reconhecimento de placa" titleClass="text-lg font-bold" checked={settings.plate_recognition} onChange={(v) => set("plate_recognition", v)} />
          </section>

          <Separator />

          <section className="space-y-6">
            <ToggleRow title="Permanecer na tela de cadastro" desc="Continuar na tela de cadastro após cadastrar veículo" titleClass="text-[15px] font-bold" checked={settings.stay_on_entry_screen} onChange={(v) => set("stay_on_entry_screen", v)} />
            <ToggleRow title="Impressão do ticket de saída" desc="Permite desabilitar por padrão a impressão do comprovante de pagamento" titleClass="text-[15px] font-bold" checked={settings.disable_exit_print} onChange={(v) => set("disable_exit_print", v)} />
          </section>

          <Separator />

          {/* PIX key */}
          <section className="space-y-4">
            <div className="space-y-4">
              <div className="flex gap-2">
                <Input value={pixKey} onChange={(e) => setPixKey(e.target.value)} className="h-12 text-lg font-medium" placeholder="Chave PIX" />
                <Button className="h-12 px-6 font-bold bg-primary hover:bg-primary/90" onClick={() => save({ pix_key: pixKey }, "Chave PIX atualizada!")}>ATUALIZAR</Button>
              </div>
              <RadioGroup value={settings.pix_key_type ?? "cpf-cnpj"} onValueChange={(v) => set("pix_key_type", v)} className="flex flex-col gap-3">
                <div className="flex items-center space-x-2"><RadioGroupItem value="cpf-cnpj" id="pix-cpf" /><Label htmlFor="pix-cpf" className="font-medium">CPF/CNPJ</Label></div>
                <div className="flex items-center space-x-2"><RadioGroupItem value="phone" id="pix-phone" /><Label htmlFor="pix-phone" className="font-medium">Telefone</Label></div>
                <div className="flex items-center space-x-2"><RadioGroupItem value="email" id="pix-email" /><Label htmlFor="pix-email" className="font-medium">E-mail</Label></div>
                <div className="flex items-center space-x-2"><RadioGroupItem value="random" id="pix-random" /><Label htmlFor="pix-random" className="font-medium">Aleatória</Label></div>
              </RadioGroup>
            </div>
          </section>

          <Separator />

          {/* PIX QR Code */}
          <section className="space-y-4">
            <h2 className="text-lg font-bold">QR Code</h2>
            <div className="space-y-3">
              <div className="flex gap-2">
                <Input value={qrCode} onChange={(e) => setQrCode(e.target.value)} placeholder="Código QR Code" className="h-12 text-lg font-medium" />
                <Button className="h-12 px-6 font-bold bg-primary hover:bg-primary/90 uppercase" onClick={() => save({ qr_code_value: qrCode }, "QR Code atualizado!")}>ATUALIZAR</Button>
              </div>
              <p className="text-sm text-muted-foreground leading-snug italic">
                Informe o código para gerar o QR Code de pagamento via PIX a ser apresentado ao cliente
              </p>
            </div>
          </section>

          <Separator />

          {/* Numbered prisms */}
          <section className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex-1 pr-4">
                <h2 className="text-lg font-bold">Habilitar prismas numerados</h2>
                <p className="text-sm text-muted-foreground leading-snug mt-1">
                  Informe o número de prismas e então habilite esta opção
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Input
                  type="number"
                  value={prismsCount}
                  onChange={(e) => setPrismsCount(parseInt(e.target.value) || 0)}
                  onBlur={() => set("numbered_prisms_count", prismsCount)}
                  className="w-16 h-9 text-center"
                />
                <Switch checked={settings.numbered_prisms_enabled} onCheckedChange={(v) => set("numbered_prisms_enabled", v)} />
              </div>
            </div>
            <Separator />
          </section>

          {/* Values, billing, customer data */}
          <section className="space-y-6 pb-10">
            <h2 className="text-lg font-bold">Valores, histórico e dados do cliente</h2>
            <div className="space-y-6">
              <ToggleRow title="Valor menor do que o cobrado" desc="Permite receber valor menor do que o cobrado" checked={settings.allow_lower_amount} onChange={(v) => set("allow_lower_amount", v)} />
              <ToggleRow title="Funcionário receber valor menor" desc="Permite ao funcionário comum receber valor menor do que o cobrado" checked={settings.emp_allow_lower_amount} onChange={(v) => set("emp_allow_lower_amount", v)} />
              <ToggleRow title="Histórico de acessos do ano" desc="Permite consultar o histórico de acessos dos veículos por placa" checked={settings.yearly_access_history} onChange={(v) => set("yearly_access_history", v)} />
              <ToggleRow title="Não informar valor recebido" desc="Desativa a necessidade de informar o valor recebido" checked={settings.skip_received_amount} onChange={(v) => set("skip_received_amount", v)} />
              <ToggleRow title="Alterar forma de cobrança na saída" desc="Possibilita alterar a forma de cobrança na saída" checked={settings.change_charge_method_on_exit} onChange={(v) => set("change_charge_method_on_exit", v)} />
              <ToggleRow title="Informar modelo e cor do veículo" desc="Permite informar o modelo e a cor do veículo na entrada" checked={settings.ask_model_color} onChange={(v) => set("ask_model_color", v)} />
              <ToggleRow title="Exibir nome e telefone do cliente" desc="Exibir dados do cliente na tela de saída" checked={settings.show_customer_info} onChange={(v) => set("show_customer_info", v)} />
              <ToggleRow title="Exibir funcionário de entrada" desc="Exibir nome do funcionário de entrada na tela de saída" checked={settings.show_entry_employee} onChange={(v) => set("show_entry_employee", v)} />
            </div>
          </section>

          <Separator />

          {/* Admin delete */}
          <section className="space-y-4">
            <ToggleRow title="Administrador excluir veículo" desc="Permite ao administrador excluir veículos do caixa/histórico" titleClass="text-lg font-bold" checked={settings.admin_delete_vehicle} onChange={(v) => set("admin_delete_vehicle", v)} />
            <RadioGroup value={settings.admin_delete_scope} onValueChange={(v) => set("admin_delete_scope", v)} className="flex flex-col gap-3 pl-1">
              <div className="flex items-center space-x-2"><RadioGroupItem value="only-owners" id="del-owners" /><Label htmlFor="del-owners" className="font-medium">Apenas proprietário(s)</Label></div>
              <div className="flex items-center space-x-2"><RadioGroupItem value="any-admin" id="del-any-admin" /><Label htmlFor="del-any-admin" className="font-medium">Qualquer administrador</Label></div>
            </RadioGroup>
          </section>

          <Separator />

          {/* Printing */}
          <section className="space-y-6 pb-10">
            <h2 className="text-2xl font-bold text-foreground">Impressão</h2>
            <div className="space-y-6">
              <ToggleRow title="Imprimir foto do veículo no ticket" desc="Permite imprimir a foto do veículo no ticket de entrada" checked={settings.print_vehicle_photo} onChange={(v) => set("print_vehicle_photo", v)} />
              <ToggleRow title="Imprimir 2ª via do recibo de saída" desc="Pergunta se é necessário imprimir 2ª via do recibo de saída" checked={settings.print_exit_2nd_copy} onChange={(v) => set("print_exit_2nd_copy", v)} />
              <ToggleRow title="Endereço no recibo" desc="Permite imprimir o endereço nos recibos de entrada e saída" checked={settings.print_address} onChange={(v) => set("print_address", v)} />
              <ToggleRow title="Imprimir n.º de controle no ticket" desc="Habilita a impressão do número de controle no ticket de entrada" checked={settings.print_control_number_ticket} onChange={(v) => set("print_control_number_ticket", v)} />
              <ToggleRow title="Imprimir n.º de controle no comprovante" desc="Habilita a impressão do número de controle no comprovante de pagamento" checked={settings.print_control_number_receipt} onChange={(v) => set("print_control_number_receipt", v)} />
              <ToggleRow title="Imprimir nome cliente no comprovante" desc="Habilita a impressão do nome do cliente no comprovante de pagamento" checked={settings.print_customer_name} onChange={(v) => set("print_customer_name", v)} />
              <ToggleRow title="Imprimir forma de cobrança/convênio" desc="Habilita a impressão da forma de cobrança e convênio no comprovante" checked={settings.print_charge_method} onChange={(v) => set("print_charge_method", v)} />
              <ToggleRow title="Não imprimir QR Code" desc="Desativa a impressão do QR Code no ticket de entrada" checked={settings.print_disable_qr} onChange={(v) => set("print_disable_qr", v)} />
              <ToggleRow title="Não imprimir a tolerância" desc="Desativa a impressão do tempo de tolerância no ticket de entrada" checked={settings.print_disable_tolerance} onChange={(v) => set("print_disable_tolerance", v)} />
              <ToggleRow title="Tamanho da fonte: modelo do veículo" desc="Aumenta o tamanho da fonte do modelo do veículo no ticket" checked={settings.print_large_model_font} onChange={(v) => set("print_large_model_font", v)} />
              <ToggleRow title="Imprimir avarias no comprovante" desc="Habilita a impressão do registro de avarias no comprovante" checked={settings.print_damages} onChange={(v) => set("print_damages", v)} />
              <ToggleRow title="Adicionar CPF/CNPJ do cliente" desc="Permite adicionar o CPF ou CNPJ do cliente no comprovante" checked={settings.print_cpf_cnpj} onChange={(v) => set("print_cpf_cnpj", v)} />
            </div>
          </section>

          <Separator />

          {/* Business info */}
          <section className="space-y-8 pb-10">
            <div className="space-y-3">
              <Label className="text-lg font-bold">Endereço:</Label>
              <div className="flex gap-2">
                <Input value={address} onChange={(e) => setAddress(e.target.value)} className="h-12 text-lg font-medium" />
                <Button className="h-12 px-6 font-bold bg-primary hover:bg-primary/90 uppercase" onClick={() => save({ business_address: address }, "Endereço atualizado!")}>ATUALIZAR</Button>
              </div>
            </div>

            <div className="space-y-4">
              <Label className="text-lg font-bold">Telefone:</Label>
              <div className="flex gap-2">
                <Input value={phone} onChange={(e) => setPhone(e.target.value)} className="h-12 text-lg font-medium" />
                <Button className="h-12 px-6 font-bold bg-primary hover:bg-primary/90 uppercase" onClick={() => save({ business_phone: phone }, "Telefone atualizado!")}>ATUALIZAR</Button>
              </div>
              <RadioGroup value={settings.business_phone_type ?? "whatsapp"} onValueChange={(v) => set("business_phone_type", v)} className="flex flex-row gap-6 mt-2">
                <div className="flex items-center space-x-2"><RadioGroupItem value="phone" id="info-phone" /><Label htmlFor="info-phone" className="font-medium">Telefone</Label></div>
                <div className="flex items-center space-x-2"><RadioGroupItem value="whatsapp" id="info-whatsapp" /><Label htmlFor="info-whatsapp" className="font-medium">WhatsApp</Label></div>
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label className="text-lg font-bold">CNPJ:</Label>
              <div className="flex gap-2">
                <Input value={cnpj} onChange={(e) => setCnpj(e.target.value)} className="h-12 text-lg font-medium" />
                <Button className="h-12 px-6 font-bold bg-primary hover:bg-primary/90 uppercase" onClick={() => save({ business_cnpj: cnpj }, "CNPJ atualizado!")}>ATUALIZAR</Button>
              </div>
            </div>

            <div className="space-y-3">
              <Label className="text-lg font-bold">Texto livre (recibo entrada):</Label>
              <textarea
                value={receiptEntryText}
                onChange={(e) => setReceiptEntryText(e.target.value)}
                className="w-full min-h-[120px] p-3 rounded-md border border-input bg-background text-sm font-mono"
              />
              <Button className="w-full h-12 font-bold bg-primary hover:bg-primary/90 uppercase" onClick={() => save({ receipt_entry_text: receiptEntryText }, "Texto atualizado!")}>ATUALIZAR</Button>
            </div>

            <div className="space-y-3">
              <Label className="text-lg font-bold">Texto boas-vindas:</Label>
              <div className="flex gap-2">
                <Input value={welcomeText} onChange={(e) => setWelcomeText(e.target.value)} className="h-12 text-lg font-medium" />
                <Button className="h-12 px-6 font-bold bg-primary hover:bg-primary/90 uppercase" onClick={() => save({ welcome_text: welcomeText }, "Texto atualizado!")}>ATUALIZAR</Button>
              </div>
            </div>

            <div className="space-y-3">
              <Label className="text-lg font-bold">Texto comprovante:</Label>
              <textarea
                value={receiptFooterText}
                onChange={(e) => setReceiptFooterText(e.target.value)}
                className="w-full min-h-[100px] p-3 rounded-md border border-input bg-background text-sm font-mono"
              />
              <Button className="w-full h-12 font-bold bg-primary hover:bg-primary/90 uppercase" onClick={() => save({ receipt_footer_text: receiptFooterText }, "Texto atualizado!")}>ATUALIZAR</Button>
            </div>
          </section>
        </div>
      </ScrollArea>
    </div>
  );
}
