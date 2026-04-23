import { ArrowLeft, Check, Camera, QrCode, Clock, MessageSquare, Building2, Upload, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useSettings } from "@/hooks/use-settings";
import { useRef, useState, useEffect } from "react";

interface SettingsPageProps {
  onBack: () => void;
}

export default function SettingsPage({ onBack }: SettingsPageProps) {
  const { settings, uploadLogo, updateSettings, isUpdating } = useSettings();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [parkingName, setParkingName] = useState("");

  useEffect(() => {
    if (settings?.parking_name) {
      setParkingName(settings.parking_name);
    }
  }, [settings]);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      uploadLogo(file);
    }
  };

  const handleUpdateName = () => {
    if (parkingName.trim()) {
      updateSettings({ parking_name: parkingName.trim() });
    }
  };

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
          {/* Logo Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">Definir logotipo</h2>
                <p className="text-sm text-muted-foreground">Configurar imagem</p>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  accept="image/*"
                  onChange={handleLogoUpload}
                />
                <div 
                  className="h-12 w-12 bg-muted rounded-md flex items-center justify-center overflow-hidden border cursor-pointer hover:bg-muted/80 transition-colors"
                  onClick={() => fileInputRef.current?.click()}
                >
                  {settings?.logo_url ? (
                    <img src={settings.logo_url} alt="Logo" className="w-full h-full object-contain" />
                  ) : (
                    <span className="text-[10px] font-bold text-center leading-tight">
                      {isUpdating ? <Loader2 className="h-4 w-4 animate-spin" /> : "SEM LOGO"}
                    </span>
                  )}
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="font-bold"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUpdating}
                >
                  {isUpdating ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                  {settings?.logo_url ? "ALTERAR" : "DEFINIR"}
                </Button>
              </div>
            </div>
            <Separator />
          </section>

          {/* Cashier Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex-1 pr-4">
                <h2 className="text-lg font-bold">Abertura/Fechamento de caixa</h2>
                <p className="text-sm text-muted-foreground leading-snug">
                  Habilita a abertura/fechamento do caixa no início/final do expediente
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center gap-2 mt-2">
              <Checkbox id="admin-only-cashier" />
              <Label htmlFor="admin-only-cashier" className="text-sm font-medium cursor-pointer">
                Apenas administradores podem abrir/fechar o caixa
              </Label>
            </div>
            <Separator />
          </section>

          {/* Car Photo Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex-1 pr-4">
                <h2 className="text-lg font-bold">Foto do carro na entrada</h2>
                <p className="text-sm text-muted-foreground">Habilita opção para tirar foto do carro na entrada</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
          </section>

          {/* Fixed QR Code Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex-1 pr-4">
                <h2 className="text-lg font-bold">Cartão QR Code fixo</h2>
                <p className="text-sm text-muted-foreground leading-snug">
                  Habilita o uso de cartão QR Code, não sendo necessário o uso de impressora
                </p>
              </div>
              <Switch />
            </div>
            <Separator />
          </section>

          {/* Pay Later Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex-1 pr-4">
                <h2 className="text-lg font-bold">Receber pagamento depois</h2>
                <p className="text-sm text-muted-foreground">Habilita opção que permite o pagamento outro dia</p>
              </div>
              <Switch />
            </div>
            <Separator />
          </section>

          {/* Parking Name Section */}
          <section className="space-y-4">
            <div className="space-y-2">
              <div className="flex gap-2">
                <Input 
                  value={parkingName} 
                  onChange={(e) => setParkingName(e.target.value)}
                  className="h-12 text-lg font-medium" 
                />
                <Button 
                  className="h-12 px-6 font-bold bg-primary hover:bg-primary/90"
                  onClick={handleUpdateName}
                  disabled={isUpdating}
                >
                  {isUpdating ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : "ATUALIZAR"}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground italic font-medium">
                * Atualizar nome do estacionamento. Cuidado com nomes muito longos
              </p>
            </div>
            <Separator />
          </section>


          {/* WhatsApp Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex-1 pr-4">
                <h2 className="text-lg font-bold">Enviar tickets por WhatsApp</h2>
                <p className="text-sm text-muted-foreground">Permite enviar ticket de entrada e comprovante de pagamento por WhatsApp</p>
              </div>
              <Switch defaultChecked />
            </div>
            <RadioGroup defaultValue="business" className="mt-4 flex flex-col gap-3">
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

          {/* Employee Permissions Section */}
          <section className="space-y-6">
            <h2 className="text-lg font-bold">Permissões de funcionários + histórico</h2>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Funcionário alterar forma de pagamento</h3>
                  <p className="text-sm text-muted-foreground">Permite ao funcionário comum alterar a forma de pagamento após a saída ter sido registrada</p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Funcionário comum ver caixa</h3>
                  <p className="text-sm text-muted-foreground">Permite ao funcionário comum visualizar o caixa</p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Funcionário comum acessar relatórios</h3>
                  <p className="text-sm text-muted-foreground">Permite ao funcionário comum acessar os relatórios</p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Funcionário não visualizar número de saídas</h3>
                  <p className="text-sm text-muted-foreground">Permite omitir do funcionário comum o número de veículos que já saíram até o momento</p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Funcionário comum acessar histórico</h3>
                  <p className="text-sm text-muted-foreground text-[13px]">Permite ao funcionário comum acessar o histórico. Para isso é preciso que o funcionário tenha acesso ao caixa</p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium text-destructive">Evitar acesso ao histórico diário</h3>
                  <p className="text-sm text-muted-foreground">Bloqueia o acesso do funcionário comum ao histórico diário, disponível ao clicar sobre o número de veículos que já saíram na tela principal</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Funcionário comum cancelar entrada</h3>
                  <p className="text-sm text-muted-foreground">Permite ao funcionário comum cancelar a entrada de veículos no pátio</p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Funcionário comum cadastrar mensalista</h3>
                  <p className="text-sm text-muted-foreground">Permite ao funcionário comum cadastrar mensalistas</p>
                </div>
                <Switch />
              </div>
            </div>
          </section>

          <Separator />

          {/* Numbering, Damage and Observations Section */}
          <section className="space-y-6 pb-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 pr-4">
                <h2 className="text-lg font-bold">Habilitar numeração sequencial</h2>
                <p className="text-sm text-muted-foreground">Informe o número inicial no campo ao lado e habilite o recurso em seguida</p>
              </div>
              <div className="flex items-center gap-2">
                <Input defaultValue="22896" className="w-24 h-9 text-center" />
                <Switch defaultChecked />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h2 className="text-lg font-bold">Habilitar registro de avarias</h2>
                  <p className="text-sm text-muted-foreground">Permite habilitar espaço para registro de avarias</p>
                </div>
                <Switch />
              </div>
              <RadioGroup defaultValue="completo" className="flex flex-col gap-3 pl-1">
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

            <div className="flex items-center justify-between">
              <div className="flex-1 pr-4">
                <h2 className="text-lg font-bold">Tirar foto de avarias</h2>
                <p className="text-sm text-muted-foreground">Habilita espaço para tirar fotos de avarias</p>
              </div>
              <Switch />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex-1 pr-4">
                <h2 className="text-lg font-bold">Habilitar campo Observações</h2>
                <p className="text-sm text-muted-foreground">Permite habilitar o campo para adicionar observações</p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex-1 pr-4">
                <h2 className="text-lg font-bold text-[15px]">Funcionário atualizar observações</h2>
                <p className="text-sm text-muted-foreground">Permite ao funcionário atualizar as observações após a entrada do veículo</p>
              </div>
              <Switch />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex-1 pr-4">
                <h2 className="text-lg font-bold">Exibir observações no pátio</h2>
                <p className="text-sm text-muted-foreground">Permite exibir as observações do veículo na tela que apresenta os veículos que estão no pátio</p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex-1 pr-4">
                <h2 className="text-lg font-bold">Reconhecer placa com uma foto</h2>
                <p className="text-sm text-muted-foreground">Habilita recurso para reconhecimento de placa</p>
              </div>
              <Switch defaultChecked />
            </div>
          </section>

          <Separator />

          {/* Registration and Printing Options */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 pr-4">
                <h2 className="text-lg font-bold text-[15px]">Permanecer na tela de cadastro</h2>
                <p className="text-sm text-muted-foreground leading-snug">
                  Continuar na tela de cadastro após cadastrar veículo
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex-1 pr-4">
                <h2 className="text-lg font-bold text-[15px]">Impressão do ticket de saída</h2>
                <p className="text-sm text-muted-foreground leading-snug">
                  Permite desabilitar por padrão a impressão do comprovante de pagamento
                </p>
              </div>
              <Switch />
            </div>
          </section>

          <Separator />

          {/* PIX Key Section */}
          <section className="space-y-4">
            <div className="space-y-4">
              <div className="flex gap-2">
                <Input 
                  value={settings?.pix_key || ""} 
                  onChange={(e) => updateSettings({ pix_key: e.target.value })}
                  className="h-12 text-lg font-medium" 
                  placeholder="Chave PIX"
                />
                <Button className="h-12 px-6 font-bold bg-primary hover:bg-primary/90">ATUALIZAR</Button>
              </div>
              
              <RadioGroup 
                value={settings?.pix_key_type || "cpf-cnpj"} 
                onValueChange={(v) => updateSettings({ pix_key_type: v })}
                className="flex flex-col gap-3"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="cpf-cnpj" id="pix-cpf" />
                  <Label htmlFor="pix-cpf" className="font-medium">CPF/CNPJ</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="phone" id="pix-phone" />
                  <Label htmlFor="pix-phone" className="font-medium">Telefone</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="email" id="pix-email" />
                  <Label htmlFor="pix-email" className="font-medium">E-mail</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="random" id="pix-random" />
                  <Label htmlFor="pix-random" className="font-medium">Aleatória</Label>
                </div>
              </RadioGroup>
            </div>
          </section>

          <Separator />

          {/* PIX QR Code Section */}
          <section className="space-y-4">
            <h2 className="text-lg font-bold">QR Code</h2>
            <div className="space-y-3">
              <div className="flex gap-2">
                <Input defaultValue="QR Code" className="h-12 text-lg font-medium" />
                <Button className="h-12 px-6 font-bold bg-primary hover:bg-primary/90 uppercase">ATUALIZAR</Button>
              </div>
              <p className="text-sm text-muted-foreground leading-snug italic">
                Informe o código para gerar o QR Code de pagamento via PIX a ser apresentado ao cliente
              </p>
            </div>
          </section>


          <Separator />

          {/* Numbered Prisms Section */}
          <section className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex-1 pr-4">
                <h2 className="text-lg font-bold">Habilitar prismas numerados</h2>
                <p className="text-sm text-muted-foreground leading-snug mt-1">
                  Informe o número de prismas e então habilite esta opção. Para atualizar esse número, desabilite a opção, informe o novo número e então a habilite novamente
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Input defaultValue="0" className="w-16 h-9 text-center" />
                <Switch />
              </div>
            </div>
            <Separator />
          </section>

          {/* Values, Billing and Customer Data Section */}
          <section className="space-y-6 pb-10">
            <h2 className="text-lg font-bold">Valores, histórico e dados do cliente</h2>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Valor menor do que o cobrado</h3>
                  <p className="text-sm text-muted-foreground">Permite receber valor menor do que o cobrado</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Funcionário receber valor menor</h3>
                  <p className="text-sm text-muted-foreground">Permite ao funcionário comum receber valor menor do que o cobrado</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Histórico de acessos do ano</h3>
                  <p className="text-sm text-muted-foreground">Permite consultar o histórico de acessos dos veículos por placa</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Não informar valor recebido</h3>
                  <p className="text-sm text-muted-foreground">Desativa a necessidade de informar o valor recebido</p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Alterar forma de cobrança na saída</h3>
                  <p className="text-sm text-muted-foreground">Possibilita alterar a forma de cobrança na saída</p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Informar modelo e cor do veículo</h3>
                  <p className="text-sm text-muted-foreground">Permite informar o modelo e a cor do veículo na entrada</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Exibir nome e telefone do cliente</h3>
                  <p className="text-sm text-muted-foreground">Exibir dados do cliente na tela de saída</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Exibir funcionário de entrada</h3>
                  <p className="text-sm text-muted-foreground">Exibir nome do funcionário de entrada na tela de saída</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </section>

          <Separator />

          {/* Admin Delete Vehicle Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex-1 pr-4">
                <h2 className="text-lg font-bold">Administrador excluir veículo</h2>
                <p className="text-sm text-muted-foreground">Permite ao administrador excluir veículos do caixa/histórico</p>
              </div>
              <Switch defaultChecked />
            </div>
            <RadioGroup defaultValue="any-admin" className="flex flex-col gap-3 pl-1">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="only-owners" id="del-owners" />
                <Label htmlFor="del-owners" className="font-medium">Apenas proprietário(s)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="any-admin" id="del-any-admin" />
                <Label htmlFor="del-any-admin" className="font-medium">Qualquer administrador</Label>
              </div>
            </RadioGroup>
          </section>

          <Separator />

          {/* Printing Section */}
          <section className="space-y-6 pb-10">
            <h2 className="text-2xl font-bold text-foreground">Impressão</h2>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Imprimir foto do veículo no ticket</h3>
                  <p className="text-sm text-muted-foreground">Permite imprimir a foto do veículo no ticket de entrada</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Imprimir 2ª via do recibo de saída</h3>
                  <p className="text-sm text-muted-foreground">Pergunta se é necessário imprimir 2ª via do recibo de saída</p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Endereço no recibo</h3>
                  <p className="text-sm text-muted-foreground">Permite imprimir o endereço nos recibos de entrada e saída</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Imprimir n.º de controle no ticket</h3>
                  <p className="text-sm text-muted-foreground">Habilita a impressão do número de controle no ticket de entrada</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Imprimir n.º de controle no comprovante</h3>
                  <p className="text-sm text-muted-foreground">Habilita a impressão do número de controle no comprovante de pagamento</p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Imprimir nome cliente no comprovante</h3>
                  <p className="text-sm text-muted-foreground">Habilita a impressão do nome do cliente no comprovante de pagamento</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Imprimir forma de cobrança/convênio</h3>
                  <p className="text-sm text-muted-foreground">Habilita a impressão da forma de cobrança e convênio no comprovante</p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Não imprimir QR Code</h3>
                  <p className="text-sm text-muted-foreground">Desativa a impressão do QR Code no ticket de entrada</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Não imprimir a tolerância</h3>
                  <p className="text-sm text-muted-foreground">Desativa a impressão do tempo de tolerância no ticket de entrada</p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Tamanho da fonte: modelo do veículo</h3>
                  <p className="text-sm text-muted-foreground">Aumenta o tamanho da fonte do modelo do veículo no ticket</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Imprimir avarias no comprovante</h3>
                  <p className="text-sm text-muted-foreground">Habilita a impressão do registro de avarias no comprovante</p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="font-medium">Adicionar CPF/CNPJ do cliente</h3>
                  <p className="text-sm text-muted-foreground">Permite adicionar o CPF ou CNPJ do cliente no comprovante</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </section>

          <Separator />

          {/* Business Info Section */}
          <section className="space-y-8 pb-10">
            <div className="space-y-3">
              <Label className="text-lg font-bold">Endereço:</Label>
              <div className="flex gap-2">
                <Input defaultValue="Av. Nogueira Padilha, 2524" className="h-12 text-lg font-medium" />
                <Button className="h-12 px-6 font-bold bg-primary hover:bg-primary/90 uppercase">ATUALIZAR</Button>
              </div>
            </div>

            <div className="space-y-4">
              <Label className="text-lg font-bold">Telefone:</Label>
              <div className="flex gap-2">
                <Input defaultValue="(15) 99651-7303" className="h-12 text-lg font-medium" />
                <Button className="h-12 px-6 font-bold bg-primary hover:bg-primary/90 uppercase">ATUALIZAR</Button>
              </div>
              <RadioGroup defaultValue="whatsapp" className="flex flex-row gap-6 mt-2">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="phone" id="info-phone" />
                  <Label htmlFor="info-phone" className="font-medium">Telefone</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="whatsapp" id="info-whatsapp" />
                  <Label htmlFor="info-whatsapp" className="font-medium">WhatsApp</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label className="text-lg font-bold">CNPJ:</Label>
              <div className="flex gap-2">
                <Input defaultValue="21078014000106" className="h-12 text-lg font-medium" />
                <Button className="h-12 px-6 font-bold bg-primary hover:bg-primary/90 uppercase">ATUALIZAR</Button>
              </div>
            </div>

            <div className="space-y-3">
              <Label className="text-lg font-bold">Texto livre (recibo entrada):</Label>
              <textarea 
                className="w-full min-h-[120px] p-3 rounded-md border border-input bg-background text-sm font-mono"
                defaultValue={`<<<<<Funcionamento>>>>>
Seg à Sex - 06:30 às 00:00
Sábado - 07:30 às 18:00
Domingo - Fechado`}
              />
              <Button className="w-full h-12 font-bold bg-primary hover:bg-primary/90 uppercase">ATUALIZAR</Button>
            </div>

            <div className="space-y-3">
              <Label className="text-lg font-bold">Texto boas-vindas:</Label>
              <div className="flex gap-2">
                <Input defaultValue=">>>> Bem-vindo(a)! <<<<" className="h-12 text-lg font-medium" />
                <Button className="h-12 px-6 font-bold bg-primary hover:bg-primary/90 uppercase">ATUALIZAR</Button>
              </div>
            </div>

            <div className="space-y-3">
              <Label className="text-lg font-bold">Texto comprovante:</Label>
              <textarea 
                className="w-full min-h-[100px] p-3 rounded-md border border-input bg-background text-sm font-mono"
                defaultValue={`"...Para o homem é impossível, mas para Deus todas as coisas são possíveis".
Mateus 19:26`}
              />
              <Button className="w-full h-12 font-bold bg-primary hover:bg-primary/90 uppercase">ATUALIZAR</Button>
            </div>
          </section>
        </div>
      </ScrollArea>
    </div>
  );
}

