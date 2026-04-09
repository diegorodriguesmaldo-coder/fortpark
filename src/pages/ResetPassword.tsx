import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ParkingSquare } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isRecovery, setIsRecovery] = useState(false);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash.includes("type=recovery")) {
      setIsRecovery(true);
    }
  }, []);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      toast.error("A senha deve ter pelo menos 6 caracteres");
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Senha atualizada com sucesso!");
      navigate("/login");
    }
  };

  if (!isRecovery) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">Link inválido ou expirado.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-destructive text-destructive-foreground">
        <div className="px-4 py-3">
          <h1 className="text-xl font-bold tracking-tight">Redefinir Senha</h1>
        </div>
      </header>
      <div className="flex-1 flex flex-col items-center px-6 pt-10">
        <div className="w-24 h-24 rounded-full bg-destructive flex items-center justify-center mb-8">
          <ParkingSquare className="h-10 w-10 text-destructive-foreground" />
        </div>
        <form onSubmit={handleReset} className="w-full max-w-sm space-y-6">
          <Input
            type="password"
            placeholder="Nova senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border-0 border-b border-border rounded-none px-0 text-lg shadow-none focus-visible:ring-0 bg-transparent"
          />
          <Button
            type="submit"
            disabled={loading}
            className="w-full h-12 text-lg font-bold bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {loading ? "Aguarde..." : "SALVAR NOVA SENHA"}
          </Button>
        </form>
      </div>
    </div>
  );
}
