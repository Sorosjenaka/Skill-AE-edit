import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadUnbounded } from "@remotion/google-fonts/Unbounded";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { SignalStudio3D } from "./SignalStudio3D";
import { GeneratedMarketTerminal } from "./GeneratedMarketTerminal";

// Premium Architectural & Institutional Font Stack (ZERO generic Anton / Arial Black!)
const { fontFamily: FONT_DISPLAY } = loadUnbounded("normal", {
  weights: ["700", "800", "900"],
  subsets: ["latin"],
});
const { fontFamily: FONT_SANS } = loadSpaceGrotesk("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});
const { fontFamily: FONT_MONO } = loadJetBrainsMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

// Official Optimum Institutional Palette (Obsidian Slate + Alabaster + Brushed Chrome + Sapphire + Emerald)
const PAL = {
  alabasterBg: "radial-gradient(ellipse 85% 75% at 45% 28%, #F6F8FC 0%, #E7ECF4 58%, #D8E0EC 100%)",
  obsidianBg: "radial-gradient(ellipse 75% 65% at 50% 24%, #172034 0%, #0D121D 58%, #070A11 100%)",
  inkDark: "#101624",
  inkMuted: "#546178",
  titaniumSide: "#7C8AA3",
  sapphire: "#2F5BFF",
  sapphireDeep: "#142B80",
  sapphireBright: "#6088FF",
  emerald: "#10B981",
  crimson: "#C81E1E",
  crimsonDeep: "#5C0D0D",
  silverText: "#EEF3FA",
  mutedLight: "#94A3B8",
};

/** Subtle Architectural Grid Overlay (keeps light/dark backdrops refined, never dead flat) */
const ArchitecturalGrid: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      backgroundImage: dark
        ? "linear-gradient(rgba(148,163,184,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.045) 1px, transparent 1px)"
        : "linear-gradient(rgba(16,22,36,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(16,22,36,0.04) 1px, transparent 1px)",
      backgroundSize: "96px 96px",
      pointerEvents: "none",
    }}
  />
);

/** Quiet Institutional Bottom Telemetry Line (replaces loud generic captions) */
const TelemetryFooter: React.FC<{ text: string; dark?: boolean }> = ({ text, dark = false }) => (
  <div
    style={{
      position: "absolute",
      bottom: 28,
      left: 0,
      right: 0,
      textAlign: "center",
      fontFamily: FONT_MONO,
      fontSize: 16,
      fontWeight: 500,
      letterSpacing: "0.22em",
      color: dark ? "rgba(203, 213, 225, 0.72)" : "rgba(30, 41, 59, 0.72)",
      zIndex: 40,
    }}
  >
    {text}
  </div>
);

/** Clean Hairline Editorial Index Tag (replaces clunky black pill boxes!) */
const HairlineTag: React.FC<{ index: string; label: string; dark?: boolean; accent?: string; opacity?: number }> = ({
  index,
  label,
  dark = false,
  accent = PAL.sapphire,
  opacity = 1,
}) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 14,
      opacity,
    }}
  >
    <span style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: accent, letterSpacing: "0.14em" }}>
      {index}
    </span>
    <div style={{ width: 28, height: 1.5, background: dark ? "rgba(148,163,184,0.4)" : "rgba(16,22,36,0.28)" }} />
    <span
      style={{
        fontFamily: FONT_MONO,
        fontSize: 17,
        fontWeight: 700,
        letterSpacing: "0.2em",
        color: dark ? "#CBD5E1" : "#334155",
      }}
    >
      {label}
    </span>
  </div>
);

/**
 * MengTo `animate-chrome-wordmarks` Metallic Bevel Typography:
 * Dark horizon band placed BETWEEN two bright studio bands + masked specular glint sweep.
 * ZERO blown-out CSS white blur!
 */
const ChromeBevelText: React.FC<{
  text: string;
  fontSize: number;
  sweepPos: number; // -20 to 130 (%)
  letterSpacing?: string;
}> = ({ text, fontSize, sweepPos, letterSpacing = "-0.02em" }) => (
  <div
    style={{
      position: "relative",
      fontFamily: FONT_DISPLAY,
      fontSize,
      fontWeight: 900,
      lineHeight: 0.94,
      letterSpacing,
      whiteSpace: "nowrap",
      userSelect: "none",
      // 5-stop brushed studio chrome gradient (sky -> sharp dark horizon -> bright silver core -> steel reflection)
      backgroundImage:
        "linear-gradient(180deg, #E8F0FC 0%, #B8CBE8 26%, #28354E 47%, #F8FAFC 53%, #B6C5DC 74%, #52688F 100%)",
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      color: "transparent",
      // Controlled low-radius studio shadow for legibility, ZERO radioactive clipping!
      filter: "drop-shadow(0 10px 24px rgba(10, 18, 36, 0.72))",
    }}
  >
    {text}
    {/* Masked moving diagonal specular glint strictly clipped inside the glyphs */}
    <span
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `linear-gradient(108deg, transparent ${sweepPos - 14}%, rgba(255,255,255,0.68) ${sweepPos}%, transparent ${sweepPos + 14}%)`,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
        pointerEvents: "none",
      }}
    >
      {text}
    </span>
  </div>
);

/** Crisp Architectural 3D Extruded Block Letter (ZERO stroke artifacts!) */
const ExtrudedBlock: React.FC<{
  text: string;
  fontSize: number;
  faceColor: string;
  sideColor: string;
  depth?: number;
  dx?: number;
  dy?: number;
}> = ({ text, fontSize, faceColor, sideColor, depth = 12, dx = 1.4, dy = 1.8 }) => {
  const shadows: string[] = [];
  for (let i = 1; i <= depth; i++) {
    shadows.push(`${(i * dx).toFixed(1)}px ${(i * dy).toFixed(1)}px 0px ${sideColor}`);
  }
  shadows.push(`${(depth * dx + 12).toFixed(0)}px ${(depth * dy + 16).toFixed(0)}px 30px rgba(10,16,30,0.22)`);
  return (
    <div
      style={{
        fontFamily: FONT_DISPLAY,
        fontSize,
        fontWeight: 900,
        lineHeight: 0.9,
        color: faceColor,
        letterSpacing: "-0.03em",
        textShadow: shadows.join(", "),
        whiteSpace: "nowrap",
        userSelect: "none",
      }}
    >
      {text}
    </div>
  );
};

/** 3D Rigid-Body Shatter Phrase (preserves Challenger kinetic beat physics with luxury typography) */
const Shatter3DHeadline: React.FC<{
  lines: string[];
  localFrame: number;
  shatterStart: number;
  shatterEnd: number;
  faceColor: string;
  sideColor: string;
  fontSize?: number;
}> = ({ lines, localFrame, shatterStart, shatterEnd, faceColor, sideColor, fontSize = 158 }) => {
  const { fps } = useVideoConfig();
  const enterP = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 220 } });
  const shP = interpolate(localFrame, [shatterStart, shatterEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.exp),
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        perspective: 950,
        transformStyle: "preserve-3d",
      }}
    >
      {lines.map((line, lIdx) => (
        <div key={lIdx} style={{ display: "flex", gap: 4, transformStyle: "preserve-3d" }}>
          {line.split("").map((ch, cIdx) => {
            if (ch === " ") return <div key={cIdx} style={{ width: fontSize * 0.3 }} />;
            const seed = (lIdx + 1) * 31 + (cIdx + 1) * 17;
            const dirX = ((seed % 11) - 5) * 175;
            const dirY = (((seed * 7) % 9) - 4) * 135;
            const rotX = ((seed % 7) - 3) * 105 * shP;
            const rotY = (((seed * 5) % 7) - 3) * 120 * shP;
            const rotZ = (((seed * 3) % 9) - 4) * 85 * shP;
            const tz = shP * (620 + (seed % 5) * 200);
            const sc = (0.78 + enterP * 0.22) * (1 + shP * 1.35);
            const op = interpolate(shP, [0.74, 1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

            return (
              <div
                key={cIdx}
                style={{
                  transform: `translate3d(${dirX * shP}px, ${dirY * shP}px, ${tz}px) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${sc})`,
                  opacity: op,
                  filter: shP > 0.3 ? `blur(${Math.min(10, shP * 10)}px)` : undefined,
                }}
              >
                <ExtrudedBlock
                  text={ch}
                  fontSize={fontSize}
                  faceColor={faceColor}
                  sideColor={sideColor}
                  depth={11}
                  dx={1.4}
                  dy={1.8}
                />
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/**
 * Vector-Native Institutional Glass Pricing Card
 * Applies MengTo `gradient-border-flashlight` + crisp typography (replaces low-res pasted tweet JPEGs!)
 */
const GlassPricingCard: React.FC<{
  venue: string;
  tier: string;
  price: string;
  unit: string;
  leadStat: string;
  firstStat: string;
  bullets: string[];
  accent: string;
  lightX: number;
  lightY: number;
  width?: number;
  compact?: boolean;
}> = ({
  venue,
  tier,
  price,
  unit,
  leadStat,
  firstStat,
  bullets,
  accent,
  lightX,
  lightY,
  width = 860,
  compact = false,
}) => (
  <div style={{ position: "relative", width, borderRadius: 24 }}>
    {/* 1px Flashlight-Illuminated Gradient Rim */}
    <div
      style={{
        position: "absolute",
        inset: -1.5,
        borderRadius: 25.5,
        background: `radial-gradient(280px circle at ${lightX}px ${lightY}px, rgba(175, 208, 255, 0.85), ${accent}44 45%, rgba(148,163,184,0.16) 100%)`,
        pointerEvents: "none",
      }}
    />
    <div
      style={{
        position: "relative",
        borderRadius: 24,
        background: "linear-gradient(155deg, rgba(18,25,40,0.96) 0%, rgba(10,14,24,0.98) 100%)",
        boxShadow: "0 32px 80px rgba(4, 8, 18, 0.48), inset 0 1px 0 rgba(255,255,255,0.09)",
        padding: compact ? "34px 32px" : "46px 52px",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      {/* Subtle Surface Flashlight Glint (capped at 9% opacity so text stays ultra-sharp) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(300px circle at ${lightX}px ${lightY}px, rgba(130, 175, 255, 0.09), transparent 72%)`,
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 2 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: compact ? 16 : 22 }}>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: compact ? 15 : 18,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: accent,
            }}
          >
            {venue}
          </span>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: compact ? 13 : 15,
              fontWeight: 500,
              letterSpacing: "0.12em",
              color: "#94A3B8",
              padding: "5px 12px",
              border: "1px solid rgba(148,163,184,0.22)",
              borderRadius: 6,
            }}
          >
            EARLY ACCESS
          </span>
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: compact ? 28 : 38,
            fontWeight: 700,
            color: "#F8FAFC",
            letterSpacing: "-0.02em",
            marginBottom: compact ? 20 : 28,
          }}
        >
          {tier}
        </div>

        {/* Hero Price Lockup */}
        <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: compact ? 22 : 30 }}>
          <span
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: compact ? 54 : 84,
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: "-0.03em",
              lineHeight: 1,
            }}
          >
            {price}
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: compact ? 18 : 24, color: "#94A3B8", fontWeight: 500 }}>
            {unit}
          </span>
        </div>

        {/* Two Clean Telemetry Metric Cells */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
            padding: compact ? "16px 0" : "22px 0",
            borderTop: "1px solid rgba(148,163,184,0.16)",
            borderBottom: "1px solid rgba(148,163,184,0.16)",
            marginBottom: compact ? 18 : 24,
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 13, letterSpacing: "0.14em", color: "#64748B", marginBottom: 4 }}>
              MEDIAN LEAD
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: compact ? 22 : 30, fontWeight: 700, color: "#34D399" }}>
              {leadStat}
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 13, letterSpacing: "0.14em", color: "#64748B", marginBottom: 4 }}>
              FIRST DELIVERY
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: compact ? 22 : 30, fontWeight: 700, color: "#E2E8F0" }}>
              {firstStat}
            </div>
          </div>
        </div>

        {/* Restrained Single-Line Spec Bullets */}
        <div style={{ display: "flex", flexDirection: "column", gap: compact ? 8 : 12 }}>
          {bullets.map((b, idx) => (
            <div key={idx} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: accent, flexShrink: 0 }} />
              <span style={{ fontFamily: FONT_SANS, fontSize: compact ? 18 : 22, color: "#CBD5E1", fontWeight: 500 }}>
                {b}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export const OptimumSignalChallenger: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Exact 16.90s @ 30fps (507 frames) synced to original audio beat drops:
  // Act 1 (0..86):    Letterboxed Architectural Alabaster -> 3 Sharp Problem Roasts with 3D Shatter
  // Act 2 (86..171):  Letterboxed Calibrated Obsidian -> Controlled Chrome Bevel Promise -> Three.js 3D Peanut Studio Stage
  // Act 3 (171..507): Full-Bleed Institutional Contrast (Alabaster <-> Obsidian) with Bespoke Generated Market Terminal, 3D RLNC Mesh & Flashlight Glass Pricing!
  const isLetterboxed = frame < 171;
  // Crisp 2-frame impact flashes on musical transients (clean restrained steel-invert, never blown-out neon!)
  const isImpactInvert = (frame >= 197 && frame <= 198) || (frame >= 365 && frame <= 366);

  return (
    <AbsoluteFill
      style={{
        background: "#070A11",
        overflow: "hidden",
        filter: isImpactInvert ? "invert(0.92) contrast(1.18)" : undefined,
      }}
    >
      <Audio src={staticFile("signal_mix/challenger_audio.wav")} />

      {/* Subtle Horizontal Motion-Smear Filter for Wipe Transition ONLY */}
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <filter id="cleanMotionSmear">
            <feGaussianBlur stdDeviation="38 0" />
          </filter>
        </defs>
      </svg>

      {/* =====================================================================
          ACT 1 (f 0..86, 0.00-2.87s): LETTERBOXED ARCHITECTURAL ALABASTER — 3 SHARP SHATTERS
         ===================================================================== */}
      {frame < 86 && (() => {
        const beat = frame < 28 ? 0 : frame < 56 ? 1 : 2;
        const startF = beat === 0 ? 0 : beat === 1 ? 28 : 56;
        const lf = frame - startF;
        const configs = [
          {
            idx: "01",
            tag: "PUBLIC RPC FEED",
            lines: ["SLOW", "FEEDS"],
            face: PAL.inkDark,
            side: PAL.titaniumSide,
            accent: PAL.sapphire,
            size: 168,
          },
          {
            idx: "02",
            tag: "PUBLIC API LAG",
            lines: ["110MS", "TOO LATE"],
            face: PAL.crimson,
            side: PAL.crimsonDeep,
            accent: PAL.crimson,
            size: 158,
          },
          {
            idx: "03",
            tag: "LEGACY INFRA",
            lines: ["OVER", "PRICED"],
            face: PAL.inkDark,
            side: PAL.sapphire,
            accent: PAL.sapphire,
            size: 168,
          },
        ];
        const cfg = configs[beat];
        const tagOp = interpolate(lf, [0, 4, 17, 24], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <AbsoluteFill style={{ background: PAL.alabasterBg, alignItems: "center", justifyContent: "center" }}>
            <ArchitecturalGrid dark={false} />
            <div style={{ position: "absolute", top: 188 }}>
              <HairlineTag index={cfg.idx} label={cfg.tag} dark={false} accent={cfg.accent} opacity={tagOp} />
            </div>
            <div style={{ marginTop: 34 }}>
              <Shatter3DHeadline
                lines={cfg.lines}
                localFrame={lf}
                shatterStart={16}
                shatterEnd={28}
                faceColor={cfg.face}
                sideColor={cfg.side}
                fontSize={cfg.size}
              />
            </div>
          </AbsoluteFill>
        );
      })()}

      {/* =====================================================================
          ACT 2 (f 86..171, 2.87-5.70s): CALIBRATED OBSIDIAN STUDIO -> CHROME BEVEL -> 3D PEANUT STAGE
         ===================================================================== */}
      {frame >= 86 && frame < 171 && (() => {
        const lf = frame - 86;
        const isLogoStage = frame >= 126;

        if (!isLogoStage) {
          const pop = spring({ frame: lf, fps, config: { damping: 16, stiffness: 190 } });
          const sweep = interpolate(lf, [4, 34], [-15, 125], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const fadeOut = interpolate(lf, [33, 39], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <AbsoluteFill
              style={{
                background: PAL.obsidianBg,
                alignItems: "center",
                justifyContent: "center",
                opacity: fadeOut,
              }}
            >
              <ArchitecturalGrid dark />
              {/* Controlled Top Studio Softbox Rim (max 14% opacity — NEVER blows out!) */}
              <div
                style={{
                  position: "absolute",
                  top: 120,
                  width: 960,
                  height: 220,
                  borderRadius: "50%",
                  background: "radial-gradient(ellipse, rgba(75,123,255,0.16) 0%, transparent 72%)",
                  pointerEvents: "none",
                }}
              />
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 16,
                  transform: `scale(${0.9 + pop * 0.1})`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 22,
                    fontWeight: 500,
                    letterSpacing: "0.34em",
                    color: "#94A3B8",
                  }}
                >
                  NOW IT&apos;S TIME FOR SOMETHING
                </div>
                <ChromeBevelText text="FASTER" fontSize={186} sweepPos={sweep} letterSpacing="-0.03em" />
              </div>
            </AbsoluteFill>
          );
        }

        // Three.js WebGL 3D Brushed-Chrome Peanut Studio Stage + Crisp Official Brand Lockup
        const rf = frame - 126;
        const rev = spring({ frame: rf, fps, config: { damping: 16, stiffness: 170 } });
        return (
          <AbsoluteFill style={{ background: PAL.obsidianBg, alignItems: "center", justifyContent: "center" }}>
            <ArchitecturalGrid dark />
            <SignalStudio3D mode="peanut_hero" localFrame={rf} />
            {/* Crisp Centered Brand Lockup with generous breathing room above sculpted 3D peanut */}
            <div
              style={{
                position: "absolute",
                top: 174,
                display: "flex",
                alignItems: "center",
                gap: 20,
                opacity: rev,
                transform: `translateY(${(1 - rev) * 18}px)`,
                zIndex: 15,
              }}
            >
              <Img
                src={staticFile("signal_mix/opt_logo_white.png")}
                style={{ height: 48, objectFit: "contain" }}
              />
              <span
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 52,
                  fontWeight: 700,
                  color: "#F8FAFC",
                  letterSpacing: "-0.02em",
                }}
              >
                optimum
              </span>
              <span
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 52,
                  fontWeight: 500,
                  color: "#94A3B8",
                  letterSpacing: "-0.02em",
                }}
              >
                Signal
              </span>
            </div>

            {/* Quiet Crisp Telemetry Line (ZERO cheap cyan glow!) */}
            <div
              style={{
                position: "absolute",
                bottom: 186,
                display: "flex",
                alignItems: "center",
                gap: 18,
                fontFamily: FONT_MONO,
                fontSize: 19,
                fontWeight: 500,
                letterSpacing: "0.24em",
                color: "#CBD5E1",
                opacity: rev,
                zIndex: 15,
              }}
            >
              <span>24H TRIAL FOR $1</span>
              <span style={{ color: PAL.sapphireBright }}>·</span>
              <span>EARLY ACCESS</span>
            </div>
          </AbsoluteFill>
        );
      })()}

      {/* =====================================================================
          ACT 3 — BEAT 1 (f 171..198, 5.70-6.60s): LIGHT ALABASTER — HYPERLIQUID $189/WK GLASS CARD
         ===================================================================== */}
      {frame >= 171 && frame < 198 && (() => {
        const lf = frame - 171;
        const pop = spring({ frame: lf, fps, config: { damping: 14, stiffness: 230 } });
        const lx = interpolate(lf, [0, 26], [80, 820]);
        return (
          <AbsoluteFill style={{ background: PAL.alabasterBg, alignItems: "center", justifyContent: "center" }}>
            <ArchitecturalGrid dark={false} />
            {/* Architectural Watermark Numeral (subtle depth, zero visual noise) */}
            <div
              style={{
                position: "absolute",
                fontFamily: FONT_DISPLAY,
                fontSize: 380,
                fontWeight: 900,
                color: "rgba(16, 22, 36, 0.055)",
                letterSpacing: "-0.05em",
                transform: `scale(${0.95 + pop * 0.05})`,
              }}
            >
              110MS
            </div>
            <div style={{ transform: `scale(${0.86 + pop * 0.14})`, zIndex: 10 }}>
              <GlassPricingCard
                venue="HYPERLIQUID · NATIVE PERPS & HIP-3"
                tier="Top of Book & Trades"
                price="$189"
                unit="/ week"
                leadStat="90–110 ms"
                firstStat="99.86% first"
                bullets={[
                  "2 live connections included (+$47/wk extra)",
                  "Sub-second Tokyo (90ms) & US (110ms) endpoints",
                ]}
                accent={PAL.sapphireBright}
                lightX={lx}
                lightY={90}
              />
            </div>
            <TelemetryFooter text="HYPERLIQUID TOP OF BOOK · SAVE 40% WEEKLY · SAVE 67% MONTHLY" dark={false} />
          </AbsoluteFill>
        );
      })()}

      {/* =====================================================================
          ACT 3 — BEAT 2 (f 198..224, 6.60-7.47s): DEEP OBSIDIAN — ROBINHOOD $168/WK GLASS CARD
         ===================================================================== */}
      {frame >= 198 && frame < 224 && (() => {
        const lf = frame - 198;
        const pop = spring({ frame: lf, fps, config: { damping: 14, stiffness: 230 } });
        const lx = interpolate(lf, [0, 25], [820, 80]);
        return (
          <AbsoluteFill style={{ background: PAL.obsidianBg, alignItems: "center", justifyContent: "center" }}>
            <ArchitecturalGrid dark />
            <div
              style={{
                position: "absolute",
                fontFamily: FONT_DISPLAY,
                fontSize: 410,
                fontWeight: 900,
                color: "rgba(226, 232, 240, 0.045)",
                letterSpacing: "-0.05em",
                transform: `scale(${0.95 + pop * 0.05})`,
              }}
            >
              37MS
            </div>
            <div style={{ transform: `scale(${0.86 + pop * 0.14})`, zIndex: 10 }}>
              <GlassPricingCard
                venue="ROBINHOOD CHAIN · SEQUENCER FEED"
                tier="Real-Time Sequencer Stream"
                price="$168"
                unit="/ week"
                leadStat="~37 ms"
                firstStat="98.8% blocks"
                bullets={[
                  "2 live connections included (+$42/wk extra)",
                  "Tokyo endpoints live · Ohio region rolling out",
                ]}
                accent={PAL.emerald}
                lightX={lx}
                lightY={110}
              />
            </div>
            <TelemetryFooter text="ROBINHOOD CHAIN SEQUENCER FEED · DIRECT ACCESS · CARD OR USDC" dark />
          </AbsoluteFill>
        );
      })()}

      {/* =====================================================================
          ACT 3 — BEAT 3 (f 224..260, 7.47-8.67s): CLEAN DUAL HERO — "NO / COMPROMISE"
         ===================================================================== */}
      {frame >= 224 && frame < 260 && (() => {
        const lf = frame - 224;
        const p1 = spring({ frame: lf, fps, config: { damping: 14, stiffness: 220 } });
        const hasSecond = lf >= 17;
        const p2 = hasSecond ? spring({ frame: lf - 17, fps, config: { damping: 13, stiffness: 230 } }) : 0;
        const shiftLeft = hasSecond ? interpolate(p2, [0, 1], [0, -340]) : 0;

        return (
          <AbsoluteFill style={{ background: PAL.alabasterBg, alignItems: "center", justifyContent: "center" }}>
            <ArchitecturalGrid dark={false} />
            <div
              style={{
                position: "absolute",
                top: 48,
                fontFamily: FONT_DISPLAY,
                fontSize: 380,
                fontWeight: 900,
                color: "rgba(16, 22, 36, 0.085)",
                lineHeight: 0.85,
                letterSpacing: "-0.04em",
              }}
            >
              NO
            </div>

            {/* Grounded Soft Studio Floor Shadow */}
            <div
              style={{
                position: "absolute",
                bottom: 185,
                width: hasSecond ? 1020 : 480,
                height: 44,
                borderRadius: "50%",
                background: "radial-gradient(ellipse, rgba(16,22,36,0.22) 0%, transparent 70%)",
              }}
            />

            <Img
              src={staticFile("signal_mix/opt_dj.png")}
              style={{
                position: "absolute",
                height: 620,
                objectFit: "contain",
                transform: `translateX(${shiftLeft}px) translateY(-28px) scale(${0.84 + p1 * 0.16})`,
                filter: "drop-shadow(0 24px 28px rgba(15,23,42,0.22))",
                zIndex: 14,
              }}
            />

            {hasSecond && (
              <Img
                src={staticFile("signal_mix/flash_lightning.png")}
                style={{
                  position: "absolute",
                  height: 610,
                  objectFit: "contain",
                  transform: `translateX(${interpolate(p2, [0, 1], [1160, 355])}px) translateY(-28px) scale(${0.86 + p2 * 0.14})`,
                  filter: "drop-shadow(0 24px 28px rgba(15,23,42,0.22))",
                  zIndex: 16,
                }}
              />
            )}

            {hasSecond && (
              <div
                style={{
                  position: "absolute",
                  bottom: 84,
                  fontFamily: FONT_DISPLAY,
                  fontSize: 96,
                  fontWeight: 900,
                  color: PAL.inkDark,
                  letterSpacing: "-0.03em",
                  transform: `scale(${0.86 + p2 * 0.14})`,
                  zIndex: 20,
                }}
              >
                NO <span style={{ color: PAL.sapphire }}>COMPROMISE</span>
              </div>
            )}

            <TelemetryFooter text="PAY BY CARD OR USDC · ZERO SETUP FRICTION · ONE API KEY" dark={false} />
          </AbsoluteFill>
        );
      })()}

      {/* =====================================================================
          ACT 3 — BEAT 4 (f 260..304, 8.67-10.13s): GENERATED LIVE MARKET ORDERBOOK TERMINAL!
          (Replaces muddy raw trading room & blurry red brick with clean bespoke live terminal)
         ===================================================================== */}
      {frame >= 260 && frame < 304 && (() => {
        const lf = frame - 260;
        const showTerminal = lf >= 10;

        return (
          <AbsoluteFill style={{ background: PAL.obsidianBg, alignItems: "center", justifyContent: "center" }}>
            <ArchitecturalGrid dark />
            {!showTerminal ? (
              <Shatter3DHeadline
                lines={["LIVE", "EDGE"]}
                localFrame={lf}
                shatterStart={4}
                shatterEnd={10}
                faceColor={PAL.silverText}
                sideColor={PAL.sapphire}
                fontSize={196}
              />
            ) : (
              <GeneratedMarketTerminal
                localFrame={lf - 10}
                fontDisplay={FONT_DISPLAY}
                fontSans={FONT_SANS}
                fontMono={FONT_MONO}
              />
            )}
            <TelemetryFooter text="REAL-TIME ORDERBOOK TELEMETRY · HEAR THE CHAIN FIRST" dark />
          </AbsoluteFill>
        );
      })()}

      {/* =====================================================================
          ACT 3 — BEAT 5 (f 304..339, 10.13-11.30s): LUXURY MINIMALIST CTA "TRY -> FOR -> $1"
          (Zero corner sticker clutter! Clean horizontal motion smear wipe at end)
         ===================================================================== */}
      {frame >= 304 && frame < 339 && (() => {
        const lf = frame - 304;
        const wordIdx = lf < 11 ? 0 : lf < 22 ? 1 : 2;
        const words = ["TRY", "FOR", "$1"];
        const wFrame = wordIdx === 0 ? lf : wordIdx === 1 ? lf - 11 : lf - 22;
        const pop = spring({ frame: wFrame, fps, config: { damping: 12, stiffness: 250 } });
        const isSmear = lf >= 31;

        return (
          <AbsoluteFill
            style={{
              background: PAL.alabasterBg,
              alignItems: "center",
              justifyContent: "center",
              filter: isSmear ? "url(#cleanMotionSmear)" : undefined,
            }}
          >
            <ArchitecturalGrid dark={false} />
            <div style={{ position: "absolute", top: 86 }}>
              <HairlineTag index="TRIAL" label="24-HOUR ACCESS · LIMITED SEATS" dark={false} accent={PAL.sapphire} />
            </div>
            <div style={{ transform: `scale(${0.8 + pop * 0.22})` }}>
              <ExtrudedBlock
                text={words[wordIdx]}
                fontSize={wordIdx === 2 ? 320 : 240}
                faceColor={wordIdx === 2 ? PAL.sapphire : PAL.inkDark}
                sideColor={wordIdx === 2 ? PAL.sapphireDeep : PAL.titaniumSide}
                depth={14}
                dx={1.8}
                dy={2.2}
              />
            </div>
            <TelemetryFooter text="START WITH A $1 24-HOUR TRIAL · CARD OR USDC" dark={false} />
          </AbsoluteFill>
        );
      })()}

      {/* =====================================================================
          ACT 3 — BEAT 6 (f 339..366, 11.30-12.20s): DEEP OBSIDIAN — FULL ORDER BOOK $630/WK
         ===================================================================== */}
      {frame >= 339 && frame < 366 && (() => {
        const lf = frame - 339;
        const pop = spring({ frame: lf, fps, config: { damping: 14, stiffness: 230 } });
        const lx = interpolate(lf, [0, 26], [100, 800]);
        return (
          <AbsoluteFill style={{ background: PAL.obsidianBg, alignItems: "center", justifyContent: "center" }}>
            <ArchitecturalGrid dark />
            <div
              style={{
                position: "absolute",
                fontFamily: FONT_DISPLAY,
                fontSize: 270,
                fontWeight: 900,
                color: "rgba(226, 232, 240, 0.04)",
                letterSpacing: "-0.04em",
              }}
            >
              FULL BOOK
            </div>
            <div style={{ transform: `scale(${0.86 + pop * 0.14})`, zIndex: 10 }}>
              <GlassPricingCard
                venue="HYPERLIQUID · INSTITUTIONAL DEPTH"
                tier="Full Order Book Stream"
                price="$630"
                unit="/ week"
                leadStat="~100 ms"
                firstStat="99.86% first"
                bullets={[
                  "Every add, cancel & execution across native perps or HIP-3",
                  "2 live connections included (+$158/wk extra)",
                ]}
                accent={PAL.sapphireBright}
                lightX={lx}
                lightY={120}
              />
            </div>
            <TelemetryFooter text="FULL L2/L3 DEPTH · EVERY ADD, CANCEL & FILL BEFORE PUBLIC API" dark />
          </AbsoluteFill>
        );
      })()}

      {/* =====================================================================
          ACT 3 — BEAT 7 (f 366..406, 12.20-13.53s): GENERATED 3D RLNC MULTI-PATH NODE MESH (Three.js!)
          + Spatial AR Readouts (MengTo `design-spatial-ar-readouts` + `light-photorealistic-threejs-sets`)
         ===================================================================== */}
      {frame >= 366 && frame < 406 && (() => {
        const lf = frame - 366;
        const rev = spring({ frame: lf, fps, config: { damping: 16, stiffness: 180 } });
        return (
          <AbsoluteFill style={{ background: PAL.obsidianBg }}>
            <ArchitecturalGrid dark />
            <SignalStudio3D mode="rlnc_mesh" localFrame={lf} />

            {/* Clean Top Architectural Title */}
            <div
              style={{
                position: "absolute",
                top: 64,
                left: 84,
                opacity: rev,
                transform: `translateY(${(1 - rev) * 14}px)`,
                zIndex: 15,
              }}
            >
              <HairlineTag index="RLNC" label="MULTI-PATH PROPAGATION LAYER" dark accent={PAL.emerald} />
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 64,
                  fontWeight: 900,
                  color: "#F8FAFC",
                  letterSpacing: "-0.03em",
                  marginTop: 14,
                }}
              >
                GLOBAL EDGE RELAY
              </div>
            </div>

            {/* Spatial AR Callout: Left Node (Tokyo) positioned cleanly in lower-left open zone */}
            <div
              style={{
                position: "absolute",
                left: 84,
                bottom: 108,
                padding: "16px 24px",
                borderLeft: `2px solid ${PAL.emerald}`,
                background: "rgba(10, 15, 26, 0.82)",
                borderTop: "1px solid rgba(148,163,184,0.14)",
                borderRight: "1px solid rgba(148,163,184,0.14)",
                borderBottom: "1px solid rgba(148,163,184,0.14)",
                borderRadius: "0 12px 12px 0",
                opacity: rev,
                zIndex: 15,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: PAL.emerald, letterSpacing: "0.14em" }}>
                NODE // TOKYO
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, fontWeight: 800, color: "#F8FAFC", marginTop: 4 }}>
                ~90MS
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: "#94A3B8", marginTop: 2 }}>
                HYPERLIQUID · ROBINHOOD 37MS
              </div>
            </div>

            {/* Spatial AR Callout: Right Node (US) positioned cleanly in lower-right open zone */}
            <div
              style={{
                position: "absolute",
                right: 84,
                bottom: 108,
                padding: "16px 24px",
                borderRight: `2px solid ${PAL.sapphireBright}`,
                background: "rgba(10, 15, 26, 0.82)",
                borderTop: "1px solid rgba(148,163,184,0.14)",
                borderLeft: "1px solid rgba(148,163,184,0.14)",
                borderBottom: "1px solid rgba(148,163,184,0.14)",
                borderRadius: "12px 0 0 12px",
                textAlign: "right",
                opacity: rev,
                zIndex: 15,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: PAL.sapphireBright, letterSpacing: "0.14em" }}>
                NODE // US-EAST
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, fontWeight: 800, color: "#F8FAFC", marginTop: 4 }}>
                ~110MS
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: "#94A3B8", marginTop: 2 }}>
                99.86% TRADES FIRST
              </div>
            </div>

            <TelemetryFooter text="ALPHA PARTNER · JOIN BEFORE DEC 31 · PRICE LOCKED 3 MONTHS" dark />
          </AbsoluteFill>
        );
      })()}

      {/* =====================================================================
          ACT 3 — BEAT 8 (f 406..442, 13.53-14.73s): CLEAN DUAL HERO #2 — "NO / LATENCY"
         ===================================================================== */}
      {frame >= 406 && frame < 442 && (() => {
        const lf = frame - 406;
        const p1 = spring({ frame: lf, fps, config: { damping: 14, stiffness: 220 } });
        const hasSecond = lf >= 17;
        const p2 = hasSecond ? spring({ frame: lf - 17, fps, config: { damping: 13, stiffness: 230 } }) : 0;
        const shiftLeft = hasSecond ? interpolate(p2, [0, 1], [0, -340]) : 0;

        return (
          <AbsoluteFill style={{ background: PAL.alabasterBg, alignItems: "center", justifyContent: "center" }}>
            <ArchitecturalGrid dark={false} />
            <div
              style={{
                position: "absolute",
                top: 48,
                fontFamily: FONT_DISPLAY,
                fontSize: 380,
                fontWeight: 900,
                color: "rgba(16, 22, 36, 0.085)",
                lineHeight: 0.85,
                letterSpacing: "-0.04em",
              }}
            >
              NO
            </div>

            <div
              style={{
                position: "absolute",
                bottom: 185,
                width: hasSecond ? 1020 : 480,
                height: 44,
                borderRadius: "50%",
                background: "radial-gradient(ellipse, rgba(16,22,36,0.22) 0%, transparent 70%)",
              }}
            />

            <Img
              src={staticFile("signal_mix/opt_katana.png")}
              style={{
                position: "absolute",
                height: 620,
                objectFit: "contain",
                transform: `translateX(${shiftLeft}px) translateY(-28px) scale(${0.84 + p1 * 0.16})`,
                filter: "drop-shadow(0 24px 28px rgba(15,23,42,0.22))",
                zIndex: 14,
              }}
            />

            {hasSecond && (
              <Img
                src={staticFile("signal_mix/jultoshi_phantom.png")}
                style={{
                  position: "absolute",
                  height: 610,
                  objectFit: "contain",
                  transform: `translateX(${interpolate(p2, [0, 1], [1160, 355])}px) translateY(-28px) scale(${0.86 + p2 * 0.14})`,
                  filter: "drop-shadow(0 24px 28px rgba(15,23,42,0.22))",
                  zIndex: 16,
                }}
              />
            )}

            {hasSecond && (
              <div
                style={{
                  position: "absolute",
                  bottom: 84,
                  fontFamily: FONT_DISPLAY,
                  fontSize: 96,
                  fontWeight: 900,
                  color: PAL.inkDark,
                  letterSpacing: "-0.03em",
                  transform: `scale(${0.86 + p2 * 0.14})`,
                  zIndex: 20,
                }}
              >
                ZERO <span style={{ color: PAL.sapphire }}>LATENCY</span>
              </div>
            )}

            <TelemetryFooter text="ANY MACHINE · ONE API KEY · BUILT FOR SYSTEMATIC TRADERS" dark={false} />
          </AbsoluteFill>
        );
      })()}

      {/* =====================================================================
          ACT 3 — BEAT 9 (f 442..472, 14.73-15.73s): 3-TIER ADJACENT FLASHLIGHT PRICING SUITE
          (Exact MengTo `gradient-border-flashlight` single pointer light sweeping across all 3 card rims!)
         ===================================================================== */}
      {frame >= 442 && frame < 472 && (() => {
        const lf = frame - 442;
        const pop = spring({ frame: lf, fps, config: { damping: 15, stiffness: 210 } });
        // Single unified light coordinate in viewport X sweeping across all 3 adjacent cards (0..1760px)
        const globalLightX = interpolate(lf, [0, 29], [80, 1680]);
        const cardW = 520;
        const gap = 32;
        const leftStart = (1920 - (cardW * 3 + gap * 2)) / 2;

        return (
          <AbsoluteFill style={{ background: PAL.obsidianBg, alignItems: "center", justifyContent: "center" }}>
            <ArchitecturalGrid dark />
            <div style={{ position: "absolute", top: 68 }}>
              <HairlineTag index="PRICING" label="TRANSPARENT WEEKLY PLANS · SAVE UP TO 67% MONTHLY" dark accent={PAL.sapphireBright} />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "stretch",
                width: "100%",
                gap,
                marginTop: 48,
                transform: `scale(${0.93 + pop * 0.07})`,
                opacity: pop,
                zIndex: 10,
              }}
            >
              <GlassPricingCard
                venue="ROBINHOOD CHAIN"
                tier="Sequencer Feed"
                price="$168"
                unit="/ wk"
                leadStat="~37 ms"
                firstStat="98.8%"
                bullets={["2 live connections included", "Tokyo endpoints live"]}
                accent={PAL.emerald}
                lightX={globalLightX - leftStart}
                lightY={110}
                width={cardW}
                compact
              />
              <GlassPricingCard
                venue="HYPERLIQUID"
                tier="Top of Book"
                price="$189"
                unit="/ wk"
                leadStat="90–110 ms"
                firstStat="99.86%"
                bullets={["Native Perps or HIP-3", "2 live connections included"]}
                accent={PAL.sapphireBright}
                lightX={globalLightX - (leftStart + cardW + gap)}
                lightY={110}
                width={cardW}
                compact
              />
              <GlassPricingCard
                venue="HYPERLIQUID"
                tier="Full Order Book"
                price="$630"
                unit="/ wk"
                leadStat="~100 ms"
                firstStat="99.86%"
                bullets={["Every add, cancel & fill", "2 live connections included"]}
                accent="#A78BFA"
                lightX={globalLightX - (leftStart + (cardW + gap) * 2)}
                lightY={110}
                width={cardW}
                compact
              />
            </div>
            <TelemetryFooter text="PAY BY CARD OR USDC · 3-MONTH ALPHA PARTNER PRICE LOCK BEFORE DEC 31" dark />
          </AbsoluteFill>
        );
      })()}

      {/* =====================================================================
          ACT 3 — BEAT 10 FINALE (f 472..507, 15.73-16.90s): 3D CHROME STUDIO FINALE — "START -> FOR -> $1"
         ===================================================================== */}
      {frame >= 472 && (() => {
        const lf = frame - 472;
        const wordIdx = lf < 10 ? 0 : lf < 20 ? 1 : 2;
        const words = ["START", "FOR", "$1"];
        const wFrame = wordIdx === 0 ? lf : wordIdx === 1 ? lf - 10 : lf - 20;
        const pop = spring({ frame: wFrame, fps, config: { damping: 14, stiffness: 230 } });
        const sweep = interpolate(wFrame, [0, 14], [-10, 120], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <AbsoluteFill style={{ background: PAL.obsidianBg, alignItems: "center", justifyContent: "center" }}>
            <ArchitecturalGrid dark />
            <SignalStudio3D mode="chrome_ribbon" localFrame={lf} />

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 32,
                transform: `scale(${0.86 + pop * 0.14})`,
                zIndex: 15,
              }}
            >
              <ChromeBevelText
                text={words[wordIdx]}
                fontSize={wordIdx === 2 ? 290 : 210}
                sweepPos={sweep}
                letterSpacing="-0.03em"
              />

              {wordIdx === 2 && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 20,
                    padding: "18px 40px",
                    borderRadius: 16,
                    background: "rgba(16, 22, 36, 0.88)",
                    border: "1px solid rgba(148, 163, 184, 0.28)",
                    boxShadow: "0 20px 50px rgba(0, 0, 0, 0.45)",
                  }}
                >
                  <Img src={staticFile("signal_mix/opt_logo_white.png")} style={{ height: 34, objectFit: "contain" }} />
                  <span style={{ fontFamily: FONT_MONO, fontSize: 28, fontWeight: 700, color: "#F8FAFC", letterSpacing: "0.06em" }}>
                    getoptimum.xyz/pricing
                  </span>
                </div>
              )}
            </div>

            <TelemetryFooter text="OPTIMUM SIGNAL · 24H TRIAL FOR $1 · HYPERLIQUID & ROBINHOOD CHAIN" dark />
          </AbsoluteFill>
        );
      })()}

      {/* CINEMA LETTERBOX BARS (Act 1 & Act 2 ONLY — snaps open cleanly at f 171!) */}
      {isLetterboxed && (
        <>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 140, background: "#05070C", zIndex: 80 }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 140, background: "#05070C", zIndex: 80 }} />
        </>
      )}
    </AbsoluteFill>
  );
};
