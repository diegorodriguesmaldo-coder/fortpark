import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { loadFont } from "@remotion/google-fonts/Inter";
import { C } from "./theme";
import { SceneHook } from "./scenes/SceneHook";
import { SceneEntrada } from "./scenes/SceneEntrada";
import { ScenePatio } from "./scenes/ScenePatio";
import { SceneSaida } from "./scenes/SceneSaida";
import { SceneCTA } from "./scenes/SceneCTA";

const { fontFamily } = loadFont("normal", { weights: ["400", "600", "700", "800", "900"], subsets: ["latin"] });

const Bg: React.FC = () => {
  const f = useCurrentFrame();
  const y = interpolate(f, [0, 600], [0, -80]);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <div style={{
        position: "absolute", inset: -100, transform: `translateY(${y}px)`,
        background: `radial-gradient(60% 40% at 30% 20%, ${C.red}22 0%, transparent 60%), radial-gradient(50% 40% at 80% 80%, ${C.amber}18 0%, transparent 60%)`,
      }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(${C.border}22 1px, transparent 1px), linear-gradient(90deg, ${C.border}22 1px, transparent 1px)`, backgroundSize: "60px 60px" }} />
    </AbsoluteFill>
  );
};

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ fontFamily, color: C.text }}>
      <Bg />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={132}><SceneHook /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 15 })} />
        <TransitionSeries.Sequence durationInFrames={132}><SceneEntrada /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 15 })} />
        <TransitionSeries.Sequence durationInFrames={132}><ScenePatio /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 15 })} />
        <TransitionSeries.Sequence durationInFrames={132}><SceneSaida /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 15 })} />
        <TransitionSeries.Sequence durationInFrames={132}><SceneCTA /></TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
