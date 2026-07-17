import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig, interpolate } from "remotion";
import { C } from "../theme";
import { Car, Check } from "lucide-react";

export const SceneEntrada: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const plate = "ABC1D23";
  const chars = Math.min(plate.length, Math.floor(interpolate(f, [10, 60], [0, plate.length])));
  const shown = plate.slice(0, chars);
  const foundO = interpolate(f, [70, 85], [0, 1], { extrapolateRight: "clamp" });
  const okS = spring({ frame: f - 95, fps, config: { damping: 12 } });
  const labelO = interpolate(f, [0, 20], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: 60 }}>
      <div style={{ opacity: labelO, fontSize: 32, color: C.green, fontWeight: 700, letterSpacing: 4, marginBottom: 24 }}>
        01 · ENTRADA
      </div>
      <div style={{ fontSize: 84, fontWeight: 900, letterSpacing: -2, textAlign: "center", lineHeight: 1, marginBottom: 60 }}>
        Cadastro em<br /><span style={{ color: C.green }}>7 segundos</span>
      </div>

      <div style={{
        background: C.surface, border: `2px solid ${C.border}`, borderRadius: 24,
        padding: 40, width: 720,
      }}>
        <div style={{ fontSize: 24, color: C.muted, marginBottom: 14, fontWeight: 600 }}>PLACA</div>
        <div style={{
          background: "#000", border: `4px solid #FFD400`, borderRadius: 14,
          padding: "22px 30px", fontSize: 88, fontWeight: 900, letterSpacing: 8,
          fontFamily: "monospace", textAlign: "center", color: "#FFD400", minHeight: 128,
        }}>
          {shown}<span style={{ opacity: (f % 20) < 10 ? 1 : 0 }}>|</span>
        </div>

        <div style={{ opacity: foundO, marginTop: 32, display: "flex", alignItems: "center", gap: 20,
          background: C.green + "22", border: `2px solid ${C.green}`, borderRadius: 16, padding: 24 }}>
          <div style={{ transform: `scale(${okS})`, background: C.green, borderRadius: "50%", padding: 12 }}>
            <Check size={40} color="white" strokeWidth={3} />
          </div>
          <div>
            <div style={{ fontSize: 26, fontWeight: 800 }}>Fiat Uno · Vermelho</div>
            <div style={{ fontSize: 22, color: C.muted }}>Vaga 07 · +55 11 98765-4321</div>
          </div>
          <Car size={56} color={C.green} style={{ marginLeft: "auto" }} />
        </div>
      </div>

      <div style={{ marginTop: 40, fontSize: 26, color: C.muted, textAlign: "center", maxWidth: 700 }}>
        Auto-busca de cliente · 170+ modelos · WhatsApp
      </div>
    </AbsoluteFill>
  );
};
