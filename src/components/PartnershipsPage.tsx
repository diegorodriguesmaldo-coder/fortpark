import { useState, useEffect } from "react";
import { ArrowLeft, Plus, Pencil, Trash2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Partnership {
  id: string;
  company_name: string;
  contact_name: string | null;
  phone: string | null;
  discount_percent: number | null;
  discount_type: string | null;
  max_hours_free: number | null;
  is_active: boolean;
  notes: string | null;
}

const emptyForm = {
  company_name: "",
  contact_name: "",
  phone: "",
  discount_percent: 0,
  discount_type: "percent",
  max_hours_free: 0,
  notes: "",
  is_active: true,
};

interface PartnershipsPageProps {
  onBack: () => void;
}

export default function PartnershipsPage({ onBack }: PartnershipsPageProps) {
  const [items, setItems] = useState<Partnership[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchItems = async () => {
    const { data, error } = await supabase.from("partnerships").select("*").order("company_name");
    if (!error) setItems(data as Partnership[]);
    setLoading(false);
  };

  useEffect(() => { fetchItems(); }, []);

  const handleSave = async () => {
    if (!form.company_name.trim()) { toast.error("Nome da empresa é obrigatório"); return; }
    const payload = {
      company_name: form.company_name,
      contact_name: form.contact_name || null,
      phone: form.phone || null,
      discount_percent: form.discount_percent,
      discount_type: form.discount_type,
      max_hours_free: form.max_hours_free,
      notes: form.notes || null,
      is_active: form.is_active,
    };

    if (editingId) {
      const { error } = await supabase.from("partnerships").update(payload).eq("id", editingId);
      if (error) { toast.error("Erro ao atualizar"); return; }
      toast.success("Convênio atualizado!");
    } else {
      const { error } = await supabase.from("partnerships").insert(payload);
      if (error) { toast.error("Erro ao cadastrar"); return; }
      toast.success("Convênio cadastrado!");
    }
    setDialogOpen(false);
    setEditingId(null);
    setForm(emptyForm);
    fetchItems();
  };

  const handleEdit = (p: Partnership) => {
    setEditingId(p.id);
    setForm({
      company_name: p.company_name,
      contact_name: p.contact_name || "",
      phone: p.phone || "",
      discount_percent: p.discount_percent ?? 0,
      discount_type: p.discount_type || "percent",
      max_hours_free: p.max_hours_free ?? 0,
      notes: p.notes || "",
      is_active: p.is_active,
    });
    setDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    const { error } = await supabase.from("partnerships").delete().eq("id", deleteId);
    if (error) { toast.error("Erro ao excluir"); return; }
    toast.success("Convênio excluído!");
    setDeleteId(null);
    fetchItems();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-destructive text-destructive-foreground">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={onBack} className="text-destructive-foreground hover:bg-destructive/80">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-xl font-bold">Convênios</h1>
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
            <p>Nenhum convênio cadastrado</p>
            <Button variant="destructive" onClick={() => { setEditingId(null); setForm(emptyForm); setDialogOpen(true); }}>
              <Plus className="h-4 w-4 mr-2" /> Cadastrar Convênio
            </Button>
          </div>
        ) : (
          items.map((p) => (
            <div key={p.id} className="border-b border-border px-4 py-3">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-base font-bold text-foreground">{p.company_name}</p>
                    {!p.is_active && <span className="text-xs bg-muted text-muted-foreground px-1.5 py-0.5 rounded">Inativo</span>}
                  </div>
                  {p.contact_name && <p className="text-sm text-muted-foreground">Contato: {p.contact_name}</p>}
                  {p.phone && <p className="text-sm text-muted-foreground">{p.phone}</p>}
                  {(p.discount_percent ?? 0) > 0 && <p className="text-sm font-bold text-destructive">{p.discount_percent}% de desconto</p>}
                  {(p.max_hours_free ?? 0) > 0 && <p className="text-sm text-muted-foreground">{p.max_hours_free}h grátis</p>}
                  {p.notes && <p className="text-xs text-muted-foreground mt-1">{p.notes}</p>}
                </div>
                <div className="flex flex-col gap-1 shrink-0 ml-2">
                  {p.phone && (
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-green-600" onClick={() => window.open(`https://wa.me/55${p.phone?.replace(/\D/g, "")}`, "_blank")}>
                      <Phone className="h-4 w-4" />
                    </Button>
                  )}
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
            <DialogTitle>{editingId ? "Editar Convênio" : "Novo Convênio"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div><Label>Empresa *</Label><Input value={form.company_name} onChange={(e) => setForm({ ...form, company_name: e.target.value })} /></div>
            <div><Label>Contato</Label><Input value={form.contact_name} onChange={(e) => setForm({ ...form, contact_name: e.target.value })} /></div>
            <div><Label>Telefone</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
            <div><Label>Desconto (%)</Label><Input type="number" step="0.01" value={form.discount_percent} onChange={(e) => setForm({ ...form, discount_percent: parseFloat(e.target.value) || 0 })} /></div>
            <div><Label>Horas grátis</Label><Input type="number" value={form.max_hours_free} onChange={(e) => setForm({ ...form, max_hours_free: parseInt(e.target.value) || 0 })} /></div>
            <div><Label>Observações</Label><Input value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></div>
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
            <DialogTitle className="text-destructive flex items-center gap-2"><Trash2 className="h-5 w-5" /> Excluir Convênio</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">Tem certeza que deseja excluir este convênio?</p>
          <DialogFooter className="flex flex-row justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setDeleteId(null)}>CANCELAR</Button>
            <Button variant="destructive" onClick={handleDelete}>EXCLUIR</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
