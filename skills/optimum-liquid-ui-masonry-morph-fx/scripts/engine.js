import * as THREE from './three.module.js';

const W = 1920;
const H = 1080;

const glCanvas = document.getElementById('glCanvas');
const mainCanvas = document.getElementById('mainCanvas');
const ctx = mainCanvas.getContext('2d', { alpha: true });

// =========================================================================
// OFFICIAL OPTIMUM X PALETTE (#232731 Obsidian Slate + Liquid-Chrome Silver)
// =========================================================================
const OPT_SLATE = '#232731';
const OPT_DARK  = '#14171F';
const OPT_STEEL = '#5B6475';

// =========================================================================
// 1. REAL-TIME GPU WEBGL 1080p 3D LIQUID-CHROME METABALLS (RTX 3050 Studio Shader)
// =========================================================================
const GL_W = 1920;
const GL_H = 1080;
const renderer = new THREE.WebGLRenderer({
  canvas: glCanvas,
  antialias: true,
  alpha: true,
  preserveDrawingBuffer: true,
  powerPreference: 'high-performance'
});
renderer.setSize(GL_W, GL_H, false);
renderer.setPixelRatio(1);

// Expose active GPU renderer string for verification
try {
  const gl = renderer.getContext();
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  window.__GL_INFO = dbg
    ? `${gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL)} | ${gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)}`
    : gl.getParameter(gl.RENDERER);
} catch (e) {
  window.__GL_INFO = 'webgl-fallback';
}

const glScene = new THREE.Scene();
const glCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

const uMetaball = {
  uTime: { value: 0.0 },
  uRes: { value: new THREE.Vector2(GL_W, GL_H) },
  uOpacity: { value: 0.98 },
  uDarkMode: { value: 0.0 },
  uBeatEnergy: { value: 0.0 },
  uScrollOffset: { value: 0.0 },
  uInwardPull: { value: 0.0 },
};

const metaballFrag = /* glsl */ `
precision highp float;
uniform float uTime;
uniform vec2 uRes;
uniform float uOpacity;
uniform float uDarkMode;
uniform float uBeatEnergy;
uniform float uScrollOffset;
uniform float uInwardPull;

// Polynomial smooth minimum for tight, sensual liquid-surface tension necks
float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

float sdSphere(vec3 p, vec3 c, float r) {
  return length(p - c) - r;
}

// 14-Metaball Authentic Optimum X Liquid-Chrome Choreography:
// Distinct sculpted lobes (1-orb -> 2-peanut -> 3-trefoil -> 4-quatrefoil)
// + crisp orbiting droplets that snap-split & re-fuse with silky liquid necks!
float mapScene(vec3 p) {
  float t = uTime * 1.24;
  float pulse = 1.0 + uBeatEnergy * 0.18;
  float spread = 1.0 + uBeatEnergy * 0.30;
  float xEdge = mix(1.66, 1.38, uInwardPull);
  float yFlow = sin(uScrollOffset * 0.85) * 0.16;

  // =========================================================================
  // LEFT LIQUID SCULPTURE + DETACHING DROPLETS (7 spheres)
  // =========================================================================
  vec3 lCore = vec3(-xEdge + 0.08 * sin(t * 0.72), 0.18 + 0.22 * sin(t * 0.56) - yFlow, 0.02 * cos(t * 0.8));

  // Crisp lobe radii that open into distinct Optimum peanut / trefoil / quatrefoil shapes
  float lA = (0.19 + 0.15 * (0.5 + 0.5 * sin(t * 1.18))) * spread;
  float lB = (0.18 + 0.16 * (0.5 + 0.5 * cos(t * 0.94 + 1.1))) * spread;
  float lC = (0.16 + 0.18 * (0.5 + 0.5 * sin(t * 0.86 + 2.4))) * spread;

  vec3 l1 = lCore + vec3(cos(t * 0.96) * lA, sin(t * 0.96) * lA, 0.05 * sin(t * 1.2));
  vec3 l2 = lCore + vec3(cos(t * 0.96 + 2.094) * lB, sin(t * 0.96 + 2.094) * lB, -0.05 * cos(t));
  vec3 l3 = lCore + vec3(cos(t * 0.96 + 4.188) * lC, sin(t * 0.96 + 4.188) * lC, 0.04 * sin(t * 0.9));

  // Lower-left secondary liquid pair (morphs sphere <-> peanut <-> split!)
  vec3 lPool = vec3(-xEdge + 0.05 + 0.11 * cos(t * 0.68 + 0.8), -0.52 + 0.20 * cos(t * 0.74) - yFlow * 0.75, -0.02);
  float lSplit = 0.17 + 0.16 * (0.5 + 0.5 * sin(t * 1.42));
  vec3 lPoolSat = lPool + vec3(cos(t * 1.05) * lSplit, sin(t * 1.05) * lSplit, 0.04 * sin(t * 1.4));

  // Fast Runner Micro-Droplet shooting between upper & lower clusters!
  float runL = 0.5 + 0.5 * sin(t * 1.65);
  vec3 lRunner = mix(lCore, lPool, runL) + vec3(0.18 * sin(runL * 3.14159), 0.0, 0.06);

  float dL = sdSphere(p, lCore, 0.145 * pulse);
  dL = smin(dL, sdSphere(p, l1, 0.125 * pulse), 0.165);
  dL = smin(dL, sdSphere(p, l2, 0.118 * pulse), 0.160);
  dL = smin(dL, sdSphere(p, l3, 0.105 * pulse), 0.155);
  dL = smin(dL, sdSphere(p, lPool, 0.140 * pulse), 0.175);
  dL = smin(dL, sdSphere(p, lPoolSat, 0.105 * pulse), 0.155);
  dL = smin(dL, sdSphere(p, lRunner, 0.078 * pulse), 0.140);

  // =========================================================================
  // RIGHT LIQUID SCULPTURE + DETACHING DROPLETS (7 spheres, counter-phase)
  // =========================================================================
  vec3 rCore = vec3(xEdge + 0.08 * cos(t * 0.68 + 0.7), -0.14 + 0.24 * cos(t * 0.54 + 0.5) + yFlow, -0.02 * sin(t * 0.75));

  float rA = (0.18 + 0.16 * (0.5 + 0.5 * cos(t * 1.12 + 0.4))) * spread;
  float rB = (0.19 + 0.15 * (0.5 + 0.5 * sin(t * 0.98 + 1.8))) * spread;
  float rC = (0.17 + 0.17 * (0.5 + 0.5 * cos(t * 0.88 + 3.1))) * spread;

  vec3 r1 = rCore + vec3(cos(-t * 0.94 + 0.5) * rA, sin(-t * 0.94 + 0.5) * rA, 0.05 * cos(t * 1.1));
  vec3 r2 = rCore + vec3(cos(-t * 0.94 + 2.6) * rB, sin(-t * 0.94 + 2.6) * rB, -0.04 * sin(t * 1.3));
  vec3 r3 = rCore + vec3(cos(-t * 0.94 + 4.7) * rC, sin(-t * 0.94 + 4.7) * rC, 0.03 * cos(t * 0.85));

  // Upper-right secondary liquid pair
  vec3 rPool = vec3(xEdge - 0.05 + 0.11 * sin(t * 0.64 + 1.9), 0.54 + 0.19 * sin(t * 0.70 + 1.2) + yFlow * 0.75, 0.03);
  float rSplit = 0.16 + 0.17 * (0.5 + 0.5 * cos(t * 1.36 + 0.7));
  vec3 rPoolSat = rPool + vec3(-cos(t * 1.02) * rSplit, sin(t * 1.02) * rSplit, -0.04 * cos(t * 1.4));

  // Fast Runner Micro-Droplet on right side
  float runR = 0.5 + 0.5 * cos(t * 1.56 + 0.9);
  vec3 rRunner = mix(rPool, rCore, runR) + vec3(-0.18 * sin(runR * 3.14159), 0.0, 0.06);

  float dR = sdSphere(p, rCore, 0.145 * pulse);
  dR = smin(dR, sdSphere(p, r1, 0.125 * pulse), 0.165);
  dR = smin(dR, sdSphere(p, r2, 0.118 * pulse), 0.160);
  dR = smin(dR, sdSphere(p, r3, 0.105 * pulse), 0.155);
  dR = smin(dR, sdSphere(p, rPool, 0.138 * pulse), 0.175);
  dR = smin(dR, sdSphere(p, rPoolSat, 0.105 * pulse), 0.155);
  dR = smin(dR, sdSphere(p, rRunner, 0.078 * pulse), 0.140);

  return min(dL, dR);
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(0.0010, -0.0010);
  return normalize(
    e.xyy * mapScene(p + e.xyy) + e.yyx * mapScene(p + e.yyx) +
    e.yxy * mapScene(p + e.yxy) + e.xxx * mapScene(p + e.xxx)
  );
}

// Exact Optimum X Satin Brushed-Silver 3D Studio Shading (with SDF Ambient Occlusion in crevices!)
vec3 evalStudioChrome(vec3 p, vec3 n, vec3 v) {
  float ndv = clamp(dot(n, v), 0.0, 1.0);
  vec3 r = reflect(-v, n);

  // SDF Ambient Occlusion darkens the saddle/crevices between fused lobes -> rich 3D sculpted volume!
  float ao1 = clamp(mapScene(p + n * 0.09) / 0.09, 0.0, 1.0);
  float ao2 = clamp(mapScene(p + n * 0.22) / 0.22, 0.0, 1.0);
  float ao = mix(0.62, 1.0, ao1 * 0.6 + ao2 * 0.4);

  // Smooth directional satin diffuse (gentle pearl-silver gradient across every sphere, never flat white!)
  float keyDiff = clamp(dot(n, normalize(vec3(0.24, 0.48, 0.84))) * 0.5 + 0.5, 0.0, 1.0);
  float fillDiff = clamp(dot(n, normalize(vec3(-0.55, -0.35, 0.76))) * 0.5 + 0.5, 0.0, 1.0);

  vec3 col = mix(vec3(0.46, 0.49, 0.55), vec3(0.92, 0.935, 0.955), pow(keyDiff, 1.15));
  col = mix(col, vec3(0.76, 0.79, 0.84), fillDiff * 0.24);

  // Authentic Optimum X deep charcoal-chrome studio horizon wrap around grazing edges!
  float darkBand = smoothstep(0.32, 0.74, 1.0 - ndv) * (1.0 - smoothstep(0.82, 0.98, 1.0 - ndv));
  float horizRef = exp(-pow((r.y + 0.18) * 4.2, 2.0)) * smoothstep(0.18, 0.65, 1.0 - ndv);
  col = mix(col, vec3(0.09, 0.11, 0.14), clamp(darkBand * 0.76 + horizRef * 0.34, 0.0, 0.84));

  // Apply crevice AO so saddle valleys look authentically 3D
  col *= ao;

  // Focused satin studio specular highlights (bright white ONLY at lobe crowns!)
  float specCrown = pow(max(dot(n, normalize(vec3(0.18, 0.42, 0.89))), 0.0), 14.0);
  float specSharp = pow(max(dot(r, normalize(vec3(-0.24, 0.68, 0.69))), 0.0), 28.0);
  col += vec3(0.16, 0.165, 0.175) * specCrown + vec3(0.22, 0.23, 0.25) * specSharp;

  // Crisp metallic edge bounce (clean rim separation on both alabaster & obsidian!)
  float fres = pow(1.0 - ndv, 3.6);
  vec3 rim = mix(vec3(0.84, 0.87, 0.92), vec3(0.92, 0.95, 1.00), uDarkMode);
  col = mix(col, rim, fres * (0.55 + 0.22 * uDarkMode));

  return clamp(col, 0.0, 1.0);
}

vec3 shadePixel(vec2 fragCoord, vec3 bg) {
  vec2 uv = (fragCoord - 0.5 * uRes) / uRes.y;
  // Center corridor early-out (0% metaballs in |uv.x| < 0.34 -> huge GPU speedup!)
  if (abs(uv.x) < 0.34) {
    return bg;
  }
  vec3 ro = vec3(uv * 2.15, 2.9);
  vec3 rd = normalize(vec3(uv * 0.11, -1.0));

  float dist = 0.0;
  bool hit = false;
  for (int i = 0; i < 64; i++) {
    vec3 p = ro + rd * dist;
    float h = mapScene(p);
    if (h < 0.0010) { hit = true; break; }
    dist += h * 0.95;
    if (dist > 5.8) break;
  }

  vec3 outCol = bg;
  if (hit) {
    vec3 p = ro + rd * dist;
    vec3 n = calcNormal(p);
    vec3 mat = evalStudioChrome(p, n, -rd);
    outCol = mix(bg, mat, uOpacity);
  } else if (uDarkMode < 0.99) {
    // Soft studio drop shadow on light alabaster background only
    vec3 sp = vec3((uv - vec2(0.015, -0.022)) * 2.15, 0.0);
    float sdSh = mapScene(sp);
    float shadow = (1.0 - smoothstep(-0.02, 0.19, sdSh)) * 0.15 * (1.0 - uDarkMode) * uOpacity;
    outCol = mix(bg, vec3(0.56, 0.60, 0.68), shadow);
  }
  return outCol;
}

void main() {
  vec2 uv0 = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float r2 = dot(uv0 * vec2(0.65, 0.9), uv0 * vec2(0.65, 0.9));
  vec3 bgLight = mix(vec3(0.985, 0.990, 0.996), vec3(0.860, 0.885, 0.918), clamp(r2 * 1.15, 0.0, 1.0));
  vec3 bgDark  = mix(vec3(0.195, 0.222, 0.282), vec3(0.055, 0.068, 0.095), clamp(r2 * 1.25, 0.0, 1.0));
  vec3 bg = mix(bgLight, bgDark, uDarkMode);

  // Fast 2x2 Rotated-Grid MSAA on GPU -> razor-sharp silky liquid edges, ZERO dark halo ring!
  vec3 c0 = shadePixel(gl_FragCoord.xy + vec2(-0.32, -0.18), bg);
  vec3 c1 = shadePixel(gl_FragCoord.xy + vec2( 0.32,  0.18), bg);
  vec3 c2 = shadePixel(gl_FragCoord.xy + vec2(-0.18,  0.32), bg);
  vec3 c3 = shadePixel(gl_FragCoord.xy + vec2( 0.18, -0.32), bg);
  vec3 col = 0.25 * (c0 + c1 + c2 + c3);

  gl_FragColor = vec4(col, 1.0);
}
`;

glScene.add(new THREE.Mesh(
  new THREE.PlaneGeometry(2, 2),
  new THREE.ShaderMaterial({
    uniforms: uMetaball,
    vertexShader: `void main() { gl_Position = vec4(position, 1.0); }`,
    fragmentShader: metaballFrag
  })
));

// =========================================================================
// 2. MATH & EASING HELPERS
// =========================================================================
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const prog = (t, t0, t1) => clamp((t - t0) / Math.max(1e-5, t1 - t0), 0, 1);

function easeOutCubic(x) { return 1 - Math.pow(1 - x, 3); }
function easeInCubic(x) { return x * x * x; }
function easeInOutCubic(x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
function easeOutBack(x, s = 1.55) {
  const c3 = s + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);
}

function roundRectPath(c, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + rad, y);
  c.arcTo(x + w, y, x + w, y + h, rad);
  c.arcTo(x + w, y + h, x, y + h, rad);
  c.arcTo(x, y + h, x, y, rad);
  c.arcTo(x, y, x + w, y, rad);
  c.closePath();
}

// Draw REAL Official 3D Sculpted Liquid-Chrome Optimum Logo (opt_logo_3d.png) with live 3D depth & sheen!
function drawOptimum3DLogo(c, cx, cy, targetW, tiltRad = 0, yawPhase = 0, darkShadow = true) {
  if (!ASSETS.logo3d) return;
  const aspect = ASSETS.logo3d.naturalHeight / ASSETS.logo3d.naturalWidth;
  const targetH = targetW * aspect;
  c.save();
  c.translate(cx, cy);
  c.rotate(tiltRad);
  const yawScaleX = 1.0 - Math.abs(Math.sin(yawPhase)) * 0.14;
  c.scale(yawScaleX, 1.0);

  // Subtle 3D volumetric back-extrusion depth shadow
  if (darkShadow) {
    c.shadowColor = 'rgba(15, 18, 26, 0.42)';
    c.shadowBlur = targetW * 0.14;
    c.shadowOffsetY = targetW * 0.06;
  }
  c.drawImage(ASSETS.logo3d, -targetW / 2, -targetH / 2, targetW, targetH);
  c.shadowColor = 'transparent';
  c.restore();
}

// Bake TRUE 3D Extruded Satin Liquid-Chrome Wordmark canvas once at startup!
function makeChrome3DWordmark(img) {
  if (!img) return null;
  const w = 1100;
  const h = Math.round(w * (img.naturalHeight / img.naturalWidth)) + 40;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');

  // Helper to tint wordmark cleanly
  const tint = (color) => {
    const t = document.createElement('canvas');
    t.width = w; t.height = h;
    const tg = t.getContext('2d');
    tg.drawImage(img, 0, 10, w - 24, h - 40);
    tg.globalCompositeOperation = 'source-in';
    tg.fillStyle = color;
    tg.fillRect(0, 0, w, h);
    return t;
  };

  // 1. Deep 3D extruded bevel stack (14 layers receding down-right!)
  const deepLayer = tint('#0B0E14');
  const midLayer  = tint('#333B4C');
  const rimLayer  = tint('#64748B');
  for (let i = 14; i >= 1; i--) {
    g.drawImage(i > 9 ? deepLayer : (i > 4 ? midLayer : rimLayer), i * 1.15, i * 1.45);
  }

  // 2. Satin Liquid-Chrome Metallic Front Face (rich multi-stop studio silver reflection!)
  const face = document.createElement('canvas');
  face.width = w; face.height = h;
  const fg = face.getContext('2d');
  fg.drawImage(img, 0, 10, w - 24, h - 40);
  fg.globalCompositeOperation = 'source-in';
  const metG = fg.createLinearGradient(0, 10, 0, h - 30);
  metG.addColorStop(0.00, '#FFFFFF');
  metG.addColorStop(0.28, '#E6ECF5');
  metG.addColorStop(0.52, '#9AA6B8');
  metG.addColorStop(0.62, '#F1F5F9');
  metG.addColorStop(0.88, '#CBD5E1');
  metG.addColorStop(1.00, '#64748B');
  fg.fillStyle = metG;
  fg.fillRect(0, 0, w, h);

  // Subtle top white specular inner highlight
  g.drawImage(face, 0, 0);
  return c;
}

// =========================================================================
// 3. ELASTIC LIQUID-WAVE TYPOGRAPHY ENGINE (Signature of Beat 1, 3, 6, 7)
// =========================================================================
function drawWaveText(c, text, cx, cy, fontSize, color, pIn, pOut, t, weight = 700, chroma = true) {
  c.save();
  c.font = `${weight} ${fontSize}px Archivo`;
  c.textBaseline = 'middle';
  c.textAlign = 'center';

  const chars = [...text];
  const widths = chars.map(ch => c.measureText(ch).width);
  const totalW = widths.reduce((a, b) => a + b, 0);
  let curX = cx - totalW / 2;

  for (let i = 0; i < chars.length; i++) {
    const frac = i / Math.max(1, chars.length - 1);
    // Per-character staggered elastic entrance & wave exit
    const ci = clamp((pIn * 1.45 - frac * 0.45), 0, 1);
    const co = clamp((pOut * 1.45 - frac * 0.45), 0, 1);
    const eIn = easeOutBack(ci, 1.35);
    const eOut = easeInCubic(co);

    const alpha = clamp(ci * 2.2, 0, 1) * (1 - eOut);
    if (alpha <= 0.01) { curX += widths[i]; continue; }

    // Elastic liquid wave amplitude decays cleanly to 0 as letter settles
    const energy = (1 - ci) + eOut * 1.3;
    const waveY = Math.sin(frac * 5.2 - t * 14.0) * 32 * energy + (1 - eIn) * 28 - eOut * 34;
    const waveRot = Math.cos(frac * 4.4 - t * 12.0) * 0.34 * energy;
    const sc = lerp(0.55, 1.0, clamp(eIn, 0, 1)) * lerp(1.0, 0.55, eOut);
    const xPos = curX + widths[i] / 2 + eOut * 22;

    c.save();
    c.translate(xPos, cy + waveY);
    c.rotate(waveRot);
    c.scale(sc, sc);

    // Subtle metallic slate/silver chromatic fringe while rippling (exact ref style!)
    if (chroma && energy > 0.06) {
      c.globalAlpha = alpha * 0.36 * clamp(energy, 0, 1);
      c.fillStyle = '#94A3B8';
      c.fillText(chars[i], 5 * energy, -3 * energy);
      c.fillStyle = '#38BDF8';
      c.fillText(chars[i], -4 * energy, 2 * energy);
    }

    c.globalAlpha = alpha;
    c.fillStyle = color;
    c.fillText(chars[i], 0, 0);
    c.restore();

    curX += widths[i];
  }
  c.restore();
}

// =========================================================================
// 4. PRE-BAKED 6-CHARACTER FULL SQUAD + OPTIMUM SIGNAL MASONRY CARD DECK
// =========================================================================
const ASSETS = {};
const CARD_SPRITES = [];
const CARD_SPRITES_BLUR = [];

function makeVertBlurSprite(srcCanvas) {
  const cw = srcCanvas.width;
  const ch = srcCanvas.height;
  const padY = 54;
  const c = document.createElement('canvas');
  c.width = cw;
  c.height = ch + padY * 2;
  const g = c.getContext('2d');
  // 1-time pre-baked silky vertical motion-blur streak (0ms cost per render frame!)
  g.filter = 'blur(8px)';
  const steps = 9;
  for (let i = 0; i < steps; i++) {
    const dy = ((i / (steps - 1)) - 0.5) * 90;
    g.globalAlpha = 0.24;
    g.drawImage(srcCanvas, 0, padY + dy, cw, ch);
  }
  g.filter = 'none';
  return c;
}

function loadImg(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function makeTintedCanvas(img, hexColor) {
  if (!img) return null;
  const c = document.createElement('canvas');
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const g = c.getContext('2d');
  g.drawImage(img, 0, 0);
  g.globalCompositeOperation = 'source-in';
  g.fillStyle = hexColor;
  g.fillRect(0, 0, c.width, c.height);
  return c;
}

function bakeCardSprite(spec) {
  const cw = 260;
  const ch = spec.h;
  const c = document.createElement('canvas');
  c.width = cw;
  c.height = ch;
  const g = c.getContext('2d');

  // Rounded clip
  roundRectPath(g, 0, 0, cw, ch, 26);
  g.clip();

  // Base gradient matching sleek Optimum X Obsidian / Platinum / Editorial tones
  const bg = g.createLinearGradient(0, 0, cw, ch);
  bg.addColorStop(0, spec.c1);
  bg.addColorStop(1, spec.c2);
  g.fillStyle = bg;
  g.fillRect(0, 0, cw, ch);

  if (spec.kind === 'photo' && spec.img) {
    const sc = Math.max(cw / spec.img.naturalWidth, ch / spec.img.naturalHeight);
    const dw = spec.img.naturalWidth * sc;
    const dh = spec.img.naturalHeight * sc;
    g.drawImage(spec.img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
  } else if (spec.kind === 'char' && spec.img) {
    // Subtle studio rim glow behind character
    const rg = g.createRadialGradient(cw * 0.5, ch * 0.45, 10, cw * 0.5, ch * 0.45, cw * 0.65);
    rg.addColorStop(0, 'rgba(255,255,255,0.28)');
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = rg;
    g.fillRect(0, 0, cw, ch);

    const pad = 12;
    const availH = ch - 68;
    const sc = Math.min((cw - pad * 2) / spec.img.naturalWidth, availH / spec.img.naturalHeight) * (spec.zoom || 1.12);
    const dw = spec.img.naturalWidth * sc;
    const dh = spec.img.naturalHeight * sc;
    g.drawImage(spec.img, (cw - dw) / 2, ch - dh - 26, dw, dh);
  } else if (spec.kind === 'metric') {
    if (ASSETS.logo3d) {
      drawOptimum3DLogo(g, cw - 48, 36, 56, 0, 0, false);
    }
    g.fillStyle = spec.dark ? '#FFFFFF' : OPT_DARK;
    g.font = '900 46px Archivo';
    g.textAlign = 'left';
    g.fillText(spec.big, 22, ch * 0.48);
    g.fillStyle = spec.dark ? '#CBD5E1' : OPT_STEEL;
    g.font = '700 20px Archivo';
    g.fillText(spec.sub, 22, ch * 0.48 + 34);
  }

  // Soft bottom readability scrim & label for character/photo cards
  if (spec.label) {
    const sg = g.createLinearGradient(0, ch - 95, 0, ch);
    sg.addColorStop(0, 'rgba(15,18,24,0)');
    sg.addColorStop(1, 'rgba(15,18,24,0.82)');
    g.fillStyle = sg;
    g.fillRect(0, ch - 95, cw, 95);
    g.fillStyle = '#FFFFFF';
    g.font = '800 20px Archivo';
    g.textAlign = 'left';
    g.fillText(spec.label, 18, ch - 20);
  }

  // Subtle glass top highlight rim
  g.strokeStyle = 'rgba(255,255,255,0.26)';
  g.lineWidth = 3;
  roundRectPath(g, 1.5, 1.5, cw - 3, ch - 3, 25);
  g.stroke();

  return c;
}

async function loadAllAssets() {
  const [
    xAvatar, logo3d, wordmark, optDriver, optDj, optKatana,
    sundayPhone, sundaySkate, sorosPop, sorosComic,
    flashSpray, flashCyber, basterBomber, jultoshiPhantom
  ] = await Promise.all([
    loadImg('./assets/x_avatar.jpg'),
    loadImg('./assets/opt_logo_3d.png'),
    loadImg('./assets/optimum_wordmark.png'),
    loadImg('./assets/opt_driver.jpg'),
    loadImg('./assets/opt_dj.png'),
    loadImg('./assets/opt_katana.png'),
    loadImg('./assets/sunday_phone.png'),
    loadImg('./assets/sunday_skate.png'),
    loadImg('./assets/soros_popart.png'),
    loadImg('./assets/soros_comic.png'),
    loadImg('./assets/flash_spray.png'),
    loadImg('./assets/flash_cyber.png'),
    loadImg('./assets/baster_bomber.png'),
    loadImg('./assets/jultoshi_phantom.png'),
  ]);

  Object.assign(ASSETS, {
    xAvatar, logo3d, wordmark, optDriver, optDj, optKatana,
    sundayPhone, sundaySkate, sorosPop, sorosComic,
    flashSpray, flashCyber, basterBomber, jultoshiPhantom,
    wordmarkChrome3D: makeChrome3DWordmark(wordmark),
    wordmarkWhite: makeTintedCanvas(wordmark, '#FFFFFF'),
    wordmarkObsidian: makeTintedCanvas(wordmark, OPT_SLATE),
  });

  // 16 bespoke high-craft cards spanning ALL 6 Squad members + real Optimum Signal metrics!
  const specs = [
    { kind: 'char',   img: sorosPop,        h: 340, c1: '#232731', c2: '#3B4252', label: 'Soros · Signal' },
    { kind: 'metric', big: '~100ms', sub: 'Hyperliquid Lead', dark: true,  h: 220, c1: '#1E232D', c2: '#333C4D' },
    { kind: 'char',   img: sundayPhone,     h: 310, c1: '#E2E8F0', c2: '#94A3B8', label: 'Sunday · Traders' },
    { kind: 'char',   img: flashSpray,      h: 330, c1: '#181C24', c2: '#2D3546', label: 'Flash · RLNC' },
    { kind: 'metric', big: '$1 / 24h', sub: 'Optimum Trial', dark: false, h: 210, c1: '#F8FAFC', c2: '#CBD5E1' },
    { kind: 'char',   img: basterBomber,    h: 340, c1: '#2A2F3D', c2: '#161922', label: 'Baster · Alpha' },
    { kind: 'char',   img: jultoshiPhantom, h: 330, c1: '#1F2430', c2: '#374151', label: 'Jultoshi · Fast' },
    { kind: 'metric', big: '~37ms', sub: 'Robinhood Chain', dark: true,  h: 230, c1: '#232731', c2: '#475569' },
    { kind: 'char',   img: optDj,           h: 320, c1: '#CBD5E1', c2: '#64748B', label: 'Optimum · Live' },
    { kind: 'photo',  img: xAvatar,         h: 240, c1: '#232731', c2: '#14171F', label: 'Optimum X' },
    { kind: 'char',   img: sundaySkate,     h: 340, c1: '#242936', c2: '#3F4759', label: 'Sunday · Jump' },
    { kind: 'metric', big: '99.86%', sub: 'Trades First', dark: false, h: 220, c1: '#EEF2F7', c2: '#B8C4D4' },
    { kind: 'char',   img: flashCyber,      h: 330, c1: '#14171F', c2: '#2C3344', label: 'Flash · Speed' },
    { kind: 'char',   img: optKatana,       h: 350, c1: '#E5E9F0', c2: '#9AA5B8', label: 'Optimum · Edge' },
    { kind: 'char',   img: sorosComic,      h: 310, c1: '#232731', c2: '#11141B', label: 'Soros · Arb' },
    { kind: 'photo',  img: optDriver,       h: 270, c1: '#232731', c2: '#14171F', label: 'Signal · Driver' },
  ];
  for (const s of specs) {
    const crisp = bakeCardSprite(s);
    CARD_SPRITES.push(crisp);
    CARD_SPRITES_BLUR.push(makeVertBlurSprite(crisp));
  }
}

// =========================================================================
// 5. MASONRY 4-COLUMN FEED RENDERER (Pre-Baked Zero-Lag Vertical Motion Blur!)
// =========================================================================
function drawMasonryGrid(c, scrollYOffsets, blurAmount, alpha, yShift = 0, scale = 1.0) {
  const cols = 4;
  const colW = 248;
  const gapX = 24;
  const gapY = 24;
  const totalW = cols * colW + (cols - 1) * gapX;
  const startX = -totalW / 2;
  const blurMix = clamp(blurAmount / 90, 0, 1);

  c.save();
  c.translate(W * 0.5, H * 0.5 + yShift);
  c.scale(scale, scale);

  for (let col = 0; col < cols; col++) {
    const x = startX + col * (colW + gapX);
    const idxs = [
      (col * 4 + 0) % CARD_SPRITES.length,
      (col * 4 + 1) % CARD_SPRITES.length,
      (col * 4 + 2) % CARD_SPRITES.length,
      (col * 4 + 3) % CARD_SPRITES.length,
    ];
    const colCycleH = idxs.reduce((acc, id) => acc + CARD_SPRITES[id].height * (colW / CARD_SPRITES[id].width) + gapY, 0);
    const offset = ((scrollYOffsets[col] % colCycleH) + colCycleH) % colCycleH;

    for (let rep = -1; rep <= 1; rep++) {
      let curY = -H * 0.58 + rep * colCycleH + offset;
      for (const id of idxs) {
        const spr = CARD_SPRITES[id];
        const bspr = CARD_SPRITES_BLUR[id];
        const dh = spr.height * (colW / spr.width);
        if (curY + dh > -H * 0.72 && curY < H * 0.72) {
          if (blurMix < 0.96) {
            c.globalAlpha = alpha * (1 - blurMix * 0.88);
            if (blurMix < 0.1) {
              c.shadowColor = 'rgba(20, 23, 31, 0.14)';
              c.shadowBlur = 14;
              c.shadowOffsetY = 6;
            } else {
              c.shadowColor = 'transparent';
            }
            c.drawImage(spr, x, curY, colW, dh);
            c.shadowColor = 'transparent';
          }
          if (blurMix > 0.04) {
            c.globalAlpha = alpha * blurMix;
            const stretch = 1 + blurMix * 0.36;
            const bdh = (bspr.height * (colW / bspr.width)) * stretch;
            c.drawImage(bspr, x, curY - (bdh - dh) * 0.5, colW, bdh);
          }
        }
        curY += dh + gapY;
      }
    }
  }
  c.restore();
}

// Draw glossy 3D beveled Search Pill
function drawSearchPill(c, cx, cy, w, h, queryText, t, typeProg = 0, showWaveType = false) {
  c.save();
  c.translate(cx, cy);

  c.shadowColor = 'rgba(20, 23, 31, 0.12)';
  c.shadowBlur = 28;
  c.shadowOffsetY = 10;
  const g = c.createLinearGradient(0, -h / 2, 0, h / 2);
  g.addColorStop(0, '#FFFFFF');
  g.addColorStop(1, '#F1F5F9');
  c.fillStyle = g;
  roundRectPath(c, -w / 2, -h / 2, w, h, h / 2);
  c.fill();
  c.shadowColor = 'transparent';

  c.strokeStyle = 'rgba(255,255,255,0.95)';
  c.lineWidth = 2.5;
  roundRectPath(c, -w / 2 + 1, -h / 2 + 1, w - 2, h - 2, h / 2 - 1);
  c.stroke();

  // Magnifying glass on RIGHT (exact Pinterest ref layout!)
  const mx = w / 2 - 42;
  c.strokeStyle = OPT_SLATE;
  c.lineWidth = 4.5;
  c.lineCap = 'round';
  c.beginPath();
  c.arc(mx - 4, -3, 12, 0, Math.PI * 2);
  c.moveTo(mx + 5, 6);
  c.lineTo(mx + 14, 15);
  c.stroke();

  // Elastic wave-typed search query text on LEFT
  if (queryText && typeProg > 0) {
    const chars = [...queryText];
    const totalChars = chars.length;
    c.font = '600 32px Archivo';
    c.textBaseline = 'middle';
    c.textAlign = 'left';
    let curX = -w / 2 + 34;
    for (let i = 0; i < totalChars; i++) {
      const chProg = clamp((typeProg * (totalChars + 2) - i) / 2.2, 0, 1);
      if (chProg <= 0.01) break;
      const e = easeOutBack(chProg, 1.4);
      const cw = c.measureText(chars[i]).width;
      const wy = showWaveType ? Math.sin(i * 0.7 - t * 14) * 14 * (1 - chProg) : 0;
      const rot = showWaveType ? Math.cos(i * 0.6 - t * 11) * 0.25 * (1 - chProg) : 0;
      c.save();
      c.translate(curX + cw / 2, wy + (1 - e) * 14);
      c.rotate(rot);
      c.globalAlpha = clamp(chProg * 1.8, 0, 1);
      c.fillStyle = OPT_DARK;
      c.textAlign = 'center';
      c.fillText(chars[i], 0, 0);
      c.restore();
      curX += cw;
    }
  }
  c.restore();
}

// Draw glossy 3D Action Orb icon (Beat 5)
function drawActionOrb(c, x, y, r, iconType, isHighlighted, highlightP) {
  c.save();
  c.translate(x, y);
  const sc = 1 + highlightP * 0.18;
  c.scale(sc, sc);

  if (isHighlighted && highlightP > 0.02) {
    // Luminous liquid-chrome / obsidian pulse halo!
    const hg = c.createRadialGradient(0, 0, r * 0.6, 0, 0, r * 2.5);
    hg.addColorStop(0, `rgba(226, 232, 240, ${0.85 * highlightP})`);
    hg.addColorStop(0.5, `rgba(56, 189, 248, ${0.35 * highlightP})`);
    hg.addColorStop(1, 'rgba(35, 39, 49, 0)');
    c.fillStyle = hg;
    c.beginPath(); c.arc(0, 0, r * 2.5, 0, Math.PI * 2); c.fill();
  }

  c.shadowColor = 'rgba(20, 23, 31, 0.28)';
  c.shadowBlur = 18;
  c.shadowOffsetY = 8;
  const g = c.createRadialGradient(-r * 0.35, -r * 0.35, 2, 0, 0, r * 1.2);
  if (isHighlighted && highlightP > 0.2) {
    g.addColorStop(0, '#FFFFFF');
    g.addColorStop(0.6, '#CBD5E1');
    g.addColorStop(1, '#475569');
  } else {
    g.addColorStop(0, '#3D4556');
    g.addColorStop(0.6, '#232731');
    g.addColorStop(1, '#0F1218');
  }
  c.fillStyle = g;
  c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.fill();
  c.shadowColor = 'transparent';

  // Glossy top glass highlight
  c.fillStyle = 'rgba(255,255,255,0.22)';
  c.beginPath(); c.ellipse(0, -r * 0.42, r * 0.58, r * 0.28, 0, 0, Math.PI * 2); c.fill();

  // Crisp vector icon inside orb
  const icCol = (isHighlighted && highlightP > 0.35) ? OPT_DARK : '#FFFFFF';
  c.strokeStyle = icCol;
  c.fillStyle = icCol;
  c.lineWidth = 3.2;
  c.lineCap = 'round';
  c.lineJoin = 'round';

  if (iconType === 'edit') {
    c.strokeRect(-10, -8, 18, 18);
    c.beginPath(); c.moveTo(-2, 2); c.lineTo(12, -12); c.stroke();
  } else if (iconType === 'pin') {
    // Sleek push-pin / Signal anchor
    c.beginPath();
    c.moveTo(-6, -12); c.lineTo(10, -4); c.lineTo(4, 6); c.lineTo(-10, -2); c.closePath();
    c.fill();
    c.beginPath(); c.moveTo(-2, 3); c.lineTo(-10, 14); c.stroke();
  } else if (iconType === 'bolt') {
    // Lightning / Signal speed icon
    c.beginPath();
    c.moveTo(3, -14); c.lineTo(-9, 2); c.lineTo(0, 2); c.lineTo(-3, 14); c.lineTo(9, -2); c.lineTo(0, -2);
    c.closePath();
    c.fill();
  } else if (iconType === 'share') {
    c.beginPath();
    c.arc(-8, 0, 3.5, 0, Math.PI * 2);
    c.arc(7, -8, 3.5, 0, Math.PI * 2);
    c.arc(7, 8, 3.5, 0, Math.PI * 2);
    c.fill();
    c.beginPath(); c.moveTo(-5, -2); c.lineTo(4, -7); c.moveTo(-5, 2); c.lineTo(4, 7); c.stroke();
  } else if (iconType === 'zoom') {
    c.beginPath(); c.arc(-2, -2, 8, 0, Math.PI * 2); c.moveTo(4, 4); c.lineTo(11, 11); c.stroke();
  }
  c.restore();
}

// =========================================================================
// 6. MAIN DETERMINISTIC 300-FRAME RENDERER (window.renderAt(t))
// =========================================================================
function renderAt(t) {
  // Always render full-1080p RTX GPU WebGL 3D liquid-chrome metaballs with beat-synced physics!
  uMetaball.uTime.value = t;

  // Beat-reactive liquid shockwave pulses (orb slam @ 1.83s, hero pop @ 5.20s, connected @ 6.74s, finale @ 7.72s)
  const pSlam = Math.exp(-Math.pow((t - 1.86) / 0.18, 2.0));
  const pHero = Math.exp(-Math.pow((t - 5.25) / 0.22, 2.0)) * 0.65;
  const pConn = Math.exp(-Math.pow((t - 6.78) / 0.20, 2.0)) * 0.72;
  const pFin  = Math.exp(-Math.pow((t - 7.78) / 0.24, 2.0)) * 0.85;
  uMetaball.uBeatEnergy.value = Math.max(pSlam, pHero, pConn, pFin);

  // Scroll-coupled fluid momentum during rapid masonry scroll (3.15s -> 5.15s)
  const scrollP = easeInOutCubic(prog(t, 3.15, 5.15));
  uMetaball.uScrollOffset.value = scrollP * 5.2;

  // Pull liquid sculptures closer to frame composition when center canvas is open (Beat 1, 2, 6, 7)
  let pull = 0.0;
  if (t < 1.833) pull = 0.55;
  else if (t < 2.25) pull = 0.68;
  else if (t < 6.35) pull = 0.0; // stay cleanly outside 4-column UI workspace & header
  else if (t < 7.65) pull = easeInOutCubic(prog(t, 6.35, 6.85)) * 0.62;
  else pull = 0.75;
  uMetaball.uInwardPull.value = pull;

  if (t >= 7.72) {
    uMetaball.uDarkMode.value = 1.0;
    uMetaball.uOpacity.value = 0.98;
  } else if (t >= 1.833 && t < 2.25) {
    uMetaball.uDarkMode.value = 1.0;
    uMetaball.uOpacity.value = 0.96;
  } else {
    uMetaball.uDarkMode.value = 0.0;
    uMetaball.uOpacity.value = 0.98;
  }
  renderer.render(glScene, glCam);
  ctx.clearRect(0, 0, W, H);

  // =======================================================================
  // BEAT 1 (0.00s - 1.83s): Elastic Wave Text -> Glossy Obsidian Orb Slam
  // =======================================================================
  if (t < 1.833) {
    // 1a: "Need faster data?" (0.08s -> 1.15s)
    if (t >= 0.06 && t < 1.18) {
      const pIn = prog(t, 0.08, 0.68);
      const pOut = prog(t, 0.90, 1.16);
      drawWaveText(ctx, 'Need faster data?', W * 0.50, H * 0.50, 74, OPT_DARK, pIn, pOut, t, 700, true);
    }

    // 1b: "We have Signal" (1.10s -> 1.83s, smashed down at 1.66s by dropping orb!)
    if (t >= 1.08) {
      const pIn = prog(t, 1.10, 1.48);
      const slamP = easeInCubic(prog(t, 1.66, 1.83));
      const ySlam = H * 0.50 + slamP * 340;
      const samples = slamP > 0.05 ? 4 : 1;
      for (let s = 0; s < samples; s++) {
        ctx.save();
        ctx.globalAlpha = (1 - slamP * 0.5) / samples;
        drawWaveText(ctx, 'We have Signal', W * 0.50, ySlam - s * slamP * 28, 76, OPT_DARK, pIn, 0, t, 700, true);
        ctx.restore();
      }
    }

    // 1c: Glossy 3D Obsidian-Chrome Orb slamming in & expanding (1.64s -> 1.833s)
    if (t >= 1.64) {
      const op = prog(t, 1.64, 1.833);
      const r = lerp(24, 1320, easeInCubic(op));
      const cy = lerp(H * 0.36, H * 0.50, easeOutCubic(op));
      ctx.save();
      const og = ctx.createRadialGradient(W * 0.5 - r * 0.25, cy - r * 0.28, r * 0.06, W * 0.5, cy, r);
      og.addColorStop(0, '#475569');
      og.addColorStop(0.45, '#232731');
      og.addColorStop(1, '#0F1218');
      ctx.fillStyle = og;
      ctx.beginPath();
      ctx.arc(W * 0.5, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    return;
  }

  // =======================================================================
  // BEAT 2 (1.833s - 2.333s): Obsidian Spotlight + TRUE 3D Chrome Optimum Logo + Iris
  // =======================================================================
  if (t >= 1.833 && t < 2.333) {
    const lp = easeOutBack(prog(t, 1.833, 2.06), 1.45);
    const irisP = easeInOutCubic(prog(t, 2.12, 2.333));

    if (irisP < 0.99) {
      const sz = lerp(340, 560, lp) * (1 - irisP * 0.25);
      drawOptimum3DLogo(ctx, W * 0.5, H * 0.5, sz, lerp(-0.14, 0.03, lp), (t - 1.833) * 2.8, true);
    }

    // Expanding circular white studio iris revealing UI canvas!
    if (irisP > 0.001) {
      const ir = lerp(0, 1280, irisP);
      ctx.save();
      ctx.beginPath();
      ctx.arc(W * 0.42, H * 0.44, ir, 0, Math.PI * 2);
      ctx.fillStyle = '#F3F6FA';
      ctx.fill();
      ctx.restore();

      // Gliding REAL 3D Chrome Optimum Logo moving smoothly toward header-left dock
      const gx = lerp(W * 0.42, 430, irisP);
      const gy = lerp(H * 0.44, 178, irisP);
      const gw = lerp(260, 86, irisP);
      drawOptimum3DLogo(ctx, gx, gy, gw, 0, 0, true);
    }
    return;
  }

  // =======================================================================
  // BEAT 3 (2.333s - 3.80s): Spring UI Workspace -> Zoom into Wave-Typed Search Bar
  // =======================================================================
  if (t >= 2.333 && t < 3.80) {
    const uiIn = easeOutBack(prog(t, 2.333, 2.76), 1.25);
    const zoomP = easeInOutCubic(prog(t, 3.02, 3.44));

    // Background Masonry Feed — cleanly clipped BELOW the header & category pills (zero overlap!)
    const gridIn = easeOutCubic(prog(t, 2.42, 2.95));
    const gridAlpha = clamp(gridIn, 0, 1) * lerp(1.0, 0.14, zoomP);
    const gridScale = lerp(0.84, 0.78, zoomP);
    const gridY = lerp(520, 340, gridIn) + zoomP * 90;
    if (gridAlpha > 0.02) {
      ctx.save();
      if (zoomP < 0.25) {
        ctx.beginPath();
        ctx.rect(0, 336, W, H - 336);
        ctx.clip();
      }
      drawMasonryGrid(ctx, [0, 70, 35, 95], zoomP * 70, gridAlpha, gridY, gridScale);
      ctx.restore();
    }

    // Header elements (Optimum logo left + 4 glossy category pills + X Avatar right) — fade out smoothly during search zoom
    const headAlpha = (1 - zoomP * 0.92);
    if (headAlpha > 0.02) {
      ctx.save();
      ctx.globalAlpha = headAlpha;

      // Left Official 3D Chrome Optimum Logo inside sleek obsidian circular dock (100% clean, zero metaball collision!)
      const lx = 426 - zoomP * 140;
      const ly = 178 - zoomP * 60;
      ctx.save();
      ctx.shadowColor = 'rgba(20, 23, 31, 0.22)';
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 6;
      ctx.fillStyle = OPT_SLATE;
      ctx.beginPath(); ctx.arc(lx, ly, 36, 0, Math.PI * 2); ctx.fill();
      ctx.shadowColor = 'transparent';
      drawOptimum3DLogo(ctx, lx, ly, 56, 0, 0, false);
      ctx.restore();

      // Right Official Optimum X Avatar circular badge!
      const avX = 1488 + zoomP * 140;
      const avY = 178 - zoomP * 60;
      const avR = 34 * clamp(uiIn, 0, 1);
      ctx.save();
      ctx.beginPath(); ctx.arc(avX, avY, avR, 0, Math.PI * 2); ctx.clip();
      if (ASSETS.xAvatar) ctx.drawImage(ASSETS.xAvatar, avX - avR, avY - avR, avR * 2, avR * 2);
      ctx.restore();
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(avX, avY, avR, 0, Math.PI * 2); ctx.stroke();

      // 4 Glossy Category Pills below search bar
      const catPills = [
        { lbl: 'Signal',      c1: '#232731', c2: '#14171F', txt: '#FFFFFF' },
        { lbl: 'Hyperliquid', c1: '#3B4252', c2: '#232731', txt: '#FFFFFF' },
        { lbl: 'Robinhood',   c1: '#64748B', c2: '#334155', txt: '#FFFFFF' },
        { lbl: '$1 Trial',    c1: '#E2E8F0', c2: '#CBD5E1', txt: OPT_DARK },
      ];
      catPills.forEach((cp, idx) => {
        const pp = easeOutBack(prog(t, 2.46 + idx * 0.05, 2.82 + idx * 0.05), 1.35);
        const px = 654 + idx * 204;
        const py = 276 + (1 - pp) * 55;
        ctx.save();
        ctx.translate(px, py);
        ctx.scale(pp, pp);
        ctx.shadowColor = 'rgba(20, 23, 31, 0.16)';
        ctx.shadowBlur = 16;
        ctx.shadowOffsetY = 6;
        const g = ctx.createLinearGradient(0, -34, 0, 34);
        g.addColorStop(0, cp.c1); g.addColorStop(1, cp.c2);
        ctx.fillStyle = g;
        roundRectPath(ctx, -90, -32, 180, 64, 20);
        ctx.fill();
        ctx.shadowColor = 'transparent';
        ctx.fillStyle = cp.txt;
        ctx.font = '800 22px Archivo';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(cp.lbl, 0, 1);
        ctx.restore();
      });

      ctx.filter = 'none';
      ctx.restore();
    }

    // Hero Search Pill zooming smoothly to Dead Center + Live Wave Typing "optimum signal feeds"!
    const sx = W * 0.50;
    const sy = lerp(178, H * 0.50, zoomP);
    const sw = lerp(880, 1180, zoomP) * clamp(uiIn, 0.5, 1.0);
    const sh = lerp(74, 102, zoomP);
    const typeP = prog(t, 3.12, 3.68);
    drawSearchPill(ctx, sx, sy, sw, sh, 'optimum signal feeds', t, typeP, true);
    return;
  }

  // =======================================================================
  // BEAT 4 (3.80s - 5.38s): 4-Column Hyper-Fast Masonry Scroll + Directional Motion Blur
  // =======================================================================
  if (t >= 3.80 && t < 5.38) {
    const enterP = easeOutCubic(prog(t, 3.80, 4.18));
    // Search pill glides smoothly off the top edge
    if (t < 4.22) {
      const exitP = easeInCubic(prog(t, 3.82, 4.18));
      drawSearchPill(ctx, W * 0.50, lerp(H * 0.50, -120, exitP), lerp(1180, 920, exitP), lerp(102, 78, exitP), 'optimum signal feeds', t, 1.0, false);
    }

    // Smooth S-curve scroll velocity profile: slow -> HYPER FAST (4.30s-4.92s) -> crisp brake!
    const u = prog(t, 3.80, 5.38);
    // Integrated position using smooth bell-curve speed burst
    const speedBurst = Math.exp(-Math.pow((u - 0.50) / 0.22, 2)); // Peaks at ~4.59s!
    const baseDist = u * 1650 + (0.5 + 0.5 * Math.tanh((u - 0.50) * 5.2)) * 2200;

    // Alternating column velocities for kinetic richness
    const offsets = [
      -baseDist * 1.05,
       baseDist * 0.92 + 180,
      -baseDist * 1.18 + 90,
       baseDist * 1.02 + 260,
    ];
    const blurAmt = speedBurst * 165; // Real vertical directional smear peak!
    const yRise = lerp(620, 0, enterP);
    drawMasonryGrid(ctx, offsets, blurAmt, 1.0, yRise, lerp(0.96, 1.04, speedBurst));
    return;
  }

  // =======================================================================
  // BEAT 5 (5.38s - 6.45s): Hero Card 3D Pop-Out + 4 Orbiting Orbs + Signal Click Pulse
  // =======================================================================
  if (t >= 5.38 && t < 6.45) {
    const popP = easeOutBack(prog(t, 5.38, 5.76), 1.35);
    const bgFade = easeOutCubic(prog(t, 5.38, 5.66));

    // Blurred receding background masonry grid (pre-baked zero-lag DOF blur!)
    drawMasonryGrid(ctx, [-4000, 3700, -4450, 4050], bgFade * 85, lerp(0.9, 0.18, bgFade), 0, lerp(0.96, 0.86, bgFade));

    // Hero Card: Optimum Mascot Driver Cabin + Glossy Signal Overlay
    const cw = 420;
    const ch = 530;
    const tilt = lerp(-0.18, 0.0, easeOutCubic(prog(t, 5.38, 5.86)));
    const sc = lerp(0.58, 1.0, popP);

    ctx.save();
    ctx.translate(W * 0.50, H * 0.50);
    ctx.rotate(tilt);
    ctx.scale(sc, sc);

    ctx.shadowColor = 'rgba(20, 23, 31, 0.28)';
    ctx.shadowBlur = 48;
    ctx.shadowOffsetY = 24;
    ctx.fillStyle = OPT_SLATE;
    roundRectPath(ctx, -cw / 2, -ch / 2, cw, ch, 40);
    ctx.fill();
    ctx.shadowColor = 'transparent';

    ctx.save();
    roundRectPath(ctx, -cw / 2, -ch / 2, cw, ch, 40);
    ctx.clip();

    if (ASSETS.optDriver) {
      const imgSc = Math.max(cw / ASSETS.optDriver.naturalWidth, ch / ASSETS.optDriver.naturalHeight) * 1.06;
      const dw = ASSETS.optDriver.naturalWidth * imgSc;
      const dh = ASSETS.optDriver.naturalHeight * imgSc;
      ctx.drawImage(ASSETS.optDriver, -dw / 2, -dh / 2, dw, dh);
    }

    // Bottom clean editorial card label
    const scG = ctx.createLinearGradient(0, ch * 0.06, 0, ch * 0.5);
    scG.addColorStop(0, 'rgba(20, 23, 31, 0)');
    scG.addColorStop(1, 'rgba(20, 23, 31, 0.84)');
    ctx.fillStyle = scG;
    ctx.fillRect(-cw / 2, 0, cw, ch / 2);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 28px Archivo';
    ctx.textAlign = 'left';
    ctx.fillText('Optimum Signal', -cw / 2 + 26, ch / 2 - 58);
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '700 18px Archivo';
    ctx.fillText('~100ms Lead · $1 Trial', -cw / 2 + 26, ch / 2 - 28);

    // Center pulsing luminous chrome/obsidian flash on card pop-out (5.42s-5.72s)
    const coreFlash = Math.sin(prog(t, 5.40, 5.74) * Math.PI);
    if (coreFlash > 0.02) {
      const cg = ctx.createRadialGradient(0, 0, 10, 0, 0, 210);
      cg.addColorStop(0, `rgba(255, 255, 255, ${0.72 * coreFlash})`);
      cg.addColorStop(0.55, `rgba(35, 39, 49, ${0.42 * coreFlash})`);
      cg.addColorStop(1, 'rgba(35, 39, 49, 0)');
      ctx.fillStyle = cg;
      ctx.fillRect(-cw / 2, -ch / 2, cw, ch);
    }

    // Glossy top-left diagonal glass sheen
    const sheen = ctx.createLinearGradient(-cw / 2, -ch / 2, cw * 0.2, ch * 0.1);
    sheen.addColorStop(0, 'rgba(255,255,255,0.28)');
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(-cw / 2, -ch / 2, cw, ch * 0.55);

    ctx.restore(); // end hero card clip

    // Metallic rim border
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 3.5;
    roundRectPath(ctx, -cw / 2, -ch / 2, cw, ch, 40);
    ctx.stroke();
    ctx.restore();

    // 4 Orbiting Circular Action Orbs + bottom-center Zoom Orb (5.58s -> 6.45s)
    const orbSpec = [
      { ic: 'edit',  ang: -0.34, dist: 285, delay: 0.00 },
      { ic: 'pin',   ang:  0.14, dist: 300, delay: 0.05, highlight: true },
      { ic: 'bolt',  ang:  0.64, dist: 295, delay: 0.10 },
      { ic: 'share', ang:  1.12, dist: 290, delay: 0.15 },
    ];
    const clickP = easeOutCubic(prog(t, 6.14, 6.38));

    orbSpec.forEach((o) => {
      const op = easeOutBack(prog(t, 5.58 + o.delay, 5.96 + o.delay), 1.45);
      if (op <= 0.02) return;
      const a = lerp(o.ang + 0.85, o.ang, op);
      const d = lerp(90, o.dist, op);
      const ox = W * 0.50 + Math.cos(a) * d;
      const oy = H * 0.50 + Math.sin(a) * d;
      drawActionOrb(ctx, ox, oy, 36 * clamp(op, 0, 1), o.ic, !!o.highlight, o.highlight ? clickP : 0);
    });

    // Mini Zoom orb docked cleanly at top-right inside Hero Card (zero overlap with title!)
    const zp = easeOutBack(prog(t, 5.70, 6.02), 1.3);
    if (zp > 0.02) {
      drawActionOrb(ctx, W * 0.50 + 162, H * 0.50 - 216, 22 * clamp(zp, 0, 1), 'zoom', false, 0);
    }
    return;
  }

  // =======================================================================
  // BEAT 6 (6.45s - 7.50s): Liquid Specular Card-to-Pill Morph ("Connected")
  // =======================================================================
  if (t >= 6.45 && t < 7.50) {
    const morphP = easeInOutCubic(prog(t, 6.45, 6.84));
    const pillW = lerp(420, 370, morphP);
    const pillH = lerp(530, 152, morphP);
    const pillR = lerp(40, 76, morphP);

    // Action orbs magnetically zipping back behind the card (6.45s -> 6.72s)
    const suckP = easeInCubic(prog(t, 6.45, 6.72));
    if (suckP < 0.99) {
      const angs = [-0.34, 0.14, 0.64, 1.12];
      angs.forEach((a) => {
        const d = lerp(295, 25, suckP);
        drawActionOrb(ctx, W * 0.50 + Math.cos(a) * d, H * 0.50 + Math.sin(a) * d, 36 * (1 - suckP * 0.4), 'bolt', false, 0);
      });
    }

    // Liquid Glossy Obsidian-Chrome Pill Body
    ctx.save();
    ctx.translate(W * 0.50, H * 0.50);
    const bounceSc = 1 + Math.sin(prog(t, 6.74, 7.05) * Math.PI) * 0.04;
    ctx.scale(bounceSc, bounceSc);

    ctx.shadowColor = 'rgba(20, 23, 31, 0.34)';
    ctx.shadowBlur = 44;
    ctx.shadowOffsetY = 18;
    const pg = ctx.createLinearGradient(-pillW / 2, -pillH / 2, pillW / 2, pillH / 2);
    pg.addColorStop(0, '#363E4F');
    pg.addColorStop(0.5, '#232731');
    pg.addColorStop(1, '#10131A');
    ctx.fillStyle = pg;
    roundRectPath(ctx, -pillW / 2, -pillH / 2, pillW, pillH, pillR);
    ctx.fill();
    ctx.shadowColor = 'transparent';

    // Fading Driver photo during first half of morph
    if (morphP < 0.65 && ASSETS.optDriver) {
      ctx.save();
      roundRectPath(ctx, -pillW / 2, -pillH / 2, pillW, pillH, pillR);
      ctx.clip();
      ctx.globalAlpha = 1 - morphP / 0.65;
      const imgSc = Math.max(pillW / ASSETS.optDriver.naturalWidth, pillH / ASSETS.optDriver.naturalHeight);
      const dw = ASSETS.optDriver.naturalWidth * imgSc;
      const dh = ASSETS.optDriver.naturalHeight * imgSc;
      ctx.drawImage(ASSETS.optDriver, -dw / 2, -dh / 2, dw, dh);
      ctx.restore();
    }

    // Liquid glass top specular sheen inside beveled pill
    ctx.save();
    roundRectPath(ctx, -pillW / 2 + 6, -pillH / 2 + 6, pillW - 12, pillH - 12, Math.max(8, pillR - 6));
    ctx.clip();
    const specG = ctx.createLinearGradient(0, -pillH / 2, 0, 0);
    specG.addColorStop(0, 'rgba(255, 255, 255, 0.26)');
    specG.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
    ctx.fillStyle = specG;
    ctx.fillRect(-pillW / 2, -pillH / 2, pillW, pillH * 0.52);
    ctx.restore();

    // Satin chrome bevel outline
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.42)';
    ctx.lineWidth = 3;
    roundRectPath(ctx, -pillW / 2, -pillH / 2, pillW, pillH, pillR);
    ctx.stroke();
    ctx.restore();

    // Wave-elastic crisp white "Connected" inside pill (6.74s -> 7.50s)
    if (t >= 6.72) {
      const pTxt = prog(t, 6.74, 7.12);
      drawWaveText(ctx, 'Connected', W * 0.50, H * 0.50, 50, '#FFFFFF', pTxt, 0, t, 700, true);
    }
    return;
  }

  // =======================================================================
  // BEAT 7 (7.50s - 10.00s): Pill Expansion -> TRUE 3D Chrome Optimum Logo & Wordmark Finale
  // =======================================================================
  if (t >= 7.50) {
    const expP = easeInOutCubic(prog(t, 7.50, 7.76));
    const dimP = easeInOutCubic(prog(t, 8.45, 9.45));

    // Expanding super-ellipse pill smoothly blending into dark WebGL mercury spotlight
    if (expP < 0.99) {
      const ew = lerp(370, 2600, expP);
      const eh = lerp(152, 1800, expP);
      const er = lerp(76, 900, expP);
      ctx.save();
      ctx.translate(W * 0.50, H * 0.50);
      const sg = ctx.createRadialGradient(ew * 0.14, -eh * 0.06, 40, 0, 0, Math.max(ew, eh) * 0.58);
      sg.addColorStop(0, '#363E4F');
      sg.addColorStop(0.55, '#232731');
      sg.addColorStop(1, '#090B10');
      ctx.fillStyle = sg;
      roundRectPath(ctx, -ew / 2, -eh / 2, ew, eh, er);
      ctx.fill();
      ctx.restore();
    }

    if (t < 7.75) {
      const pOut = prog(t, 7.54, 7.74);
      drawWaveText(ctx, 'Connected', W * 0.50, H * 0.50, 50, '#FFFFFF', 1.0, pOut, t, 700, true);
    }

    if (t >= 7.68) {
      const wmIn = easeOutBack(prog(t, 7.70, 8.16), 1.18);
      const wmAlpha = clamp(prog(t, 7.70, 7.96), 0, 1) * (1 - dimP);

      if (wmAlpha > 0.005) {
        ctx.save();
        ctx.globalAlpha = wmAlpha;

        // 1. Sculpted 3D Liquid-Chrome Optimum Emblem floating cleanly above wordmark!
        const embY = H * 0.365 + Math.sin(t * 2.4) * 5;
        drawOptimum3DLogo(ctx, W * 0.50, embY, lerp(165, 210, wmIn), Math.sin(t * 1.4) * 0.025, (t - 7.70) * 1.1, true);

        // 2. TRUE 3D Extruded Satin Liquid-Chrome "optimum" Wordmark + animated diagonal sheen!
        if (ASSETS.wordmarkChrome3D) {
          const targetW = 620;
          const targetH = targetW * (ASSETS.wordmarkChrome3D.height / ASSETS.wordmarkChrome3D.width);
          ctx.save();
          ctx.translate(W * 0.50, H * 0.54);
          ctx.scale(lerp(0.84, 1.0, wmIn), lerp(0.84, 1.0, wmIn));
          ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
          ctx.shadowBlur = 32;
          ctx.shadowOffsetY = 14;
          ctx.drawImage(ASSETS.wordmarkChrome3D, -targetW / 2, -targetH / 2, targetW, targetH);
          ctx.shadowColor = 'transparent';
          ctx.restore();
        }

        // 3. Sleek metallic SIGNAL pill + subtitle beneath
        const subA = clamp(prog(t, 7.90, 8.20), 0, 1) * (1 - dimP);
        ctx.globalAlpha = subA;
        ctx.fillStyle = 'rgba(226, 232, 240, 0.14)';
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.36)';
        ctx.lineWidth = 2;
        roundRectPath(ctx, W * 0.50 - 220, H * 0.635, 440, 48, 24);
        ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#E2E8F0';
        ctx.font = '800 21px Archivo';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('S I G N A L   ·   2 4 H   T R I A L   F O R   $ 1', W * 0.50, H * 0.635 + 25);
        ctx.restore();
      }
    }

    if (dimP > 0.005) {
      ctx.fillStyle = `rgba(0, 0, 0, ${dimP})`;
      ctx.fillRect(0, 0, W, H);
    }
  }
}

window.renderAt = renderAt;
window.__READY = false;

loadAllAssets().then(() => {
  renderAt(0);
  window.__READY = true;
});
