import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Download, Check, Zap, Shield, Smartphone, Clock, LogIn } from "lucide-react";
import { toast } from "sonner";

type BIPEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const Landing = () => {
  const [deferred, setDeferred] = useState<BIPEvent | null>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BIPEvent);
    };
    const installedHandler = () => setInstalled(true);
    window.addEventListener("beforeinstallprompt", handler);
    window.addEventListener("appinstalled", installedHandler);
    if (window.matchMedia("(display-mode: standalone)").matches) setInstalled(true);
    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
      window.removeEventListener("appinstalled", installedHandler);
    };
  }, []);

  const install = async () => {
    if (!deferred) {
      const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
      if (isIOS) {
        toast.info("No iPhone: toque em Compartilhar → Adicionar à Tela de Início");
      } else {
        toast.info("Abra este site no Chrome/Edge e use 'Instalar app' no menu");
      }
      return;
    }
    await deferred.prompt();
    const { outcome } = await deferred.userChoice;
    if (outcome === "accepted") {
      toast.success("ParkControl instalado! Seu teste de 48h começou.");
      setInstalled(true);
    }
    setDeferred(null);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden text-white">
      {/* Video background */}
      <div className="fixed inset-0 -z-10">
        <video
          className="h-full w-full object-cover"
          src="/pitch.mp4"
          autoPlay
          loop
          muted
          playsInline
          poster="/icon-512.png"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/95" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_20%,rgba(220,38,38,0.35),transparent)]" />
      </div>

      {/* Nav */}
      <header className="relative z-10 flex items-center justify-between px-6 py-5 md:px-12">
        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-red-600 font-black">P</div>
          <span className="text-lg font-bold tracking-tight">ParkControl</span>
        </div>
        <Link
          to="/login"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium backdrop-blur transition hover:bg-white/10"
        >
          <LogIn className="h-4 w-4" /> Entrar
        </Link>
      </header>

      {/* Hero */}
      <main className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 pt-8 pb-20 text-center md:pt-20">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-red-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-red-300 backdrop-blur">
          <Zap className="h-3.5 w-3.5" /> Teste grátis por 48 horas
        </span>

        <h1 className="text-4xl font-black leading-[1.05] tracking-tight md:text-7xl">
          O sistema de estacionamento
          <br />
          <span className="bg-gradient-to-r from-red-400 via-red-500 to-orange-400 bg-clip-text text-transparent">
            que cabe no seu bolso.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-base text-white/80 md:text-xl">
          Entrada, saída, pátio, caixa e mensalistas — tudo em um app instantâneo,
          sem instalar loja, sem mensalidades escondidas. Comece a cobrar em 2 minutos.
        </p>

        {/* CTA */}
        <div className="mt-10 flex w-full flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button
            onClick={install}
            size="lg"
            className="group h-16 w-full max-w-md rounded-2xl bg-red-600 px-8 text-lg font-bold shadow-[0_20px_60px_-15px_rgba(220,38,38,0.8)] transition hover:bg-red-500 hover:shadow-[0_25px_70px_-15px_rgba(220,38,38,1)] sm:w-auto"
          >
            <Download className="mr-2 h-6 w-6 transition group-hover:-translate-y-0.5" />
            {installed ? "App instalado ✓" : "BAIXAR AGORA — TESTE 48H"}
          </Button>
        </div>
        <p className="mt-3 text-xs text-white/60">
          Sem cartão de crédito • Instalação em 5 segundos • Funciona offline
        </p>

        {/* Trust row */}
        <div className="mt-16 grid w-full max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { icon: Clock, label: "Entrada em 3s" },
            { icon: Smartphone, label: "PWA instalável" },
            { icon: Shield, label: "Dados criptografados" },
            { icon: Zap, label: "Funciona offline" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-md"
            >
              <Icon className="mx-auto h-5 w-5 text-red-400" />
              <div className="mt-2 text-xs font-medium text-white/80">{label}</div>
            </div>
          ))}
        </div>
      </main>

      {/* Features */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-24">
        <h2 className="mb-10 text-center text-3xl font-black md:text-5xl">
          Tudo que seu pátio precisa.
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              t: "Entrada Relâmpago",
              d: "Placa, modelo, cor e categoria — autocompletar com 170+ modelos brasileiros.",
            },
            { t: "Pátio Visual", d: "Veja em tempo real o que está ocupado, livre ou reservado." },
            {
              t: "Saída com QR Code",
              d: "Leia o QR do ticket, cobre com PIX e envie recibo por WhatsApp.",
            },
            { t: "Caixa Consolidado", d: "Abertura, fechamento, despesas e mensalistas em um só lugar." },
            {
              t: "Mensalistas & Cobrança",
              d: "Envie cobranças de vencimento diretamente pelo WhatsApp.",
            },
            { t: "Multi-usuário", d: "Admin, gerente e operador — cada um com seu nível de acesso." },
          ].map((f) => (
            <div
              key={f.t}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md transition hover:bg-white/[0.08]"
            >
              <div className="mb-3 grid h-10 w-10 place-items-center rounded-lg bg-red-600/20 text-red-400">
                <Check className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold">{f.t}</h3>
              <p className="mt-2 text-sm text-white/70">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 mx-auto max-w-3xl px-6 pb-24 text-center">
        <div className="rounded-3xl border border-red-500/30 bg-gradient-to-br from-red-950/60 via-black/40 to-black/60 p-10 backdrop-blur-xl">
          <h2 className="text-3xl font-black md:text-4xl">
            Comece hoje. Cobre amanhã.
          </h2>
          <p className="mt-3 text-white/70">
            48 horas grátis, sem compromisso. Depois é sua decisão.
          </p>
          <Button
            onClick={install}
            size="lg"
            className="mt-6 h-14 rounded-2xl bg-red-600 px-8 text-base font-bold shadow-[0_20px_60px_-15px_rgba(220,38,38,0.8)] hover:bg-red-500"
          >
            <Download className="mr-2 h-5 w-5" /> Instalar ParkControl grátis
          </Button>
        </div>
        <p className="mt-8 text-xs text-white/40">
          © {new Date().getFullYear()} ParkControl • Feito para operadores de pátio brasileiros
        </p>
      </section>
    </div>
  );
};

export default Landing;
