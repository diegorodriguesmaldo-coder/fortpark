import { useState, useEffect } from "react";
import { ArrowLeft, Plus, Pencil, Trash2, Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface PricingRule {
  id: string;
  category: string;
  charge_type: string;
  description: string | null;
  first_hour_price: number;
  additional_hour_price: number;
  daily_max_price: number | null;
  overnight_price: number | null;
  monthly_price: number | null;
  start_time: string | null;
  end_time: string | null;
  is_active: boolean;
}

const categoryLabels: Record<string, string> = {
  pequeno: "Pequeno (Carro)",
  medio: "Médio (SUV/Pickup)",
  grande: "Grande (Van/Caminhão)",
  moto: "Moto",
};

const chargeTypeLabels: Record<string, string> = {
  rotativo: "Rotativo",
  diaria: "Diária",
  meia_diaria: "Meia Diária",
};

const emptyRule = {
  category: "pequeno",
  charge_type: "rotativo",
  description: "",
  first_hour_price: 0,
  additional_hour_price: 0,
  daily_max_price: 0,
  start_time: "08:00",
  end_time: "18:00",
};

interface PricingPageProps {
  onBack: () => void;
}

export default function PricingPage({ onBack }: PricingPageProps) {
  const [rules, setRules] = useState<PricingRule[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyRule);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchRules = async () => {
    const { data, error } = await supabase
      .from("pricing_rules")
      .select("*")
      .order("category");
    if (!error) setRules(data as PricingRule[]);
    setLoading(false);
  };

  useEffect(() => { fetchRules(); }, []);

  const isDiaria = form.charge_type === "diaria";

  const handleSave = async () => {
    const payload = {
      category: form.category,
      charge_type: form.charge_type,
      description: form.description || null,
      first_hour_price: isDiaria ? 0 : form.first_hour_price,
      additional_hour_price: isDiaria ? 0 : form.additional_hour_price,
      daily_max_price: form.daily_max_price,
      start_time: isDiaria ? form.start_time : null,
      end_time: isDiaria ? form.end_time : null,
    };

    if (editingId) {
      const { error } = await supabase.from("pricing_rules").update(payload).eq("id", editingId);
      if (error) { toast.error("Erro ao atualizar"); return; }
      toast.success("Regra atualizada!");
    } else {
      const { error } = await supabase.from("pricing_rules").insert(payload);
      if (error) { toast.error("Erro ao criar"); return; }
      toast.success("Regra criada!");
    }
    setDialogOpen(false);
    setEditingId(null);
    setForm(emptyRule);
    fetchRules();
  };

  const handleEdit = (rule: PricingRule) => {
    setEditingId(rule.id);
    setForm({
      category: rule.category,
      charge_type: rule.charge_type || "rotativo",
      description: rule.description || "",
      first_hour_price: rule.first_hour_price,
      additional_hour_price: rule.additional_hour_price,
      daily_max_price: rule.daily_max_price ?? 0,
      start_time: rule.start_time || "08:00",
      end_time: rule.end_time || "18:00",
    });
    setDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    const { error } = await supabase.from("pricing_rules").delete().eq("id", deleteId);
    if (error) { toast.error("Erro ao excluir"); return; }
    toast.success("Regra excluída!");
    setDeleteId(null);
    fetchRules();
  };

  const formatCurrency = (v: number) => `R$ ${v.toFixed(2).replace(".", ",")}`;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-destructive text-destructive-foreground">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={onBack} className="text-destructive-foreground hover:bg-destructive/80">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-xl font-bold">Cobrança e Preços</h1>
          </div>
          <Button variant="ghost" size="icon" className="text-destructive-foreground hover:bg-destructive/80" onClick={() => { setEditingId(null); setForm(emptyRule); setDialogOpen(true); }}>
            <Plus className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center py-16 text-muted-foreground">Carregando...</div>
        ) : rules.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-muted-foreground gap-2">
            <p>Nenhuma regra de preço cadastrada</p>
            <Button variant="destructive" onClick={() => { setEditingId(null); setForm(emptyRule); setDialogOpen(true); }}>
              <Plus className="h-4 w-4 mr-2" /> Adicionar Regra
            </Button>
          </div>
        ) : (
          rules.map((rule) => (
            <div key={rule.id} className="border-b border-border px-4 py-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-base font-bold text-foreground">{categoryLabels[rule.category] || rule.category}</p>
                  <p className="text-xs font-semibold text-primary">{chargeTypeLabels[rule.charge_type] || rule.charge_type}</p>
                  {rule.description && <p className="text-sm text-muted-foreground">{rule.description}</p>}
                  <div className="mt-1 space-y-0.5 text-sm text-muted-foreground">
                    {rule.charge_type !== "diaria" ? (
                      <>
                        <p>1ª Hora: <span className="font-bold text-foreground">{formatCurrency(rule.first_hour_price)}</span></p>
                        <p>Hora Adicional: <span className="font-bold text-foreground">{formatCurrency(rule.additional_hour_price)}</span></p>
                        {(rule.daily_max_price ?? 0) > 0 && <p>Diária Máx: <span className="font-bold text-foreground">{formatCurrency(rule.daily_max_price!)}</span></p>}
                      </>
                    ) : (
                      <p>Valor Diária: <span className="font-bold text-foreground">{formatCurrency(rule.daily_max_price || 0)}</span></p>
                    )}
                  </div>
                </div>
                <div className="flex gap-1 shrink-0">
                  <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => handleEdit(rule)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-9 w-9 text-destructive" onClick={() => setDeleteId(rule.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Form Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-sm max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingId ? "Editar Regra" : "Nova Regra de Preço"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label>Tipo de Cobrança</Label>
              <Select value={form.charge_type} onValueChange={(v) => setForm({ ...form, charge_type: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.entries(chargeTypeLabels).map(([k, v]) => (
                    <SelectItem key={k} value={k}>{v}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Categoria</Label>
              <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.entries(categoryLabels).map(([k, v]) => (
                    <SelectItem key={k} value={k}>{v}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Valor (R$)</Label>
              <Input type="number" step="0.01" value={form.daily_max_price} onChange={(e) => setForm({ ...form, daily_max_price: parseFloat(e.target.value) || 0 })} />
            </div>
            {!isDiaria && (
              <>
                <div>
                  <Label>1ª Hora (R$)</Label>
                  <Input type="number" step="0.01" value={form.first_hour_price} onChange={(e) => setForm({ ...form, first_hour_price: parseFloat(e.target.value) || 0 })} />
                </div>
                <div>
                  <Label>Hora Adicional (R$)</Label>
                  <Input type="number" step="0.01" value={form.additional_hour_price} onChange={(e) => setForm({ ...form, additional_hour_price: parseFloat(e.target.value) || 0 })} />
                </div>
                <div>
                  <Label>Diária Máxima (R$)</Label>
                  <Input type="number" step="0.01" value={form.daily_max_price} onChange={(e) => setForm({ ...form, daily_max_price: parseFloat(e.target.value) || 0 })} />
                </div>
              </>
            )}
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
            <DialogTitle className="text-destructive flex items-center gap-2">
              <Trash2 className="h-5 w-5" /> Excluir Regra
            </DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">Tem certeza que deseja excluir esta regra de preço?</p>
          <DialogFooter className="flex flex-row justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setDeleteId(null)}>CANCELAR</Button>
            <Button variant="destructive" onClick={handleDelete}>EXCLUIR</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
