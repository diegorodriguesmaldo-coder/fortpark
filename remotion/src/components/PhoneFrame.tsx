import { C } from "../theme";

export const PhoneFrame: React.FC<{ children: React.ReactNode; scale?: number }> = ({ children, scale = 1 }) => {
  return (
    <div style={{
      width: 620 * scale, height: 1240 * scale, borderRadius: 72 * scale,
      background: "#000", padding: 14 * scale,
      boxShadow: `0 40px 100px rgba(0,0,0,0.6), 0 0 0 2px ${C.border} inset`,
      position: "relative",
    }}>
      <div style={{
        position: "absolute", top: 22 * scale, left: "50%", transform: "translateX(-50%)",
        width: 180 * scale, height: 30 * scale, background: "#000", borderRadius: 20 * scale, zIndex: 3,
      }} />
      <div style={{
        width: "100%", height: "100%", borderRadius: 58 * scale, overflow: "hidden",
        background: C.bg, position: "relative",
      }}>
        {children}
      </div>
    </div>
  );
};

export const AppHeader: React.FC<{ title: string }> = ({ title }) => (
  <div style={{
    height: 90, background: C.red, color: "white",
    display: "flex", alignItems: "flex-end", paddingBottom: 14, paddingLeft: 28,
    fontWeight: 800, fontSize: 26, letterSpacing: -0.5,
  }}>{title}</div>
);
