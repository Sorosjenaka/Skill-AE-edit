import React from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";

interface GeneratedMarketTerminalProps {
  localFrame: number;
  fontDisplay: string;
  fontSans: string;
  fontMono: string;
}

/**
 * Generated Institutional Market Orderbook & Latency Race Cockpit
 * Replaces raw muddy dark screenshots with a razor-sharp, single-focus glassmorphic terminal.
 * Applies:
 * - MengTo `project-scan-ui`: unified optical scan beam that reveals the surface & settles cleanly to 0
 * - MengTo `gradient-border-flashlight`: single moving 260px pale-ice radial spotlight illuminating the 1px rim
 * - MengTo `design-spatial-ar-readouts`: clean corner registration brackets, hairline ticks, zero noisy pill clutter
 */
export const GeneratedMarketTerminal: React.FC<GeneratedMarketTerminalProps> = ({
  localFrame,
  fontDisplay,
  fontSans,
  fontMono,
}) => {
  const { fps } = useVideoConfig();
  const enter = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 200 } });

  // Unified optical scan sweep (0..18f) settling cleanly to 0 intensity on frame 19+
  const scanP = interpolate(localFrame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const scanAlpha = interpolate(localFrame, [0, 4, 15, 20], [0, 0.75, 0.45, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Sweeping flashlight coordinates across the card rim (gradient-border-flashlight rule)
  const lightX = interpolate(localFrame, [0, 34], [140, 1280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lightY = 120 + Math.sin(localFrame * 0.14) * 95;

  // Deterministic live ticking orderbook prices & depth (zero random flicker!)
  const tickStep = Math.floor(localFrame / 3);
  const midPrice = 96420.5 + ((tickStep % 5) - 2) * 1.5;

  const asks = [
    { px: (midPrice + 6.0).toFixed(1), sz: (14.8 + ((tickStep * 7) % 9) * 0.6).toFixed(2), pct: 74 },
    { px: (midPrice + 4.0).toFixed(1), sz: (9.4 + ((tickStep * 3) % 7) * 0.5).toFixed(2), pct: 52 },
    { px: (midPrice + 2.0).toFixed(1), sz: (21.6 + ((tickStep * 5) % 8) * 0.7).toFixed(2), pct: 86 },
  ];
  const bids = [
    { px: (midPrice - 1.0).toFixed(1), sz: (26.4 + ((tickStep * 4) % 9) * 0.8).toFixed(2), pct: 92 },
    { px: (midPrice - 3.0).toFixed(1), sz: (17.2 + ((tickStep * 6) % 7) * 0.5).toFixed(2), pct: 68 },
    { px: (midPrice - 5.0).toFixed(1), sz: (11.9 + ((tickStep * 2) % 6) * 0.4).toFixed(2), pct: 46 },
  ];

  // Real-time latency race bar: Optimum hits 100% immediately, Public API trails 110ms behind
  const optRace = interpolate(localFrame, [3, 12], [12, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.exp),
  });
  const pubRace = interpolate(localFrame, [11, 30], [8, 62], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const panelW = 1420;
  const panelH = 740;

  return (
    <div
      style={{
        position: "relative",
        width: panelW,
        height: panelH,
        borderRadius: 24,
        transform: `scale(${0.92 + enter * 0.08})`,
        opacity: enter,
      }}
    >
      {/* 1px Gradient Border Flashlight Rim (MengTo gradient-border-flashlight) */}
      <div
        style={{
          position: "absolute",
          inset: -1.5,
          borderRadius: 25.5,
          background: `radial-gradient(320px circle at ${lightX}px ${lightY}px, rgba(160, 196, 255, 0.72), rgba(75, 123, 255, 0.18) 45%, rgba(148, 163, 184, 0.14) 100%)`,
          pointerEvents: "none",
        }}
      />

      {/* Main Frosted Obsidian Glass Chassis */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: 24,
          background: "linear-gradient(155deg, #101624 0%, #0B0F19 55%, #0E1422 100%)",
          boxShadow: "0 36px 90px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          padding: "36px 44px",
          boxSizing: "border-box",
        }}
      >
        {/* Subtle interior radial light falloff catching same moving light source (10% opacity max — text stays razor legible!) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(380px circle at ${lightX}px ${lightY}px, rgba(120, 165, 255, 0.09), transparent 70%)`,
            pointerEvents: "none",
          }}
        />

        {/* Spatial AR Registration Corner Brackets (design-spatial-ar-readouts) */}
        {[
          { top: 16, left: 16, bT: true, bL: true },
          { top: 16, right: 16, bT: true, bR: true },
          { bottom: 16, left: 16, bB: true, bL: true },
          { bottom: 16, right: 16, bB: true, bR: true },
        ].map((c, idx) => (
          <div
            key={idx}
            style={{
              position: "absolute",
              top: c.top,
              bottom: c.bottom,
              left: c.left,
              right: c.right,
              width: 18,
              height: 18,
              borderTop: c.bT ? "1.5px solid rgba(148,163,184,0.45)" : undefined,
              borderBottom: c.bB ? "1.5px solid rgba(148,163,184,0.45)" : undefined,
              borderLeft: c.bL ? "1.5px solid rgba(148,163,184,0.45)" : undefined,
              borderRight: c.bR ? "1.5px solid rgba(148,163,184,0.45)" : undefined,
              pointerEvents: "none",
            }}
          />
        ))}

        {/* Top Bar: Single Clean Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: 22,
            borderBottom: "1px solid rgba(148, 163, 184, 0.14)",
            zIndex: 4,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: "#10B981",
                boxShadow: "0 0 12px rgba(16,185,129,0.7)",
              }}
            />
            <span
              style={{
                fontFamily: fontMono,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: "#E2E8F0",
              }}
            >
              OPTIMUM SIGNAL // HYPERLIQUID LIVE FEED
            </span>
          </div>
          <span
            style={{
              fontFamily: fontMono,
              fontSize: 18,
              fontWeight: 500,
              letterSpacing: "0.1em",
              color: "#64748B",
            }}
          >
            BTC-PERP · TOKYO / US ENDPOINTS
          </span>
        </div>

        {/* Main 2-Column Body: Focused Orderbook Ladder (Left) + Latency Advantage Telemetry (Right) */}
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "1.12fr 0.88fr",
            gap: 44,
            paddingTop: 28,
            zIndex: 4,
          }}
        >
          {/* LEFT: Crisp Animated Orderbook Ladder */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: fontMono,
                fontSize: 15,
                letterSpacing: "0.14em",
                color: "#64748B",
                marginBottom: 8,
              }}
            >
              <span>PRICE (USD)</span>
              <span>DEPTH (BTC)</span>
            </div>

            {/* ASKS */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {asks.map((row, idx) => (
                <div
                  key={idx}
                  style={{
                    position: "relative",
                    height: 54,
                    borderRadius: 10,
                    background: "rgba(244, 63, 94, 0.05)",
                    border: "1px solid rgba(244, 63, 94, 0.14)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 20px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      right: 0,
                      top: 0,
                      bottom: 0,
                      width: `${row.pct}%`,
                      background: "linear-gradient(90deg, transparent, rgba(244, 63, 94, 0.18))",
                    }}
                  />
                  <span style={{ fontFamily: fontMono, fontSize: 24, fontWeight: 700, color: "#FB7185", zIndex: 2 }}>
                    {row.px}
                  </span>
                  <span style={{ fontFamily: fontMono, fontSize: 22, fontWeight: 500, color: "#CBD5E1", zIndex: 2 }}>
                    {row.sz}
                  </span>
                </div>
              ))}
            </div>

            {/* Live Mid-Price Spread Strip */}
            <div
              style={{
                margin: "12px 0",
                padding: "14px 20px",
                borderRadius: 12,
                background: "rgba(75, 123, 255, 0.09)",
                border: "1px solid rgba(75, 123, 255, 0.28)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
              }}
            >
              <span style={{ fontFamily: fontMono, fontSize: 34, fontWeight: 700, color: "#F8FAFC" }}>
                ${midPrice.toFixed(1)}
              </span>
              <span style={{ fontFamily: fontMono, fontSize: 17, fontWeight: 700, color: "#60A5FA", letterSpacing: "0.08em" }}>
                DIRECT STREAM · ZERO POLLING
              </span>
            </div>

            {/* BIDS */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {bids.map((row, idx) => (
                <div
                  key={idx}
                  style={{
                    position: "relative",
                    height: 54,
                    borderRadius: 10,
                    background: "rgba(16, 185, 129, 0.05)",
                    border: "1px solid rgba(16, 185, 129, 0.16)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 20px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      right: 0,
                      top: 0,
                      bottom: 0,
                      width: `${row.pct}%`,
                      background: "linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.2))",
                    }}
                  />
                  <span style={{ fontFamily: fontMono, fontSize: 24, fontWeight: 700, color: "#34D399", zIndex: 2 }}>
                    {row.px}
                  </span>
                  <span style={{ fontFamily: fontMono, fontSize: 22, fontWeight: 500, color: "#CBD5E1", zIndex: 2 }}>
                    {row.sz}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Clean Latency Race & First-Fill Metric */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              paddingLeft: 32,
              borderLeft: "1px solid rgba(148, 163, 184, 0.14)",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: fontMono,
                  fontSize: 16,
                  letterSpacing: "0.16em",
                  color: "#60A5FA",
                  marginBottom: 10,
                }}
              >
                EXECUTION ADVANTAGE
              </div>
              <div
                style={{
                  fontFamily: fontDisplay,
                  fontSize: 82,
                  fontWeight: 900,
                  lineHeight: 0.96,
                  color: "#F8FAFC",
                  letterSpacing: "-0.03em",
                }}
              >
                99.86%
              </div>
              <div
                style={{
                  fontFamily: fontSans,
                  fontSize: 24,
                  fontWeight: 600,
                  color: "#94A3B8",
                  marginTop: 8,
                }}
              >
                Trades received before Public API
              </div>
            </div>

            {/* Measured Latency Race Bars */}
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontFamily: fontMono, fontSize: 17, fontWeight: 700, color: "#F8FAFC" }}>
                    OPTIMUM SIGNAL
                  </span>
                  <span style={{ fontFamily: fontMono, fontSize: 17, fontWeight: 700, color: "#34D399" }}>
                    -110MS LEAD
                  </span>
                </div>
                <div style={{ height: 14, borderRadius: 7, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                  <div
                    style={{
                      height: "100%",
                      width: `${optRace}%`,
                      borderRadius: 7,
                      background: "linear-gradient(90deg, #3B66FF 0%, #34D399 100%)",
                    }}
                  />
                </div>
              </div>

              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontFamily: fontMono, fontSize: 17, fontWeight: 500, color: "#94A3B8" }}>
                    PUBLIC API FEED
                  </span>
                  <span style={{ fontFamily: fontMono, fontSize: 17, fontWeight: 500, color: "#FB7185" }}>
                    +110MS LAG
                  </span>
                </div>
                <div style={{ height: 14, borderRadius: 7, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                  <div
                    style={{
                      height: "100%",
                      width: `${pubRace}%`,
                      borderRadius: 7,
                      background: "rgba(244, 63, 94, 0.55)",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Clean Bottom Metadata Rule */}
            <div
              style={{
                paddingTop: 18,
                borderTop: "1px solid rgba(148, 163, 184, 0.14)",
                display: "flex",
                justifyContent: "space-between",
                fontFamily: fontMono,
                fontSize: 16,
                color: "#94A3B8",
              }}
            >
              <span>ROBINHOOD ~37MS</span>
              <span>HYPERLIQUID ~100MS</span>
            </div>
          </div>
        </div>

        {/* Single Unified Optical Scan Line (project-scan-ui: settles cleanly to 0!) */}
        {scanAlpha > 0.01 && (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: `${scanP * 100}%`,
              height: 2,
              background: "linear-gradient(90deg, transparent, rgba(147, 197, 253, 0.9), transparent)",
              boxShadow: "0 0 18px rgba(96, 165, 250, 0.55)",
              opacity: scanAlpha,
              pointerEvents: "none",
              zIndex: 20,
            }}
          />
        )}
      </div>
    </div>
  );
};
