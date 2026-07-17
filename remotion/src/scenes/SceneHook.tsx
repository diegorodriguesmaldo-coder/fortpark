import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig, interpolate } from "remotion";
import { C } from "../theme";
import { PhoneFrame, AppHeader } from "../components/PhoneFrame";
import { LogIn, QrCode, ParkingSquare, Receipt } from "lucide-react";

export const SceneHook: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleY = interpolate(spring({ frame: f - 4, fps, config: { damping: 18 } }), [0, 1], [40, 0]);
  const titleO = interpolate(f, [4, 22], [0, 1], { extrapolateRight: "clamp" });
  const subO = interpolate(f, [24, 40], [0, 1], { extrapolateRight: "clamp" });
  const phoneS = spring({ frame: f - 12, fps, config: { damping: 14 } });

  const btns = [
    { l: "ENTRADA", i: LogIn, c: C.green },
    { l: "SAÍDA", i: QrCode, c: C.red },
    { l: "PÁTIO", i: ParkingSquare, c: C.blue },
    { l: "CAIXA", i: Receipt, c: C.amber },
  ];

  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 120 }}>
      <div style={{ textAlign: "center", opacity: titleO, transform: `translateY(${titleY}px)` }}>
        <div style={{ fontSize: 96, fontWeight: 900, letterSpacing: -3, lineHeight: 1 }}>
          Seu pátio<br />no controle.
        </div>
        <div style={{ opacity: subO, marginTop: 24, fontSize: 34, color: C.muted, fontWeight: 500 }}>
          ParkControl · gestão de estacionamento
        </div>
      </div>

      <div style={{ marginTop: 80, transform: `scale(${0.5 + phoneS * 0.35}) translateY(${(1 - phoneS) * 100}px)`, opacity: phoneS }}>
        <PhoneFrame scale={0.9}>
          <AppHeader title="ParkControl" />
          <div style={{ padding: 24, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {btns.map((b, i) => {
              const bs = spring({ frame: f - 40 - i * 5, fps, config: { damping: 14 } });
              const Icon = b.i;
              return (
                <div key={i} style={{
                  transform: `scale(${bs})`, background: b.c, borderRadius: 18,
                  padding: 28, display: "flex", flexDirection: "column", alignItems: "center",
                  gap: 10, color: "white", boxShadow: `0 10px 30px ${b.c}55`,
                }}>
                  <Icon size={48} strokeWidth={2.5} />
                  <div style={{ fontWeight: 800, fontSize: 20 }}>{b.l}</div>
                </div>
              );
            })}
          </div>
        </PhoneFrame>
      </div>
    </AbsoluteFill>
  );
};
