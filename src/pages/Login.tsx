import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { ParkingSquare } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";

const REMEMBER_KEY = "parking_remember_email";

export default function Login() {
  const navigate = useNavigate();
  const { signIn, signUp, resetPassword, user } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(REMEMBER_KEY);
    if (saved) {
      setEmail(saved);
      setRememberMe(true);
    }
  }, []);

  // Redirect if already logged in
  if (user) {
    navigate("/", { replace: true });
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Preencha email e senha");
      return;
    }
    setLoading(true);
    try {
      if (isSignUp) {
        const { error } = await signUp(email, password);
        if (error) {
          toast.error(error.message);
        } else {
          toast.success("Conta criada! Verifique seu email para confirmar o cadastro.");
        }
      } else {
        const { error } = await signIn(email, password);
        if (error) {
          toast.error("Email ou senha incorretos");
        } else {
          if (rememberMe) {
            localStorage.setItem(REMEMBER_KEY, email);
          } else {
            localStorage.removeItem(REMEMBER_KEY);
          }
          navigate("/");
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      toast.error("Digite seu email primeiro");
      return;
    }
    const { error } = await resetPassword(email);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Email de recuperação enviado!");
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-destructive text-destructive-foreground">
        <div className="px-4 py-3">
          <h1 className="text-xl font-bold tracking-tight">Meu Estacionamento Digital</h1>
        </div>
      </header>

      <div className="flex-1 flex flex-col items-center px-6 pt-10">
        <div className="w-40 h-40 rounded-2xl bg-card border border-border flex items-center justify-center mb-10 shadow-lg">
          <div className="w-24 h-24 rounded-full bg-destructive flex items-center justify-center">
            <ParkingSquare className="h-14 w-14 text-destructive-foreground" />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-6">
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

          <Button
            type="submit"
            disabled={loading}
            className="w-full h-12 text-lg font-bold bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {loading ? "Aguarde..." : isSignUp ? "CRIAR CONTA" : "ENTRAR"}
          </Button>

          {!isSignUp && (
            <div className="flex items-center gap-2">
              <Checkbox
                id="remember"
                checked={rememberMe}
                onCheckedChange={(checked) => setRememberMe(checked === true)}
              />
              <label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer select-none">
                Lembrar meu email
              </label>
            </div>
          )}

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={handleForgotPassword}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Esqueceu a senha?
            </button>
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-sm text-destructive hover:text-destructive/80 transition-colors font-medium"
            >
              {isSignUp ? "Já tenho conta" : "Novo estacionamento"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
