import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig, interpolate } from "remotion";
import { C } from "../theme";
import { QrCode, Banknote, CreditCard } from "lucide-react";

const QR: React.FC = () => {
  // 12x12 pseudo-random QR
  const cells = Array.from({ length: 144 }, (_, i) => ((i * 7 + 13) % 5) < 2);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 2, width: 260, height: 260, background: "white", padding: 12, borderRadius: 12 }}>
      {cells.map((c, i) => <div key={i} style={{ background: c ? "#000" : "white" }} />)}
    </div>
  );
};

export const SceneSaida: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const labelO = interpolate(f, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const beamY = interpolate((f % 60), [0, 60], [-130, 130]);
  const priceS = spring({ frame: f - 60, fps, config: { damping: 12 } });
  const pmO = interpolate(f, [80, 100], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: 60 }}>
      <div style={{ opacity: labelO, fontSize: 32, color: C.red, fontWeight: 700, letterSpacing: 4, marginBottom: 24 }}>
        03 · SAÍDA
      </div>
      <div style={{ fontSize: 84, fontWeight: 900, letterSpacing: -2, textAlign: "center", lineHeight: 1, marginBottom: 50 }}>
        QR Code e<br /><span style={{ color: C.red }}>pagamento</span>
      </div>

      <div style={{ display: "flex", gap: 40, alignItems: "center", marginBottom: 40 }}>
        <div style={{ position: "relative", padding: 20, background: C.surface, border: `2px solid ${C.border}`, borderRadius: 20, overflow: "hidden" }}>
          <QR />
          <div style={{ position: "absolute", left: 20, right: 20, top: "50%", transform: `translateY(${beamY}px)`, height: 4, background: C.red, boxShadow: `0 0 40px ${C.red}` }} />
          <QrCode style={{ position: "absolute", bottom: 8, right: 8 }} size={28} color={C.red} />
        </div>

        <div style={{ transform: `scale(${priceS})` }}>
          <div style={{ fontSize: 26, color: C.muted, fontWeight: 600 }}>Total</div>
          <div style={{ fontSize: 110, fontWeight: 900, letterSpacing: -4, color: C.amber, lineHeight: 1 }}>R$15</div>
          <div style={{ fontSize: 24, color: C.muted }}>1h 32min · Vaga 07</div>
        </div>
      </div>

      <div style={{ opacity: pmO, display: "flex", gap: 16 }}>
        {[
          { l: "PIX", c: "#32BCAD", i: QrCode },
          { l: "Cartão", c: C.blue, i: CreditCard },
          { l: "Dinheiro", c: C.green, i: Banknote },
        ].map((p) => {
          const Icon = p.i;
          return (
            <div key={p.l} style={{
              background: p.c, color: "white", padding: "18px 26px", borderRadius: 16,
              display: "flex", alignItems: "center", gap: 12, fontWeight: 800, fontSize: 24,
              boxShadow: `0 10px 30px ${p.c}66`,
            }}>
              <Icon size={28} strokeWidth={2.5} /> {p.l}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
