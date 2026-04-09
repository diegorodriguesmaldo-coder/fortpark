import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { ParkingSquare } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [savePassword, setSavePassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: integrate with auth
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-destructive text-destructive-foreground">
        <div className="px-4 py-3">
          <h1 className="text-xl font-bold tracking-tight">Meu Estacionamento Digital</h1>
        </div>
      </header>

      <div className="flex-1 flex flex-col items-center px-6 pt-10">
        {/* Logo */}
        <div className="w-40 h-40 rounded-2xl bg-card border border-border flex items-center justify-center mb-10 shadow-lg">
          <div className="w-24 h-24 rounded-full bg-destructive flex items-center justify-center">
            <ParkingSquare className="h-14 w-14 text-destructive-foreground" />
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="w-full max-w-sm space-y-6">
          <Input
            type="email"
            placeholder="usuario@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border-0 border-b border-border rounded-none px-0 text-lg shadow-none focus-visible:ring-0 bg-transparent"
          />

          <Input
            type="password"
            placeholder="senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border-0 border-b border-border rounded-none px-0 text-lg shadow-none focus-visible:ring-0 bg-transparent"
          />

          <div className="flex items-center gap-2">
            <Checkbox
              id="save-password"
              checked={savePassword}
              onCheckedChange={(v) => setSavePassword(v === true)}
            />
            <label htmlFor="save-password" className="text-sm text-muted-foreground cursor-pointer">
              Salvar senha
            </label>
          </div>

          <Button
            type="submit"
            className="w-full h-12 text-lg font-bold bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            ENTRAR
          </Button>

          <div className="flex items-center justify-between">
            <button type="button" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Esqueceu a senha?
            </button>
            <button type="button" className="text-sm text-destructive hover:text-destructive/80 transition-colors font-medium">
              Novo estacionamento
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
