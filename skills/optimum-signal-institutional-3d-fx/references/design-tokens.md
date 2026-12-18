# Design Tokens & Adaptation Checklist — `optimum-signal-institutional-3d-fx`

## 1. Calibrated Palette Tokens
| Token | Value | Role |
| --- | --- | --- |
| `alabasterBg` | `radial-gradient(ellipse 85% 75% at 45% 28%, #F6F8FC 0%, #E7ECF4 58%, #D8E0EC 100%)` | Light studio beats (Act 1, B1, B3, B5, B8) |
| `obsidianBg` | `radial-gradient(ellipse 75% 65% at 50% 24%, #172034 0%, #0D121D 58%, #070A11 100%)` | Dark studio beats (Act 2, B2, B4, B6, B7, B9, B10) |
| `inkDark` | `#101624` | Primary display ink on Alabaster |
| `titaniumSide` | `#7C8AA3` | 3D extrusion side on dark ink |
| `sapphire` | `#2F5BFF` / `#6088FF` | Primary brand/CTA accent |
| `emerald` | `#10B981` / `#34D399` | Speed lead, live bids, Tokyo node |
| `crimson` | `#C81E1E` / `#5C0D0D` | Problem/lag warning ONLY (`110MS TOO LATE`) |
| `chromeBevel` | `linear-gradient(180deg, #E8F0FC 0%, #B8CBE8 26%, #28354E 47%, #F8FAFC 53%, #B6C5DC 74%, #52688F 100%)` | MengTo dark-horizon metallic bevel |

## 2. Three.js Lighting Rig Constants
- Renderer: `ACESFilmicToneMapping`, `toneMappingExposure: 1.02`, `SRGBColorSpace`.
- Studio Env (`PMREMGenerator`): Overhead softbox `(1.4, 1.5, 1.75)`, left cool cobalt rim strip `(0.55, 0.78, 1.45)`, right white strip `(0.95, 1.0, 1.12)`, dark floor bounce `(0.18, 0.24, 0.38)` over `#0B0F18` void.
- Direct Lights: Key `DirectionalLight(0xeef4ff, 1.45)` at `(-3.5, 6.0, 5.5)`, Rim `PointLight(0x4b7bff, 4.5, 18, 1.8)`, Fill `DirectionalLight(0x64748b, 0.55)`.
- Satin Brushed Chrome Material: `color: 0xd8e2f2`, `metalness: 0.92`, `roughness: 0.24`, `envMapIntensity: 1.05`.
- Seamless Peanut Lathe Profile: `r(u) = sin(u) * (1.16 - 0.58 * sin(u)^3.2)`, `y(u) = -cos(u) * 1.82` (`96` profile steps × `72` radial segments).

## 3. Adaptation Checklist for New Products/Campaigns
1. Swap verified product pricing, latency metrics, and venue labels inside `GlassPricingCard` and `GeneratedMarketTerminal.tsx`.
2. Replace `opt_logo_white.png` and canonical squad PNGs (`opt_dj.png`, `flash_lightning.png`, `opt_katana.png`, `jultoshi_phantom.png`) — maintain `0%` pose recycling across beats.
3. Never include internal words (`GENERATED`, `PLACEHOLDER`, `DEMO`) in `TelemetryFooter`.
4. Always run a 4-frame lighting/3D/alignment visual gate (`105`, `145`, `285`, `388`, `458`) before launching the full 507-frame render.
