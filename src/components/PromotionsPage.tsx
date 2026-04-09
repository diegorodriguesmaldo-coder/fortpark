import { useState, useEffect } from "react";
import { ArrowLeft, Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Promotion {
  id: string;
  name: string;
  description: string | null;
  discount_percent: number | null;
  discount_value: number | null;
  start_date: string | null;
  end_date: string | null;
  is_active: boolean;
  conditions: string | null;
}

const emptyForm = {
  name: "",
  description: "",
  discount_percent: 0,
  discount_value: 0,
  start_date: "",
  end_date: "",
  conditions: "",
  is_active: true,
};

interface PromotionsPageProps {
  onBack: () => void;
}

export default function PromotionsPage({ onBack }: PromotionsPageProps) {
  const [items, setItems] = useState<Promotion[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchItems = async () => {
    const { data, error } = await supabase.from("promotions").select("*").order("created_at", { ascending: false });
    if (!error) setItems(data as Promotion[]);
    setLoading(false);
  };

  useEffect(() => { fetchItems(); }, []);

  const handleSave = async () => {
    if (!form.name.trim()) { toast.error("Nome é obrigatório"); return; }
    const payload = {
      name: form.name,
      description: form.description || null,
      discount_percent: form.discount_percent,
      discount_value: form.discount_value,
      start_date: form.start_date || null,
      end_date: form.end_date || null,
      conditions: form.conditions || null,
      is_active: form.is_active,
    };

    if (editingId) {
      const { error } = await supabase.from("promotions").update(payload).eq("id", editingId);
      if (error) { toast.error("Erro ao atualizar"); return; }
      toast.success("Promoção atualizada!");
    } else {
      const { error } = await supabase.from("promotions").insert(payload);
      if (error) { toast.error("Erro ao cadastrar"); return; }
      toast.success("Promoção cadastrada!");
    }
    setDialogOpen(false);
    setEditingId(null);
    setForm(emptyForm);
    fetchItems();
  };

  const handleEdit = (p: Promotion) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      description: p.description || "",
      discount_percent: p.discount_percent ?? 0,
      discount_value: p.discount_value ?? 0,
      start_date: p.start_date || "",
      end_date: p.end_date || "",
      conditions: p.conditions || "",
      is_active: p.is_active,
    });
    setDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    const { error } = await supabase.from("promotions").delete().eq("id", deleteId);
    if (error) { toast.error("Erro ao excluir"); return; }
    toast.success("Promoção excluída!");
    setDeleteId(null);
    fetchItems();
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
            <h1 className="text-xl font-bold">Promoções</h1>
          </div>
          <Button variant="ghost" size="icon" className="text-destructive-foreground hover:bg-destructive/80" onClick={() => { setEditingId(null); setForm(emptyForm); setDialogOpen(true); }}>
            <Plus className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center py-16 text-muted-foreground">Carregando...</div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-muted-foreground gap-2">
            <p>Nenhuma promoção cadastrada</p>
            <Button variant="destructive" onClick={() => { setEditingId(null); setForm(emptyForm); setDialogOpen(true); }}>
              <Plus className="h-4 w-4 mr-2" /> Criar Promoção
            </Button>
          </div>
        ) : (
          items.map((p) => (
            <div key={p.id} className="border-b border-border px-4 py-3">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-base font-bold text-foreground">{p.name}</p>
                    {!p.is_active && <span className="text-xs bg-muted text-muted-foreground px-1.5 py-0.5 rounded">Inativa</span>}
                  </div>
                  {p.description && <p className="text-sm text-muted-foreground">{p.description}</p>}
                  <div className="flex gap-3 mt-1">
                    {(p.discount_percent ?? 0) > 0 && <p className="text-sm font-bold text-destructive">{p.discount_percent}% off</p>}
                    {(p.discount_value ?? 0) > 0 && <p className="text-sm font-bold text-destructive">{formatCurrency(p.discount_value!)} off</p>}
                  </div>
                  {p.start_date && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {p.start_date}{p.end_date ? ` até ${p.end_date}` : " em diante"}
                    </p>
                  )}
                  {p.conditions && <p className="text-xs text-muted-foreground">{p.conditions}</p>}
                </div>
                <div className="flex flex-col gap-1 shrink-0 ml-2">
                  <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => handleEdit(p)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-9 w-9 text-destructive" onClick={() => setDeleteId(p.id)}>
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
            <DialogTitle>{editingId ? "Editar Promoção" : "Nova Promoção"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div><Label>Nome *</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div><Label>Descrição</Label><Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
            <div><Label>Desconto (%)</Label><Input type="number" step="0.01" value={form.discount_percent} onChange={(e) => setForm({ ...form, discount_percent: parseFloat(e.target.value) || 0 })} /></div>
            <div><Label>Desconto (R$)</Label><Input type="number" step="0.01" value={form.discount_value} onChange={(e) => setForm({ ...form, discount_value: parseFloat(e.target.value) || 0 })} /></div>
            <div><Label>Data início</Label><Input type="date" value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} /></div>
            <div><Label>Data fim</Label><Input type="date" value={form.end_date} onChange={(e) => setForm({ ...form, end_date: e.target.value })} /></div>
            <div><Label>Condições</Label><Input value={form.conditions} onChange={(e) => setForm({ ...form, conditions: e.target.value })} placeholder="Ex: Válido de segunda a sexta" /></div>
            <div className="flex items-center gap-2">
              <Switch checked={form.is_active} onCheckedChange={(v) => setForm({ ...form, is_active: v })} />
              <Label>Ativa</Label>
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
            <DialogTitle className="text-destructive flex items-center gap-2"><Trash2 className="h-5 w-5" /> Excluir Promoção</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">Tem certeza que deseja excluir esta promoção?</p>
          <DialogFooter className="flex flex-row justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setDeleteId(null)}>CANCELAR</Button>
            <Button variant="destructive" onClick={handleDelete}>EXCLUIR</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
