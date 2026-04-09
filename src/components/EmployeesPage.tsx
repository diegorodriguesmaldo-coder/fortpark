import { useState, useEffect } from "react";
import { ArrowLeft, Plus, Pencil, Trash2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Employee {
  id: string;
  name: string;
  phone: string | null;
  email: string | null;
  role: string;
  is_active: boolean;
  pin_code: string | null;
}

const roleLabels: Record<string, string> = {
  admin: "Administrador",
  gerente: "Gerente",
  operador: "Operador",
  manobrista: "Manobrista",
};

const emptyForm = {
  name: "",
  phone: "",
  email: "",
  role: "operador",
  pin_code: "",
  is_active: true,
};

interface EmployeesPageProps {
  onBack: () => void;
}

export default function EmployeesPage({ onBack }: EmployeesPageProps) {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchEmployees = async () => {
    const { data, error } = await supabase.from("employees").select("*").order("name");
    if (!error) setEmployees(data as Employee[]);
    setLoading(false);
  };

  useEffect(() => { fetchEmployees(); }, []);

  const handleSave = async () => {
    if (!form.name.trim()) { toast.error("Nome é obrigatório"); return; }
    const payload = {
      name: form.name,
      phone: form.phone || null,
      email: form.email || null,
      role: form.role,
      pin_code: form.pin_code || null,
      is_active: form.is_active,
    };

    if (editingId) {
      const { error } = await supabase.from("employees").update(payload).eq("id", editingId);
      if (error) { toast.error("Erro ao atualizar"); return; }
      toast.success("Funcionário atualizado!");
    } else {
      const { error } = await supabase.from("employees").insert(payload);
      if (error) { toast.error("Erro ao cadastrar"); return; }
      toast.success("Funcionário cadastrado!");
    }
    setDialogOpen(false);
    setEditingId(null);
    setForm(emptyForm);
    fetchEmployees();
  };

  const handleEdit = (e: Employee) => {
    setEditingId(e.id);
    setForm({
      name: e.name,
      phone: e.phone || "",
      email: e.email || "",
      role: e.role,
      pin_code: e.pin_code || "",
      is_active: e.is_active,
    });
    setDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    const { error } = await supabase.from("employees").delete().eq("id", deleteId);
    if (error) { toast.error("Erro ao excluir"); return; }
    toast.success("Funcionário excluído!");
    setDeleteId(null);
    fetchEmployees();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-destructive text-destructive-foreground">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={onBack} className="text-destructive-foreground hover:bg-destructive/80">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-xl font-bold">Funcionários</h1>
          </div>
          <Button variant="ghost" size="icon" className="text-destructive-foreground hover:bg-destructive/80" onClick={() => { setEditingId(null); setForm(emptyForm); setDialogOpen(true); }}>
            <Plus className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center py-16 text-muted-foreground">Carregando...</div>
        ) : employees.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-muted-foreground gap-2">
            <p>Nenhum funcionário cadastrado</p>
            <Button variant="destructive" onClick={() => { setEditingId(null); setForm(emptyForm); setDialogOpen(true); }}>
              <Plus className="h-4 w-4 mr-2" /> Cadastrar Funcionário
            </Button>
          </div>
        ) : (
          employees.map((emp) => (
            <div key={emp.id} className="border-b border-border px-4 py-3">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-base font-bold text-foreground">{emp.name}</p>
                    {!emp.is_active && <span className="text-xs bg-muted text-muted-foreground px-1.5 py-0.5 rounded">Inativo</span>}
                  </div>
                  <p className="text-sm text-muted-foreground">{roleLabels[emp.role] || emp.role}</p>
                  {emp.phone && <p className="text-sm text-muted-foreground">{emp.phone}</p>}
                  {emp.email && <p className="text-sm text-muted-foreground">{emp.email}</p>}
                  {emp.pin_code && <p className="text-xs text-muted-foreground">PIN: {emp.pin_code}</p>}
                </div>
                <div className="flex flex-col gap-1 shrink-0 ml-2">
                  {emp.phone && (
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-green-600" onClick={() => window.open(`https://wa.me/55${emp.phone?.replace(/\D/g, "")}`, "_blank")}>
                      <Phone className="h-4 w-4" />
                    </Button>
                  )}
                  <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => handleEdit(emp)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-9 w-9 text-destructive" onClick={() => setDeleteId(emp.id)}>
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
            <DialogTitle>{editingId ? "Editar Funcionário" : "Novo Funcionário"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div><Label>Nome *</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div><Label>Telefone</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
            <div><Label>Email</Label><Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div>
              <Label>Função</Label>
              <Select value={form.role} onValueChange={(v) => setForm({ ...form, role: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.entries(roleLabels).map(([k, v]) => (
                    <SelectItem key={k} value={k}>{v}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div><Label>PIN de acesso</Label><Input value={form.pin_code} onChange={(e) => setForm({ ...form, pin_code: e.target.value })} maxLength={6} placeholder="Ex: 1234" /></div>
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
            <DialogTitle className="text-destructive flex items-center gap-2"><Trash2 className="h-5 w-5" /> Excluir Funcionário</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">Tem certeza que deseja excluir este funcionário?</p>
          <DialogFooter className="flex flex-row justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setDeleteId(null)}>CANCELAR</Button>
            <Button variant="destructive" onClick={handleDelete}>EXCLUIR</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
