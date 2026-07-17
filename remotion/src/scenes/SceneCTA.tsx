import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig, interpolate } from "remotion";
import { C } from "../theme";
import { ParkingSquare, Shield, Zap, BarChart3, MessageCircle } from "lucide-react";

export const SceneCTA: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoS = spring({ frame: f, fps, config: { damping: 12 } });
  const nameO = interpolate(f, [12, 30], [0, 1], { extrapolateRight: "clamp" });
  const feats = [
    { i: Zap, t: "Rápido no dia a dia" },
    { i: Shield, t: "Controle de acesso por função" },
    { i: BarChart3, t: "Caixa e relatórios completos" },
  ];
  const ctaS = spring({ frame: f - 80, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: 60, gap: 32 }}>
      <div style={{ transform: `scale(${logoS})`, background: C.red, borderRadius: 32, padding: 40, boxShadow: `0 20px 60px ${C.red}55` }}>
        <ParkingSquare size={140} color="white" strokeWidth={2.5} />
      </div>
      <div style={{ opacity: nameO, textAlign: "center" }}>
        <div style={{ fontSize: 108, fontWeight: 900, letterSpacing: -3, lineHeight: 1 }}>ParkControl</div>
        <div style={{ fontSize: 32, color: C.muted, marginTop: 12, fontWeight: 500 }}>Gestão completa do seu estacionamento</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 12, width: 720 }}>
        {feats.map((ft, i) => {
          const o = interpolate(f, [40 + i * 8, 55 + i * 8], [0, 1], { extrapolateRight: "clamp" });
          const x = interpolate(o, [0, 1], [-40, 0]);
          const Icon = ft.i;
          return (
            <div key={i} style={{
              opacity: o, transform: `translateX(${x}px)`,
              background: C.surface, border: `2px solid ${C.border}`, borderRadius: 18,
              padding: "20px 26px", display: "flex", alignItems: "center", gap: 20,
            }}>
              <div style={{ background: C.red + "22", padding: 14, borderRadius: 12 }}>
                <Icon size={36} color={C.red} strokeWidth={2.5} />
              </div>
              <div style={{ fontSize: 30, fontWeight: 700 }}>{ft.t}</div>
            </div>
          );
        })}
      </div>

      <div style={{
        transform: `scale(${ctaS})`, marginTop: 20,
        background: "#25D366", color: "white", padding: "26px 44px", borderRadius: 999,
        display: "flex", alignItems: "center", gap: 18, fontSize: 40, fontWeight: 800,
        boxShadow: "0 20px 60px #25D36688",
      }}>
        <MessageCircle size={44} strokeWidth={2.5} /> Fale no WhatsApp
      </div>
    </AbsoluteFill>
  );
};
