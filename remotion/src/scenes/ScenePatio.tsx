import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig, interpolate } from "remotion";
import { C } from "../theme";
import { Car, Bike } from "lucide-react";

const COLORS = ["#e53935", "#1e88e5", "#212121", "#fafafa", "#43a047", "#fdd835", "#9e9e9e", "#6d4c41"];
const spots = Array.from({ length: 20 }, (_, i) => {
  const occupied = [0, 2, 3, 5, 6, 9, 10, 12, 14, 15, 17, 19].includes(i);
  const moto = [3, 9, 15].includes(i);
  return { occupied, moto, color: COLORS[i % COLORS.length] };
});

export const ScenePatio: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const labelO = interpolate(f, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const statO = interpolate(f, [20, 45], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: 60 }}>
      <div style={{ opacity: labelO, fontSize: 32, color: C.blue, fontWeight: 700, letterSpacing: 4, marginBottom: 24 }}>
        02 · PÁTIO
      </div>
      <div style={{ fontSize: 84, fontWeight: 900, letterSpacing: -2, textAlign: "center", lineHeight: 1, marginBottom: 40 }}>
        Mapa visual<br /><span style={{ color: C.blue }}>em tempo real</span>
      </div>

      <div style={{ opacity: statO, display: "flex", gap: 24, marginBottom: 40 }}>
        {[
          { l: "Ocupadas", v: 12, c: C.red },
          { l: "Livres", v: 8, c: C.green },
        ].map((s) => (
          <div key={s.l} style={{ background: C.surface, border: `2px solid ${C.border}`, borderRadius: 18, padding: "18px 32px", textAlign: "center" }}>
            <div style={{ fontSize: 22, color: C.muted, fontWeight: 600 }}>{s.l}</div>
            <div style={{ fontSize: 56, fontWeight: 900, color: s.c }}>{s.v}</div>
          </div>
        ))}
      </div>

      <div style={{
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16,
        background: C.surface, border: `2px solid ${C.border}`, borderRadius: 24, padding: 24, width: 780,
      }}>
        {spots.map((s, i) => {
          const bs = spring({ frame: f - 40 - i * 3, fps, config: { damping: 15 } });
          const bg = s.occupied ? C.red + "22" : C.green + "22";
          const bd = s.occupied ? C.red + "88" : C.green + "88";
          const Icon = s.moto ? Bike : Car;
          return (
            <div key={i} style={{
              transform: `scale(${bs})`, aspectRatio: "1", background: bg,
              border: `2px solid ${bd}`, borderRadius: 12,
              display: "flex", alignItems: "center", justifyContent: "center", position: "relative",
            }}>
              <div style={{ position: "absolute", top: 8, right: 8, width: 10, height: 10, borderRadius: "50%", background: s.occupied ? C.red : C.green }} />
              {s.occupied ? (
                <Icon size={44} color={s.color} strokeWidth={2.4} fill={s.color} />
              ) : (
                <div style={{ fontSize: 32, fontWeight: 900, color: C.muted }}>{i + 1}</div>
              )}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
