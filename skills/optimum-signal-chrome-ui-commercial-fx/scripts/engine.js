import * as THREE from './three.module.js';

const W = 1920;
const H = 1080;

const glCanvas = document.getElementById('glCanvas');
const mainCanvas = document.getElementById('mainCanvas');
const ctx = mainCanvas.getContext('2d', { alpha: true });

// =========================================================================
// OFFICIAL OPTIMUM X BRAND PALETTE (Matched to @get_optimum x_avatar & x_banner)
//   Obsidian Slate : #232731  (Official X Logo / Avatar BG & op_webclip)
//   Deep Ink       : #14171F  (High-contrast headlines & shadows)
//   Steel Graphite : #5B6475  (Secondary quiet headline words)
//   Satin Chrome   : #DCE3EC  (Liquid metallic highlights & glass rims)
//   Alabaster Mist : #F3F6FA  (Studio backdrop matching x_banner.jpg)
// =========================================================================
const OPT_SLATE = '#232731';
const OPT_DARK  = '#14171F';
const OPT_STEEL = '#5B6475';
const OPT_MIST  = '#E2E8F0';
const OPT_GLINT = '#CBD5E1';

// =========================================================================
// 1. REAL-TIME 3D RAYMARCHED LIQUID-CHROME METABALLS (Optimum X Banner Shader)
//    Smooth organic 1 -> 2 (peanut) -> 3 -> 4 lobe satin silver SDF blobs
// =========================================================================
const renderer = new THREE.WebGLRenderer({
  canvas: glCanvas,
  antialias: true,
  alpha: true,
  preserveDrawingBuffer: true,
  powerPreference: 'default'
});
const GL_W = 640;
const GL_H = 360;
renderer.setSize(GL_W, GL_H, false);
renderer.setPixelRatio(1);

const glScene = new THREE.Scene();
const glCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

const metaballUniforms = {
  uTime: { value: 0.0 },
  uRes: { value: new THREE.Vector2(GL_W, GL_H) },
  uMode: { value: 0.0 },      // 0: perimeter ambient on cool alabaster, 1: dark obsidian studio, 2: finale 4-stage showcase
  uOpacity: { value: 0.92 },
};

const metaballFrag = /* glsl */ `
precision highp float;
uniform float uTime;
uniform vec2 uRes;
uniform float uMode;
uniform float uOpacity;

float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * h * k * (1.0 / 6.0);
}

float sdSphere(vec3 p, vec3 c, float r) {
  return length(p - c) - r;
}

float mapScene(vec3 p) {
  float t = uTime;
  float d = 1e5;

  if (uMode < 1.5) {
    // Cluster A (top-left corner): smoothly morphing 2-lobe Optimum peanut <-> 3-lobe
    vec3 cA = vec3(-1.46 + 0.12 * sin(t * 0.42), 0.70 + 0.08 * cos(t * 0.55), 0.0);
    float sepA = 0.17 + 0.06 * sin(t * 0.65);
    float angA = 0.28 * sin(t * 0.35);
    vec3 dirA = vec3(cos(angA), sin(angA), 0.0);
    float dA = smin(
      sdSphere(p, cA - dirA * sepA, 0.175),
      sdSphere(p, cA + dirA * sepA, 0.175),
      0.20
    );
    float lobe3R = 0.11 + 0.045 * (0.5 + 0.5 * sin(t * 0.52 + 1.2));
    dA = smin(dA, sdSphere(p, cA + vec3(0.04 * sin(t * 0.4), -0.19 - 0.03 * cos(t * 0.5), 0.04), lobe3R), 0.18);

    // Cluster B (upper-right corner — clear of central headlines): 4-lobe organic cross metaball
    vec3 cB = vec3(1.50 + 0.10 * cos(t * 0.38), 0.62 + 0.09 * sin(t * 0.48), 0.08);
    float angB = t * 0.28;
    float sB = 0.175 + 0.03 * sin(t * 0.72);
    vec3 dxB = vec3(cos(angB), sin(angB), 0.0) * sB;
    vec3 dyB = vec3(-sin(angB), cos(angB), 0.0) * (sB * 0.85);
    float dB = sdSphere(p, cB, 0.155);
    dB = smin(dB, sdSphere(p, cB + dxB, 0.145), 0.18);
    dB = smin(dB, sdSphere(p, cB - dxB, 0.145), 0.18);
    dB = smin(dB, sdSphere(p, cB + dyB, 0.135), 0.18);
    dB = smin(dB, sdSphere(p, cB - dyB, 0.135), 0.18);

    // Cluster C (bottom-left corner): silky liquid orb + merging companion
    vec3 cC = vec3(-1.38 + 0.14 * cos(t * 0.46 + 2.0), -0.72 + 0.07 * sin(t * 0.58), -0.05);
    float dC = smin(
      sdSphere(p, cC, 0.165),
      sdSphere(p, cC + vec3(0.19 * cos(t * 0.6), 0.12 * sin(t * 0.6), 0.03), 0.12),
      0.18
    );

    // Cluster D (bottom-right corner): floating Optimum peanut bead
    vec3 cD = vec3(1.44 + 0.12 * sin(t * 0.40 + 1.1), -0.70 + 0.08 * cos(t * 0.52), 0.05);
    float dD = smin(
      sdSphere(p, cD + vec3(-0.14, 0.03 * sin(t), 0.0), 0.135),
      sdSphere(p, cD + vec3(0.14, -0.03 * sin(t), 0.0), 0.135),
      0.16
    );

    // Cluster E (top-center subtle floating silver bead)
    vec3 cE = vec3(0.16 + 0.24 * sin(t * 0.34 + 0.7), 0.84 + 0.05 * cos(t * 0.62), 0.18);
    float dE = sdSphere(p, cE, 0.105);

    d = min(min(min(dA, dB), min(dC, dD)), dE);
  } else {
    // Mode 2: Finale Showcase — 4 Iconic Optimum Metaballs (1-sphere, 2-peanut, 3-tri, 4-cross)
    float b = sin(t * 1.15);
    float c = cos(t * 0.95);

    vec3 p1 = vec3(-1.32, 0.52 + 0.05 * b, 0.0);
    float d1 = sdSphere(p, p1, 0.185);

    vec3 p2 = vec3(1.25, 0.54 - 0.05 * c, 0.0);
    float d2 = smin(
      sdSphere(p, p2 + vec3(-0.19, 0.02 * b, 0.0), 0.175),
      sdSphere(p, p2 + vec3(0.19, -0.02 * b, 0.0), 0.175),
      0.22
    );

    vec3 p3 = vec3(-1.18, -0.54 + 0.04 * c, 0.0);
    float a3 = t * 0.35;
    float d3 = sdSphere(p, p3 + vec3(cos(a3), sin(a3), 0.0) * 0.19, 0.165);
    d3 = smin(d3, sdSphere(p, p3 + vec3(cos(a3 + 2.094), sin(a3 + 2.094), 0.0) * 0.19, 0.165), 0.22);
    d3 = smin(d3, sdSphere(p, p3 + vec3(cos(a3 + 4.188), sin(a3 + 4.188), 0.0) * 0.19, 0.165), 0.22);

    vec3 p4 = vec3(1.22, -0.54 - 0.04 * b, 0.0);
    float a4 = -t * 0.26;
    vec3 ux = vec3(cos(a4), sin(a4), 0.0) * 0.21;
    vec3 uy = vec3(-sin(a4), cos(a4), 0.0) * 0.18;
    float d4 = sdSphere(p, p4, 0.16);
    d4 = smin(d4, sdSphere(p, p4 + ux, 0.155), 0.21);
    d4 = smin(d4, sdSphere(p, p4 - ux, 0.155), 0.21);
    d4 = smin(d4, sdSphere(p, p4 + uy, 0.145), 0.21);
    d4 = smin(d4, sdSphere(p, p4 - uy, 0.145), 0.21);

    d = min(min(d1, d2), min(d3, d4));
  }
  return d;
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(0.0022, -0.0022);
  return normalize(
    e.xyy * mapScene(p + e.xyy) +
    e.yyx * mapScene(p + e.yyx) +
    e.yxy * mapScene(p + e.yxy) +
    e.xxx * mapScene(p + e.xxx)
  );
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  // Exact cool studio mist gradient matching Optimum X Banner (x_banner.jpg)
  vec3 bgLight = mix(vec3(0.865, 0.892, 0.925), vec3(0.985, 0.990, 0.996), smoothstep(-0.55, 0.55, uv.y));
  vec3 bgDark  = mix(vec3(0.105, 0.120, 0.155), vec3(0.155, 0.172, 0.215), smoothstep(-0.55, 0.65, uv.y));
  vec3 bg = (uMode > 0.5 && uMode < 1.5) ? bgDark : bgLight;

  vec3 ro = vec3(uv * 2.15, 2.8);
  vec3 rd = normalize(vec3(uv * 0.12, -1.0));

  float dist = 0.0;
  bool hit = false;
  for (int i = 0; i < 36; i++) {
    vec3 p = ro + rd * dist;
    float h = mapScene(p);
    if (h < 0.003) { hit = true; break; }
    dist += h;
    if (dist > 5.5) break;
  }

  vec3 col = bg;
  if (hit) {
    vec3 p = ro + rd * dist;
    vec3 n = calcNormal(p);
    vec3 v = -rd;
    float ndv = clamp(dot(n, v), 0.0, 1.0);
    vec3 r = reflect(-v, n);

    float keySoft = smoothstep(-0.2, 0.85, dot(n, normalize(vec3(0.32, 0.58, 0.75))));
    float rimDark = smoothstep(0.18, 0.58, 1.0 - ndv) * (1.0 - smoothstep(0.68, 0.95, 1.0 - ndv));
    float edgeGlow = pow(1.0 - ndv, 3.2);
    float specTop = pow(max(dot(r, normalize(vec3(0.25, 0.72, 0.65))), 0.0), 18.0);
    float specLow = pow(max(dot(r, normalize(vec3(-0.35, -0.60, 0.70))), 0.0), 10.0);

    vec3 silver = vec3(0.95, 0.962, 0.980);
    silver = mix(vec3(0.54, 0.58, 0.65), silver, keySoft);
    silver = mix(silver, vec3(0.12, 0.14, 0.18), rimDark * 0.72);
    silver += vec3(0.40, 0.43, 0.48) * edgeGlow;
    silver += vec3(0.24) * specTop + vec3(0.10) * specLow;

    float aa = smoothstep(0.0, 0.14, ndv);
    float op = (uMode > 0.5 && uMode < 1.5) ? 0.34 : uOpacity;
    col = mix(bg, clamp(silver, 0.0, 1.0), aa * op);
  }

  gl_FragColor = vec4(col, 1.0);
}
`;

const quad = new THREE.Mesh(
  new THREE.PlaneGeometry(2, 2),
  new THREE.ShaderMaterial({
    uniforms: metaballUniforms,
    vertexShader: `void main() { gl_Position = vec4(position, 1.0); }`,
    fragmentShader: metaballFrag
  })
);
glScene.add(quad);

// =========================================================================
// 2. EASING & MATH UTILITIES
// =========================================================================
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const prog = (t, t0, t1) => clamp((t - t0) / Math.max(1e-5, t1 - t0), 0, 1);

function easeOutCubic(x) { return 1 - Math.pow(1 - x, 3); }
function easeInOutCubic(x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
function easeOutBack(x, s = 1.65) {
  const c3 = s + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);
}

// =========================================================================
// 3. ASSET LOADER (Official X Avatar + 5 Characters + Driver + Wordmark)
// =========================================================================
const ASSETS = {};
const TRAFFIC_FRAMES = [];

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

async function loadAllAssets() {
  const [sundaySilver, sundayMain, soros, flash, baster, driverSilver, driverOrig, wordmark, xAvatar] = await Promise.all([
    loadImg('./assets/sunday_frustrated_silver.png'),
    loadImg('./assets/sunday_frustrated.png'),
    loadImg('./assets/soros_popart.png'),
    loadImg('./assets/flash_zine.png'),
    loadImg('./assets/baster_bomber.png'),
    loadImg('./assets/optimum_driver_cabin_silver.jpg'),
    loadImg('./assets/optimum_driver_cabin.jpg'),
    loadImg('./assets/optimum_wordmark.png'),
    loadImg('./assets/x_avatar.jpg'),
  ]);
  ASSETS.sunday = sundaySilver || sundayMain;
  ASSETS.soros = soros;
  ASSETS.flash = flash;
  ASSETS.baster = baster;
  ASSETS.driver = driverSilver || driverOrig;
  ASSETS.wordmark = wordmark;
  ASSETS.xAvatar = xAvatar;
  ASSETS.wordmarkObsidian = makeTintedCanvas(wordmark, OPT_SLATE);
  ASSETS.wordmarkWhite = makeTintedCanvas(wordmark, '#FFFFFF');

  const tPromises = [];
  for (let i = 1; i <= 20; i++) {
    const num = String(i).padStart(2, '0');
    tPromises.push(loadImg(`./assets/traffic_frames/f_${num}.jpg`));
  }
  const loaded = await Promise.all(tPromises);
  for (const f of loaded) if (f) TRAFFIC_FRAMES.push(f);
}

// =========================================================================
// 4. SHARED DRAWING HELPERS (100% Official Optimum Obsidian & Satin Chrome)
// =========================================================================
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

function drawOptimumPeanut(c, cx, cy, scale, strokeColor, lineW = 14) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.strokeStyle = strokeColor;
  c.lineWidth = lineW;
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.beginPath();
  c.moveTo(-48, -32);
  c.bezierCurveTo(-18, -32, -10, -16, 0, -16);
  c.bezierCurveTo(10, -16, 18, -32, 48, -32);
  c.bezierCurveTo(78, -32, 86, -12, 86, 0);
  c.bezierCurveTo(86, 12, 78, 32, 48, 32);
  c.bezierCurveTo(18, 32, 10, 16, 0, 16);
  c.bezierCurveTo(-10, 16, -18, 32, -48, 32);
  c.bezierCurveTo(-78, 32, -86, 12, -86, 0);
  c.bezierCurveTo(-86, -12, -78, -32, -48, -32);
  c.closePath();
  c.stroke();
  c.restore();
}

// Dark Optimum Obsidian Slate Voronoi/Geometric Mesh (matching Official X Avatar bg #232731!)
function drawObsidianVoronoiMesh(c, t) {
  c.save();
  const grad = c.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#2B303D');
  grad.addColorStop(0.55, '#232731');
  grad.addColorStop(1, '#171A22');
  c.fillStyle = grad;
  c.fillRect(0, 0, W, H);

  c.strokeStyle = 'rgba(226, 232, 240, 0.11)';
  c.lineWidth = 2;
  const step = 130;
  const ox = (t * 28) % step;
  const oy = (t * 16) % step;
  c.beginPath();
  for (let x = -step; x < W + step * 2; x += step) {
    for (let y = -step; y < H + step * 2; y += step) {
      const px = x + ox + Math.sin(y * 0.01 + 1.3) * 24;
      const py = y + oy + Math.cos(x * 0.01 + 0.7) * 24;
      c.moveTo(px, py);
      c.lineTo(px + step * 0.92, py + step * 0.25);
      c.moveTo(px, py);
      c.lineTo(px + step * 0.22, py + step * 0.95);
    }
  }
  c.stroke();
  c.restore();
}

// Bouncing white Optimum Signal shuttle van with official Obsidian Peanut emblem
function drawBouncingVan(c, x, y, scale, tiltRad, t, showPuffs = true) {
  c.save();
  c.translate(x, y);

  const bounce = Math.abs(Math.sin(t * 12.5));
  c.fillStyle = 'rgba(0, 0, 0, 0.42)';
  c.beginPath();
  c.ellipse(0, 56 * scale, (38 - bounce * 7) * scale, 5 * scale, 0, 0, Math.PI * 2);
  c.fill();

  if (showPuffs) {
    for (let i = 0; i < 3; i++) {
      const ph = (t * 2.8 + i * 0.33) % 1;
      const px = (-98 - ph * 76) * scale;
      const py = (32 - ph * 18 - Math.sin(ph * Math.PI) * 10) * scale;
      const pr = (9 * (1 - ph * 0.65)) * scale;
      c.fillStyle = `rgba(226,232,240,${(1 - ph) * 0.92})`;
      c.beginPath();
      c.arc(px, py, pr, 0, Math.PI * 2);
      c.fill();
    }
  }

  c.translate(0, -bounce * 11 * scale);
  c.rotate(tiltRad + Math.sin(t * 12.5) * 0.032);
  c.scale(scale, scale);

  c.fillStyle = '#FFFFFF';
  c.strokeStyle = OPT_DARK;
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(-88, 34);
  c.lineTo(-88, -36);
  c.quadraticCurveTo(-88, -50, -72, -50);
  c.lineTo(24, -50);
  c.quadraticCurveTo(42, -50, 52, -32);
  c.lineTo(76, -4);
  c.quadraticCurveTo(88, 6, 88, 22);
  c.lineTo(88, 34);
  c.quadraticCurveTo(88, 42, 78, 42);
  c.lineTo(-78, 42);
  c.quadraticCurveTo(-88, 42, -88, 34);
  c.closePath();
  c.fill();
  c.stroke();

  // Windshield cutout (Obsidian Slate + silver chrome gleam)
  c.fillStyle = OPT_SLATE;
  c.beginPath();
  c.moveTo(26, -38);
  c.lineTo(44, -38);
  c.lineTo(66, -4);
  c.lineTo(26, -4);
  c.closePath();
  c.fill();

  c.fillStyle = '#CBD5E1';
  c.beginPath();
  c.moveTo(32, -32);
  c.lineTo(40, -32);
  c.lineTo(54, -8);
  c.lineTo(46, -8);
  c.closePath();
  c.fill();

  // Official Optimum Obsidian Peanut emblem on side panel
  drawOptimumPeanut(c, -30, -4, 0.34, OPT_SLATE, 15);

  // Headlight
  c.fillStyle = '#F8FAFC';
  c.strokeStyle = OPT_SLATE;
  c.lineWidth = 2;
  roundRectPath(c, 74, 10, 12, 10, 4);
  c.fill(); c.stroke();

  // Wheels
  const wheelY = 40;
  for (const wx of [-46, 44]) {
    c.fillStyle = OPT_DARK;
    c.beginPath();
    c.arc(wx, wheelY, 21, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#E2E8F0';
    c.beginPath();
    c.arc(wx, wheelY, 9, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = OPT_SLATE;
    c.beginPath();
    c.arc(wx, wheelY, 4, 0, Math.PI * 2);
    c.fill();
  }
  c.restore();
}

// 3D Stylized Traffic Signal (Red Congestion -> Luminous Ice-White/Silver Signal Go!)
function drawTrafficLight3D(c, cx, cy, scale, isGo) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);

  const postG = c.createLinearGradient(-16, 0, 16, 0);
  postG.addColorStop(0, '#1E2430');
  postG.addColorStop(0.45, '#64748B');
  postG.addColorStop(1, '#0F131A');
  c.fillStyle = postG;
  c.fillRect(-16, 120, 32, 240);

  c.shadowColor = 'rgba(0,0,0,0.45)';
  c.shadowBlur = 32;
  c.shadowOffsetY = 14;
  const bodyG = c.createLinearGradient(-74, -150, 74, 150);
  bodyG.addColorStop(0, '#3B4252');
  bodyG.addColorStop(0.5, '#232731');
  bodyG.addColorStop(1, '#12151C');
  c.fillStyle = bodyG;
  roundRectPath(c, -70, -148, 140, 278, 34);
  c.fill();
  c.shadowColor = 'transparent';

  c.strokeStyle = 'rgba(226,232,240,0.28)';
  c.lineWidth = 4;
  roundRectPath(c, -62, -140, 124, 262, 28);
  c.stroke();

  // Top Red Stop Lens
  const redLit = !isGo;
  c.save();
  c.beginPath();
  c.arc(0, -64, 42, 0, Math.PI * 2);
  c.fillStyle = redLit ? '#EF4444' : '#3B1518';
  if (redLit) { c.shadowColor = '#FF3B30'; c.shadowBlur = 34; }
  c.fill();
  c.shadowColor = 'transparent';
  c.fillStyle = redLit ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.12)';
  c.beginPath(); c.ellipse(-12, -78, 16, 9, -0.45, 0, Math.PI * 2); c.fill();
  c.restore();

  c.beginPath();
  c.arc(0, -64, 45, Math.PI * 1.05, Math.PI * 1.95);
  c.lineWidth = 10; c.strokeStyle = '#0F131A'; c.stroke();

  // Bottom Liquid-Chrome Luminous Go Lens
  const goLit = isGo;
  c.save();
  c.beginPath();
  c.arc(0, 56, 42, 0, Math.PI * 2);
  c.fillStyle = goLit ? '#F1F5F9' : '#1E2532';
  if (goLit) { c.shadowColor = '#E2E8F0'; c.shadowBlur = 40; }
  c.fill();
  c.shadowColor = 'transparent';
  c.fillStyle = goLit ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.12)';
  c.beginPath(); c.ellipse(-12, 42, 16, 9, -0.45, 0, Math.PI * 2); c.fill();
  c.restore();

  c.beginPath();
  c.arc(0, 56, 45, Math.PI * 1.05, Math.PI * 1.95);
  c.lineWidth = 10; c.strokeStyle = '#0F131A'; c.stroke();

  c.restore();
}

// 3D Glossy Metallic Obsidian & Platinum Silver Ethereum Diamond Crystal
function drawEthCrystal(c, cx, cy, s, t) {
  c.save();
  c.translate(cx, cy + Math.sin(t * 4.5) * 6 * s);
  c.rotate(Math.sin(t * 2.5) * 0.08);
  c.scale(s, s);

  const glow = c.createRadialGradient(0, 0, 10, 0, 0, 145);
  glow.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
  glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
  c.fillStyle = glow;
  c.beginPath(); c.arc(0, 0, 145, 0, Math.PI * 2); c.fill();

  c.fillStyle = '#14171F';
  c.beginPath(); c.moveTo(0, -110); c.lineTo(-68, 8); c.lineTo(0, 46); c.closePath(); c.fill();

  const gTR = c.createLinearGradient(0, -110, 68, 46);
  gTR.addColorStop(0, '#FFFFFF');
  gTR.addColorStop(0.5, '#CBD5E1');
  gTR.addColorStop(1, '#64748B');
  c.fillStyle = gTR;
  c.beginPath(); c.moveTo(0, -110); c.lineTo(68, 8); c.lineTo(0, 46); c.closePath(); c.fill();

  c.fillStyle = '#232731';
  c.beginPath(); c.moveTo(0, 62); c.lineTo(-68, 22); c.lineTo(0, 118); c.closePath(); c.fill();

  const gBR = c.createLinearGradient(0, 22, 68, 118);
  gBR.addColorStop(0, '#E2E8F0');
  gBR.addColorStop(1, '#475569');
  c.fillStyle = gBR;
  c.beginPath(); c.moveTo(0, 62); c.lineTo(68, 22); c.lineTo(0, 118); c.closePath(); c.fill();

  c.strokeStyle = 'rgba(255,255,255,0.75)';
  c.lineWidth = 3;
  c.beginPath(); c.moveTo(0, -110); c.lineTo(0, 46); c.stroke();
  c.restore();
}

// 3D Satin Chrome & Obsidian High-Speed Latency Stopwatch (Robinhood Chain -110ms)
function drawChromeStopwatch(c, cx, cy, s, t) {
  c.save();
  c.translate(cx, cy);
  const ringShake = Math.sin(t * 28) * 0.055;
  c.rotate(-0.14 + ringShake);
  c.scale(s, s);

  // Motion ring arcs (satin silver)
  c.strokeStyle = 'rgba(35, 39, 49, 0.35)';
  c.lineWidth = 8;
  c.lineCap = 'round';
  for (const side of [-1, 1]) {
    c.beginPath();
    c.arc(side * 96, -86, 46, side > 0 ? -1.1 : Math.PI - 0.5, side > 0 ? 0.4 : Math.PI + 1.1);
    c.stroke();
  }

  // Twin chrome bells
  const bellG = c.createLinearGradient(-90, -130, 90, -60);
  bellG.addColorStop(0, '#FFFFFF');
  bellG.addColorStop(0.5, '#94A3B8');
  bellG.addColorStop(1, '#232731');
  c.fillStyle = bellG;
  for (const bx of [-72, 72]) {
    c.save();
    c.translate(bx, -84);
    c.rotate(bx < 0 ? -0.65 : 0.65);
    c.beginPath(); c.arc(0, 0, 44, Math.PI, 0); c.closePath(); c.fill();
    c.restore();
  }

  // Outer liquid-chrome body
  const bodyG = c.createRadialGradient(-30, -40, 15, 0, 0, 118);
  bodyG.addColorStop(0, '#FFFFFF');
  bodyG.addColorStop(0.55, '#CBD5E1');
  bodyG.addColorStop(0.85, '#475569');
  bodyG.addColorStop(1, '#1E2430');
  c.fillStyle = bodyG;
  c.beginPath(); c.arc(0, 0, 108, 0, Math.PI * 2); c.fill();

  // Crisp alabaster dial face
  c.fillStyle = '#F8FAFC';
  c.beginPath(); c.arc(0, 0, 82, 0, Math.PI * 2); c.fill();

  // Slate speed sweep wedge
  c.fillStyle = 'rgba(35, 39, 49, 0.16)';
  c.beginPath();
  c.moveTo(0, 0);
  c.arc(0, 0, 76, -Math.PI * 0.5, -Math.PI * 0.5 + ((t * 2.4) % (Math.PI * 1.4)) + 0.5);
  c.closePath();
  c.fill();

  c.strokeStyle = '#64748B';
  c.lineWidth = 4;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    c.beginPath();
    c.moveTo(Math.cos(a) * 64, Math.sin(a) * 64);
    c.lineTo(Math.cos(a) * 74, Math.sin(a) * 74);
    c.stroke();
  }

  const handA = -Math.PI * 0.5 + t * 5.8;
  c.strokeStyle = OPT_DARK;
  c.lineWidth = 8; c.lineCap = 'round';
  c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(-0.8) * 44, Math.sin(-0.8) * 44); c.stroke();
  c.strokeStyle = '#334155';
  c.lineWidth = 6;
  c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(handA) * 64, Math.sin(handA) * 64); c.stroke();
  c.fillStyle = OPT_DARK;
  c.beginPath(); c.arc(0, 0, 9, 0, Math.PI * 2); c.fill();

  c.restore();
}

// Monochrome Obsidian & Chrome mini tile icons (Beat 7)
function drawTileIcon(c, type, cx, cy, s) {
  c.save();
  c.translate(cx, cy);
  c.scale(s, s);
  if (type === 'eth') {
    drawEthCrystal(c, 0, 0, 0.36, 1.0);
  } else if (type === 'hl') {
    const g = c.createLinearGradient(-44, -26, 44, 26);
    g.addColorStop(0, '#2B303D');
    g.addColorStop(1, '#14171F');
    c.fillStyle = g;
    roundRectPath(c, -48, -32, 96, 64, 20);
    c.fill();
    c.fillStyle = '#F1F5F9';
    c.beginPath();
    c.moveTo(-22, 6); c.lineTo(-4, -18); c.lineTo(2, -2); c.lineTo(24, -12);
    c.lineTo(6, 18); c.lineTo(0, 2); c.closePath();
    c.fill();
  } else if (type === 'rh') {
    const g = c.createLinearGradient(-40, -40, 40, 40);
    g.addColorStop(0, '#3B4252');
    g.addColorStop(1, '#1E222B');
    c.fillStyle = g;
    roundRectPath(c, -40, -40, 80, 80, 22);
    c.fill();
    c.strokeStyle = '#F8FAFC';
    c.lineWidth = 8;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.beginPath();
    c.moveTo(-18, 20);
    c.quadraticCurveTo(-8, -12, 20, -20);
    c.moveTo(-2, -16);
    c.lineTo(20, -20);
    c.lineTo(14, 2);
    c.stroke();
  }
  c.restore();
}

// iPhone 15 Pro Mockup with Live Scrolling Optimum Signal Map & Feed UI (Obsidian + Silver)
function drawIPhoneSignalUI(c, cx, cy, scale, scrollP, t) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);

  const pw = 420;
  const ph = 840;
  const x0 = -pw / 2;
  const y0 = -ph / 2;

  c.shadowColor = 'rgba(20, 23, 31, 0.20)';
  c.shadowBlur = 46;
  c.shadowOffsetY = 24;
  c.fillStyle = OPT_DARK;
  roundRectPath(c, x0, y0, pw, ph, 58);
  c.fill();
  c.shadowColor = 'transparent';

  c.strokeStyle = '#64748B';
  c.lineWidth = 3;
  roundRectPath(c, x0 + 4, y0 + 4, pw - 8, ph - 8, 55);
  c.stroke();

  c.save();
  roundRectPath(c, x0 + 14, y0 + 14, pw - 28, ph - 28, 46);
  c.clip();

  c.fillStyle = '#FFFFFF';
  c.fillRect(x0 + 14, y0 + 14, pw - 28, ph - 28);

  const mapH = lerp(490, 250, scrollP);
  c.fillStyle = '#F1F5F9';
  c.fillRect(x0 + 14, y0 + 14, pw - 28, mapH);

  c.strokeStyle = '#DFE6EF';
  c.lineWidth = 2;
  for (let gx = x0 + 40; gx < x0 + pw; gx += 46) {
    c.beginPath(); c.moveTo(gx, y0 + 14); c.lineTo(gx - 28, y0 + 14 + mapH); c.stroke();
  }
  for (let gy = y0 + 50; gy < y0 + 14 + mapH; gy += 42) {
    c.beginPath(); c.moveTo(x0 + 14, gy); c.lineTo(x0 + pw - 14, gy + 16); c.stroke();
  }
  c.fillStyle = '#E2E8F0';
  roundRectPath(c, x0 + 36, y0 + 82, 130, 84, 24); c.fill();
  roundRectPath(c, x0 + 230, y0 + 140, 140, 96, 28); c.fill();

  const nodes = [
    [x0 + 88, y0 + 130, 'TYO'],
    [x0 + 204, y0 + 172, 'ETH'],
    [x0 + 318, y0 + 124, 'HL'],
    [x0 + 142, y0 + 240, 'NYC'],
    [x0 + 286, y0 + 225, 'RH'],
  ];
  c.strokeStyle = OPT_SLATE;
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(nodes[0][0], nodes[0][1]); c.quadraticCurveTo(nodes[1][0], nodes[1][1] - 32, nodes[2][0], nodes[2][1]);
  c.moveTo(nodes[0][0], nodes[0][1]); c.lineTo(nodes[3][0], nodes[3][1]); c.lineTo(nodes[4][0], nodes[4][1]); c.lineTo(nodes[2][0], nodes[2][1]);
  c.stroke();

  const pktP = (t * 1.4) % 1;
  const px = lerp(nodes[0][0], nodes[2][0], pktP);
  const py = lerp(nodes[0][1], nodes[2][1], pktP) - Math.sin(pktP * Math.PI) * 18;
  c.fillStyle = OPT_DARK;
  c.beginPath(); c.arc(px, py, 8, 0, Math.PI * 2); c.fill();
  for (const [nx, ny, lbl] of nodes) {
    if (ny < y0 + mapH - 12) {
      c.fillStyle = '#FFFFFF';
      c.strokeStyle = OPT_SLATE;
      c.lineWidth = 3;
      c.beginPath(); c.arc(nx, ny, 7, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = OPT_SLATE;
      c.font = '800 13px Archivo';
      c.textAlign = 'center';
      c.fillText(lbl, nx, ny - 12);
    }
  }

  const sheetY = y0 + 14 + mapH - 22;
  c.fillStyle = '#FFFFFF';
  c.shadowColor = 'rgba(0,0,0,0.08)';
  c.shadowBlur = 18;
  c.shadowOffsetY = -6;
  roundRectPath(c, x0 + 14, sheetY, pw - 28, ph - mapH + 20, 28);
  c.fill();
  c.shadowColor = 'transparent';

  c.fillStyle = '#CBD5E1';
  roundRectPath(c, -26, sheetY + 12, 52, 5, 3); c.fill();

  c.fillStyle = OPT_DARK;
  c.font = '800 22px Archivo';
  c.textAlign = 'left';
  c.fillText('Smooth routing ahead.', x0 + 34, sheetY + 52);

  const tileData = [
    ['hl',  'Hyperliquid', '~100ms'],
    ['rh',  'Robinhood',   '~37ms'],
    ['eth', '24h Trial',   '$1 USD'],
  ];
  tileData.forEach(([ic, title, sub], idx) => {
    const tx = x0 + 32 + idx * 120;
    const ty = sheetY + 68;
    c.fillStyle = '#F1F5F9';
    roundRectPath(c, tx, ty, 110, 96, 16); c.fill();
    drawTileIcon(c, ic, tx + 55, ty + 34, 0.42);
    c.fillStyle = OPT_DARK;
    c.font = '800 14px Archivo';
    c.textAlign = 'center';
    c.fillText(title, tx + 55, ty + 72);
    c.fillStyle = OPT_STEEL;
    c.font = '700 11px Archivo';
    c.fillText(sub, tx + 55, ty + 88);
  });

  c.fillStyle = '#F1F5F9';
  roundRectPath(c, x0 + 32, sheetY + 180, pw - 64, 46, 23); c.fill();
  c.fillStyle = '#64748B';
  c.font = '700 15px Archivo';
  c.textAlign = 'left';
  c.fillText('Optimum Console · Signal', x0 + 62, sheetY + 209);

  const rows = [
    ['Hyperliquid Perps', '99.86% first · ~100ms lead', OPT_SLATE],
    ['Robinhood Chain', '~37ms sequencer median lead', OPT_SLATE],
    ['24h Trial for $1', 'Pay by card or USDC', OPT_SLATE],
    ['Alpha Partner', 'Price fixed for 3 months', OPT_DARK],
  ];
  rows.forEach(([rTitle, rSub, rCol], idx) => {
    const ry = sheetY + 248 + idx * 62;
    c.fillStyle = idx === 3 ? '#E2E8F0' : '#F8FAFC';
    roundRectPath(c, x0 + 32, ry, pw - 64, 52, 14); c.fill();
    c.fillStyle = rCol;
    c.beginPath(); c.arc(x0 + 56, ry + 26, 9, 0, Math.PI * 2); c.fill();
    c.fillStyle = OPT_DARK;
    c.font = '800 15px Archivo';
    c.textAlign = 'left';
    c.fillText(rTitle, x0 + 76, ry + 23);
    c.fillStyle = '#64748B';
    c.font = '600 12px Archivo';
    c.fillText(rSub, x0 + 76, ry + 41);
  });

  c.fillStyle = OPT_DARK;
  c.font = '700 15px Archivo';
  c.textAlign = 'left';
  c.fillText('9:41', x0 + 44, y0 + 46);
  roundRectPath(c, -48, y0 + 26, 96, 26, 13);
  c.fill();

  c.restore();
  c.restore();
}

// =========================================================================
// 5. MAIN DETERMINISTIC FRAME RENDERER (window.renderAt(t))
// =========================================================================
function renderAt(t) {
  // ---- A. Update & Render WebGL 3D Liquid-Chrome Metaballs Background ----
  metaballUniforms.uTime.value = t;
  if (t < 0.82) {
    metaballUniforms.uMode.value = 0.0; // Studio mist underneath right side of liquid wave
    metaballUniforms.uOpacity.value = 0.90;
  } else if (t >= 21.40) {
    metaballUniforms.uMode.value = 2.0; // Finale 4-stage Optimum X Banner showcase!
    metaballUniforms.uOpacity.value = 0.96;
  } else {
    metaballUniforms.uMode.value = 0.0;
    metaballUniforms.uOpacity.value = 0.90;
  }
  renderer.render(glScene, glCam);

  // ---- B. Clear 2D Overlay Canvas ----
  ctx.clearRect(0, 0, W, H);

  // =======================================================================
  // BEAT 1 & 2 (0.00s - 1.63s): Obsidian Voronoi -> Liquid Wave Wipe -> Negotiating
  // =======================================================================
  if (t < 1.63) {
    const wipeP = easeInOutCubic(prog(t, 0.48, 0.82));

    if (wipeP < 0.999) {
      ctx.save();
      const waveX = lerp(W + 140, -180, wipeP);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(waveX, 0);
      for (let y = 0; y <= H; y += 30) {
        const wobble = Math.sin(y * 0.0085 + t * 10.0) * 68 * Math.sin(wipeP * Math.PI);
        ctx.lineTo(waveX + wobble, y);
      }
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.clip();

      ctx.globalAlpha = 0.90;
      drawObsidianVoronoiMesh(ctx, t);
      ctx.globalAlpha = 1.0;

      // Kinetic crisp white "Are you" sliding cleanly left as wave sweeps
      const pAre = easeOutBack(prog(t, 0.10, 0.38), 1.4);
      const pYou = easeOutBack(prog(t, 0.22, 0.48), 1.4);
      const driftLeft = wipeP * 380;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '800 170px Archivo';
      ctx.fillStyle = `rgba(255,255,255,${clamp(pAre, 0, 1)})`;
      ctx.fillText('Are', W * 0.37 - driftLeft, H * 0.50 + (1 - pAre) * 44);
      ctx.fillStyle = `rgba(226,232,240,${clamp(pYou, 0, 1)})`;
      ctx.fillText('you', W * 0.59 - driftLeft, H * 0.50 + (1 - pYou) * 44);
      ctx.restore();
    }

    // 2. Revealed Studio Alabaster Canvas: Obsidian "Still" (zero touch with wave!)
    if (t >= 0.62 && t < 1.02) {
      const pStillIn = easeOutCubic(prog(t, 0.64, 0.84));
      const pStillOut = prog(t, 0.88, 1.02);
      const alpha = pStillIn * (1 - pStillOut);
      ctx.save();
      const waveX = lerp(W + 140, -180, wipeP);
      ctx.beginPath();
      ctx.moveTo(W, 0);
      ctx.lineTo(waveX + 54, 0);
      for (let y = 0; y <= H; y += 30) {
        const wobble = Math.sin(y * 0.0085 + t * 10.0) * 68 * Math.sin(wipeP * Math.PI);
        ctx.lineTo(waveX + 54 + wobble, y);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.clip();

      ctx.globalAlpha = alpha;
      ctx.fillStyle = OPT_DARK;
      ctx.font = '800 176px Archivo';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const stillX = lerp(W * 0.58, W * 0.50, pStillIn);
      ctx.fillText('Still', stillX, H * 0.50 - pStillOut * 40);
      ctx.restore();
    }

    // 3. Tilted Official Optimum Obsidian-Chrome "Waiting" (0.94s -> 1.63s)
    if (t >= 0.94) {
      const word = 'Waiting';
      const rot = lerp(-0.085, 0.0, easeOutCubic(prog(t, 0.96, 1.50)));
      ctx.save();
      ctx.translate(W * 0.50, H * 0.50);
      ctx.rotate(rot);
      ctx.font = '800 156px Archivo';
      ctx.textBaseline = 'middle';
      const totalW = ctx.measureText(word).width;
      let curX = -totalW / 2;
      const gTxt = ctx.createLinearGradient(0, -80, 0, 80);
      gTxt.addColorStop(0, '#475569');
      gTxt.addColorStop(0.5, '#232731');
      gTxt.addColorStop(1, '#0F131A');
      for (let i = 0; i < word.length; i++) {
        const ch = word[i];
        const cw = ctx.measureText(ch).width;
        const cp = easeOutBack(prog(t, 0.96 + i * 0.025, 1.18 + i * 0.025), 1.35);
        ctx.save();
        ctx.translate(curX + cw / 2, (1 - cp) * 36);
        ctx.scale(lerp(0.7, 1.0, clamp(cp, 0, 1)), lerp(0.7, 1.0, clamp(cp, 0, 1)));
        ctx.globalAlpha = clamp(cp, 0, 1);
        ctx.fillStyle = gTxt;
        ctx.textAlign = 'center';
        ctx.fillText(ch, 0, 0);
        ctx.restore();
        curX += cw;
      }
      ctx.restore();
    }
    return;
  }

  // =======================================================================
  // BEAT 3 (1.63s - 3.83s): Live Traffic -> Rounded Card on Obsidian + Traffic Light + Van
  // =======================================================================
  if (t >= 1.63 && t < 3.83) {
    const shrinkP = easeInOutCubic(prog(t, 2.30, 2.74));

    if (shrinkP > 0.001) {
      drawObsidianVoronoiMesh(ctx, t);
    }

    const rawIdx = prog(t, 1.63, 3.83) * (TRAFFIC_FRAMES.length - 1);
    const tfIdx = Math.min(TRAFFIC_FRAMES.length - 1, Math.floor(rawIdx));
    const tImg = TRAFFIC_FRAMES[tfIdx];

    const cardW = lerp(W, 1140, shrinkP);
    const cardH = lerp(H, 600, shrinkP);
    const cardX = (W - cardW) / 2;
    const cardY = (H - cardH) / 2 + lerp(0, 12, shrinkP);
    const cardR = lerp(0, 48, shrinkP);

    ctx.save();
    roundRectPath(ctx, cardX, cardY, cardW, cardH, cardR);
    ctx.clip();
    if (tImg) {
      const blurPx = lerp(0, 9.5, easeOutCubic(prog(t, 2.45, 3.05)));
      if (blurPx > 0.2) ctx.filter = `blur(${blurPx.toFixed(1)}px) brightness(0.82)`;
      const z = lerp(1.06, 1.0, prog(t, 1.63, 2.50));
      const dw = cardW * z;
      const dh = cardH * z;
      ctx.drawImage(tImg, cardX - (dw - cardW) / 2, cardY - (dh - cardH) / 2, dw, dh);
      ctx.filter = 'none';
    }
    ctx.restore();

    if (shrinkP > 0.2) {
      ctx.save();
      ctx.strokeStyle = 'rgba(226,232,240,0.34)';
      ctx.lineWidth = 4;
      roundRectPath(ctx, cardX, cardY, cardW, cardH, cardR);
      ctx.stroke();
      ctx.restore();
    }

    if (t >= 2.40) {
      const tp = easeOutBack(prog(t, 2.42, 2.86), 1.3);
      ctx.save();
      ctx.globalAlpha = clamp(tp, 0, 1);
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 18;
      ctx.font = '900 144px Archivo';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'right';
      ctx.fillText('On-', W * 0.445, H * 0.51 + (1 - tp) * 28);
      ctx.textAlign = 'left';
      ctx.fillText('Chain', W * 0.555, H * 0.51 + (1 - tp) * 28);
      ctx.restore();
    }

    if (t >= 2.45) {
      const lp = easeOutBack(prog(t, 2.45, 2.90), 1.45);
      const ly = lerp(H + 180, H * 0.56, lp);
      drawTrafficLight3D(ctx, W * 0.50, ly, 1.05, t >= 3.18);
    }

    if (t >= 2.52) {
      const vp = easeOutCubic(prog(t, 2.52, 3.25));
      const vx = lerp(340, 690, vp);
      const vy = H * 0.675;
      drawBouncingVan(ctx, vx, vy, 1.32, 0.0, t, true);
    }
    return;
  }

  // =======================================================================
  // BEAT 4 (3.83s - 8.45s): Rolling Obsidian Hill + Van + 3 Frosted Liquid-Chrome Cards
  // =======================================================================
  if (t >= 3.83 && t < 8.45) {
    const hillIn = easeOutCubic(prog(t, 3.83, 4.22));
    const hillOut = easeInOutCubic(prog(t, 8.15, 8.45));
    const hillLift = (1 - hillIn) * 320 + hillOut * 360;

    const cards = [
      { id: 'eth', t0: 3.92, t1: 5.58, title1: 'Atomic DEX', title2: 'Arbitrage', tilt: -0.055 },
      { id: 'hl',  t0: 5.58, t1: 6.74, title1: 'Hyperliquid', title2: '99.86% First', tilt: 0.048 },
      { id: 'rh',  t0: 6.74, t1: 8.38, title1: 'Robinhood', title2: '~37ms Lead', tilt: -0.045 },
    ];

    for (const card of cards) {
      if (t < card.t0 - 0.08 || t > card.t1 + 0.14) continue;
      const pin = easeOutBack(prog(t, card.t0, card.t0 + 0.38), 1.45);
      const pout = easeInOutCubic(prog(t, card.t1 - 0.18, card.t1 + 0.10));
      const sc = lerp(0.55, 1.0, pin) * (1 - pout * 0.42);
      const alpha = clamp(pin * 1.4, 0, 1) * (1 - pout);
      const cw = 760, ch = 430;
      const cx = W * 0.52;
      const cy = H * 0.41 + (1 - pin) * 140 - pout * 90 + Math.sin(t * 2.8) * 8;
      const rot = card.tilt + Math.sin(t * 2.2) * 0.024 + pout * 0.14;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.scale(sc, sc);

      // Luminous Satin Silver-Chrome Frosted Outer Frame!
      ctx.shadowColor = 'rgba(35, 39, 49, 0.24)';
      ctx.shadowBlur = 42;
      ctx.fillStyle = '#E2E8F0';
      roundRectPath(ctx, -cw / 2 - 14, -ch / 2 - 14, cw + 28, ch + 28, 42);
      ctx.fill();
      ctx.shadowColor = 'transparent';

      ctx.save();
      roundRectPath(ctx, -cw / 2, -ch / 2, cw, ch, 32);
      ctx.clip();

      // Sleek Optimum Satin-Silver & Cool Slate Studio Card Gradient
      const bgG = ctx.createLinearGradient(-cw / 2, -ch / 2, cw / 2, ch / 2);
      bgG.addColorStop(0, '#F1F5F9');
      bgG.addColorStop(0.55, '#CBD5E1');
      bgG.addColorStop(1, '#94A3B8');
      ctx.fillStyle = bgG;
      ctx.fillRect(-cw / 2, -ch / 2, cw, ch);

      if (card.id === 'eth') {
        ctx.strokeStyle = 'rgba(255,255,255,0.65)';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(40, -10, 220, 74, -0.22, 0, Math.PI * 2); ctx.stroke();
        drawEthCrystal(ctx, 40, -12, 1.38, t);
      } else if (card.id === 'hl') {
        const sqY = 6;
        if (ASSETS.flash) {
          const fh = 340, fw = fh * (ASSETS.flash.naturalWidth / ASSETS.flash.naturalHeight);
          ctx.drawImage(ASSETS.flash, -210 - fw / 2, sqY + 8 - fh / 2 + Math.sin(t * 5.2 + 2) * 5, fw, fh);
        }
        if (ASSETS.baster) {
          const bh = 355, bw = bh * (ASSETS.baster.naturalWidth / ASSETS.baster.naturalHeight);
          ctx.drawImage(ASSETS.baster, 208 - bw / 2, sqY + 4 - bh / 2 + Math.sin(t * 5.2 + 1) * 5, bw, bh);
        }
        if (ASSETS.soros) {
          const sh = 355, sw = sh * (ASSETS.soros.naturalWidth / ASSETS.soros.naturalHeight);
          ctx.drawImage(ASSETS.soros, 0 - sw / 2, sqY - 12 - sh / 2 + Math.sin(t * 5.2) * 6, sw, sh);
        }
      } else if (card.id === 'rh') {
        drawChromeStopwatch(ctx, 72, -6, 1.38, t);
      }

      // Soft bottom obsidian readability vignette for razor-sharp white card title
      const vG = ctx.createLinearGradient(0, ch * 0.04, 0, ch * 0.5);
      vG.addColorStop(0, 'rgba(20, 23, 31, 0)');
      vG.addColorStop(1, 'rgba(20, 23, 31, 0.82)');
      ctx.fillStyle = vG;
      ctx.fillRect(-cw / 2, 0, cw, ch / 2);

      // Mini Optimum obsidian peanut badge top-right inside card
      drawOptimumPeanut(ctx, cw / 2 - 58, -ch / 2 + 44, 0.28, OPT_SLATE, 15);

      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = 'rgba(0,0,0,0.35)';
      ctx.shadowBlur = 14;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.font = '800 54px Archivo';
      ctx.fillText(card.title1, -cw / 2 + 34, ch / 2 - 76);
      ctx.font = '900 62px Archivo';
      ctx.fillText(card.title2, -cw / 2 + 34, ch / 2 - 22);
      ctx.restore();

      ctx.restore();
    }

    // 2. Rolling Organic Optimum Obsidian-Slate Hill at Bottom
    ctx.save();
    ctx.translate(0, hillLift);
    const hillPhase = t * 2.4;
    ctx.beginPath();
    ctx.moveTo(0, H + 60);
    for (let x = 0; x <= W; x += 24) {
      const nx = (x - W * 0.5) / (W * 0.44);
      const dome = Math.exp(-nx * nx * 1.45) * 355;
      const ripple = Math.sin(x * 0.0065 - hillPhase) * 34 * Math.exp(-nx * nx * 0.7);
      const y = H - dome - ripple + 36;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H + 60);
    ctx.closePath();
    const hG = ctx.createLinearGradient(0, H - 360, 0, H);
    hG.addColorStop(0, '#2B303D');
    hG.addColorStop(0.55, '#232731');
    hG.addColorStop(1, '#14171F');
    ctx.fillStyle = hG;
    ctx.fill();

    // Subtle metallic silver rim along crest
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.45)';
    ctx.lineWidth = 4;
    ctx.stroke();

    const vanX = W * 0.50;
    const hillYAt = (x) => {
      const nx = (x - W * 0.5) / (W * 0.44);
      const dome = Math.exp(-nx * nx * 1.45) * 355;
      const ripple = Math.sin(x * 0.0065 - hillPhase) * 34 * Math.exp(-nx * nx * 0.7);
      return H - dome - ripple + 36;
    };
    const yL = hillYAt(vanX - 40);
    const yR = hillYAt(vanX + 40);
    const slope = Math.atan2(yR - yL, 80);
    const vanY = hillYAt(vanX) + 92;

    drawBouncingVan(ctx, vanX, vanY, 1.42, slope * 0.85, t, true);
    ctx.restore();
    return;
  }

  // =======================================================================
  // BEAT 5 (8.45s - 10.65s): "Getting data" -> "Shouldn't be a struggle" + Sunday
  // =======================================================================
  if (t >= 8.45 && t < 10.65) {
    if (t < 9.18) {
      const p1 = easeOutBack(prog(t, 8.46, 8.76), 1.5);
      const p2 = easeOutBack(prog(t, 8.64, 8.94), 1.5);
      const pout = prog(t, 9.02, 9.18);
      ctx.save();
      ctx.globalAlpha = 1 - pout;
      ctx.font = '800 132px Archivo';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'right';
      ctx.fillStyle = OPT_SLATE;
      ctx.fillText('Hearing', W * 0.495, H * 0.50 + (1 - p1) * 40 - pout * 24);
      ctx.textAlign = 'left';
      ctx.fillStyle = OPT_STEEL;
      ctx.fillText('first', W * 0.52, H * 0.475 + (1 - p2) * 40 - pout * 24);
      ctx.restore();
    } else {
      const pin = easeOutCubic(prog(t, 9.18, 9.52));
      const pout = easeInOutCubic(prog(t, 10.42, 10.65));

      ctx.save();
      ctx.globalAlpha = pin * (1 - pout);
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      const baseX = 165 - pout * 60;
      const baseY = H * 0.50;
      ctx.font = '800 78px Archivo';
      ctx.fillStyle = OPT_STEEL;
      ctx.fillText("Shouldn't be a ", baseX, baseY);
      const wPrefix = ctx.measureText("Shouldn't be a ").width;
      ctx.fillStyle = OPT_DARK;
      ctx.fillText('struggle', baseX + wPrefix, baseY);
      ctx.restore();

      if (ASSETS.sunday) {
        const sp = easeOutBack(prog(t, 9.18, 9.58), 1.25);
        const dropOut = easeInOutCubic(prog(t, 10.38, 10.65));
        const imgH = 880;
        const imgW = imgH * (ASSETS.sunday.naturalWidth / ASSETS.sunday.naturalHeight);
        const sx = W * 0.725;
        const sy = H * 0.58 + (1 - sp) * 440 + dropOut * 520 + Math.sin(t * 6.5) * 6;
        const shake = Math.sin(t * 16.0) * 0.016 * clamp(prog(t, 9.55, 9.85), 0, 1);

        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(shake);
        ctx.drawImage(ASSETS.sunday, -imgW / 2, -imgH / 2, imgW, imgH);
        ctx.restore();
      }
    }
    return;
  }

  // =======================================================================
  // BEAT 6 & 7 (10.65s - 13.08s): Official Optimum X Avatar Icon Morph -> 3 Chain Tiles
  // =======================================================================
  if (t >= 10.65 && t < 13.08) {
    if (t < 11.58) {
      const pop = easeOutBack(prog(t, 10.68, 11.02), 1.55);
      const morph = easeInOutCubic(prog(t, 11.28, 11.58));
      const bw = lerp(248, 520, morph);
      const bh = lerp(248, 270, morph);
      const br = lerp(58, 38, morph);

      ctx.save();
      ctx.translate(W * 0.50, H * 0.50);
      ctx.scale(pop, pop);
      ctx.globalAlpha = 1 - morph * 0.85;

      ctx.shadowColor = 'rgba(20, 23, 31, 0.34)';
      ctx.shadowBlur = 44;
      ctx.shadowOffsetY = 18;
      ctx.fillStyle = OPT_SLATE;
      roundRectPath(ctx, -bw / 2, -bh / 2, bw, bh, br);
      ctx.fill();
      ctx.shadowColor = 'transparent';

      // Draw ACTUAL Official Optimum X Avatar (3D Liquid Chrome Peanut on #232731!)
      ctx.save();
      roundRectPath(ctx, -bw / 2, -bh / 2, bw, bh, br);
      ctx.clip();
      if (ASSETS.xAvatar) {
        const avS = 228;
        ctx.drawImage(ASSETS.xAvatar, -avS / 2, -avS / 2 - 14, avS, avS);
      } else {
        drawOptimumPeanut(ctx, 0, -14, 0.78, '#E2E8F0', 15);
      }
      ctx.fillStyle = '#E2E8F0';
      ctx.font = '800 28px Archivo';
      ctx.textAlign = 'center';
      ctx.fillText('SIGNAL', 0, 92);
      ctx.restore();

      ctx.strokeStyle = 'rgba(226,232,240,0.35)';
      ctx.lineWidth = 3;
      roundRectPath(ctx, -bw / 2, -bh / 2, bw, bh, br);
      ctx.stroke();

      ctx.restore();
    } else {
      const exitP = easeInOutCubic(prog(t, 12.88, 13.08));
      const tiles = [
        { ic: 'hl',  title: 'Hyperliquid', sub: '~100ms · $189/wk', delay: 0.00 },
        { ic: 'rh',  title: 'Robinhood',   sub: '~37ms · $168/wk',  delay: 0.08 },
        { ic: 'eth', title: '24h Trial',   sub: 'Start for $1',     delay: 0.16 },
      ];
      const tw = 310, th = 264, gap = 36;
      const startX = W * 0.50 - (tw * 3 + gap * 2) / 2;
      const tileY = 290;

      ctx.save();
      ctx.globalAlpha = 1 - exitP;
      ctx.translate(0, -exitP * 40);

      tiles.forEach((tile, idx) => {
        const tp = easeOutBack(prog(t, 11.58 + tile.delay, 11.96 + tile.delay), 1.4);
        const tx = startX + idx * (tw + gap);
        ctx.save();
        ctx.translate(tx + tw / 2, tileY + th / 2);
        ctx.scale(tp, tp);
        ctx.fillStyle = '#FFFFFF';
        ctx.shadowColor = 'rgba(20, 23, 31, 0.08)';
        ctx.shadowBlur = 24;
        ctx.shadowOffsetY = 10;
        roundRectPath(ctx, -tw / 2, -th / 2, tw, th, 32);
        ctx.fill();
        ctx.shadowColor = 'transparent';
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 2.5;
        roundRectPath(ctx, -tw / 2, -th / 2, tw, th, 32);
        ctx.stroke();

        drawTileIcon(ctx, tile.ic, 0, -40, 0.96);

        ctx.fillStyle = OPT_DARK;
        ctx.font = '800 34px Archivo';
        ctx.textAlign = 'center';
        ctx.fillText(tile.title, 0, 54);
        ctx.fillStyle = OPT_STEEL;
        ctx.font = '700 22px Archivo';
        ctx.fillText(tile.sub, 0, 92);
        ctx.restore();
      });

      const sp = easeOutCubic(prog(t, 11.68, 11.98));
      const barW = 920, barH = 122;
      const barX = (W - barW) / 2;
      const barY = 610 + (1 - sp) * 40;

      ctx.save();
      ctx.globalAlpha = sp * (1 - exitP);
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = 'rgba(20, 23, 31, 0.07)';
      ctx.shadowBlur = 22;
      roundRectPath(ctx, barX, barY, barW, barH, 61);
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 2.5;
      roundRectPath(ctx, barX, barY, barW, barH, 61);
      ctx.stroke();

      ctx.strokeStyle = OPT_SLATE;
      ctx.lineWidth = 6.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(barX + 76, barY + 56, 20, 0, Math.PI * 2);
      ctx.moveTo(barX + 91, barY + 71);
      ctx.lineTo(barX + 106, barY + 86);
      ctx.stroke();

      const fullQuery = 'Optimum Console · Signal Feeds';
      const typedN = Math.floor(prog(t, 11.82, 12.62) * fullQuery.length);
      const shown = fullQuery.slice(0, typedN);
      ctx.fillStyle = OPT_DARK;
      ctx.font = '700 38px Archivo';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(shown, barX + 152, barY + barH / 2 + 2);

      const twText = ctx.measureText(shown).width;
      if (Math.floor(t * 7) % 2 === 0 || typedN < fullQuery.length) {
        ctx.fillStyle = OPT_SLATE;
        ctx.fillRect(barX + 158 + twText, barY + 34, 4, 54);
      }
      ctx.restore();
      ctx.restore();
    }
    return;
  }

  // =======================================================================
  // BEAT 8 (13.08s - 14.15s): Recommended Optimum Signal Selection Card
  // =======================================================================
  if (t >= 13.08 && t < 14.15) {
    const pin = easeOutBack(prog(t, 13.08, 13.46), 1.35);
    const pout = easeInOutCubic(prog(t, 13.94, 14.15));
    const cw = 1140, ch = 310;

    ctx.save();
    ctx.translate(W * 0.50 - pout * 240, H * 0.50);
    ctx.scale(pin, pin);
    ctx.globalAlpha = clamp(pin, 0, 1) * (1 - pout);

    ctx.shadowColor = 'rgba(20, 23, 31, 0.14)';
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 14;
    ctx.fillStyle = '#FFFFFF';
    roundRectPath(ctx, -cw / 2, -ch / 2, cw, ch, 36);
    ctx.fill();
    ctx.shadowColor = 'transparent';

    ctx.strokeStyle = OPT_SLATE;
    ctx.lineWidth = 4;
    roundRectPath(ctx, -cw / 2, -ch / 2, cw, ch, 36);
    ctx.stroke();

    // Left Official Optimum X Avatar Tile
    ctx.save();
    roundRectPath(ctx, -cw / 2 + 44, -95, 210, 190, 28);
    ctx.clip();
    if (ASSETS.xAvatar) {
      ctx.drawImage(ASSETS.xAvatar, -cw / 2 + 44, -105, 210, 210);
    } else {
      ctx.fillStyle = OPT_SLATE;
      ctx.fillRect(-cw / 2 + 44, -95, 210, 190);
      drawOptimumPeanut(ctx, -cw / 2 + 149, 0, 0.70, '#E2E8F0', 15);
    }
    ctx.restore();

    ctx.textAlign = 'left';
    ctx.fillStyle = OPT_DARK;
    ctx.font = '800 50px Archivo';
    ctx.fillText('Optimum Signal', -cw / 2 + 296, -54);
    ctx.fillStyle = '#475569';
    ctx.font = '700 30px Archivo';
    ctx.fillText('~100ms median lead · 99.86% first', -cw / 2 + 296, -4);
    ctx.fillStyle = '#64748B';
    ctx.font = '600 26px Archivo';
    ctx.fillText('Robinhood Chain · Hyperliquid · Card or USDC', -cw / 2 + 296, 38);

    // Sleek Obsidian RECOMMENDED pill badge
    ctx.fillStyle = OPT_SLATE;
    roundRectPath(ctx, -cw / 2 + 296, 62, 248, 46, 12);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 23px Archivo';
    ctx.textAlign = 'center';
    ctx.fillText('24H TRIAL', -cw / 2 + 420, 93);

    ctx.textAlign = 'right';
    ctx.fillStyle = OPT_DARK;
    ctx.font = '900 58px Archivo';
    ctx.fillText('$1', cw / 2 - 56, -40);
    ctx.fillStyle = OPT_STEEL;
    ctx.font = '800 24px Archivo';
    ctx.fillText('First 24 hours', cw / 2 - 56, 4);

    ctx.restore();
    return;
  }

  // =======================================================================
  // BEAT 9 (14.15s - 16.15s): Optimum Mascot Driver in Sunlit Cabin (Chrome Frame)
  // =======================================================================
  if (t >= 14.15 && t < 16.15) {
    const slideIn = easeOutCubic(prog(t, 14.15, 14.52));
    const slideOut = easeInOutCubic(prog(t, 15.92, 16.15));
    const cw = 1140, ch = 640;
    const cx = lerp(-620, W * 0.50, slideIn) + slideOut * 140;
    const cy = H * 0.50 + slideOut * 120;

    ctx.save();
    ctx.globalAlpha = 1 - slideOut;
    ctx.translate(cx, cy);

    // Liquid-Chrome Silver Frame
    ctx.shadowColor = 'rgba(20, 23, 31, 0.28)';
    ctx.shadowBlur = 36;
    const frmG = ctx.createLinearGradient(-cw / 2, -ch / 2, cw / 2, ch / 2);
    frmG.addColorStop(0, '#FFFFFF');
    frmG.addColorStop(0.5, '#CBD5E1');
    frmG.addColorStop(1, '#64748B');
    ctx.fillStyle = frmG;
    roundRectPath(ctx, -cw / 2 - 10, -ch / 2 - 10, cw + 20, ch + 20, 48);
    ctx.fill();
    ctx.shadowColor = 'transparent';

    ctx.save();
    roundRectPath(ctx, -cw / 2, -ch / 2, cw, ch, 40);
    ctx.clip();
    if (ASSETS.driver) {
      const zoom = lerp(1.02, 1.075, prog(t, 14.15, 16.15));
      const panX = Math.sin(t * 2.1) * 10;
      const panY = Math.cos(t * 3.0) * 6;
      const dw = cw * zoom;
      const dh = ch * zoom;
      ctx.drawImage(ASSETS.driver, -dw / 2 + panX, -dh / 2 + panY, dw, dh);
    }

    const scG = ctx.createLinearGradient(0, ch * 0.04, 0, ch * 0.5);
    scG.addColorStop(0, 'rgba(20, 23, 31, 0)');
    scG.addColorStop(1, 'rgba(20, 23, 31, 0.76)');
    ctx.fillStyle = scG;
    ctx.fillRect(-cw / 2, 0, cw, ch / 2);

    const pL1 = easeOutBack(prog(t, 14.32, 14.64), 1.3);
    const pL2 = easeOutBack(prog(t, 14.52, 14.86), 1.3);
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(0,0,0,0.40)';
    ctx.shadowBlur = 16;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = '900 72px Archivo';
    ctx.globalAlpha = clamp(pL1, 0, 1) * (1 - slideOut);
    ctx.fillText('Let Signal', -cw / 2 + 44, ch / 2 - 106 + (1 - pL1) * 28);
    ctx.globalAlpha = clamp(pL2, 0, 1) * (1 - slideOut);
    ctx.fillText('Deliver First', -cw / 2 + 44, ch / 2 - 36 + (1 - pL2) * 28);
    ctx.restore();

    ctx.restore();
    return;
  }

  // =======================================================================
  // BEAT 10 (16.15s - 19.65s): Mirror-Flipped iPhone Mockups + Monochrome Headlines
  // =======================================================================
  if (t >= 16.15 && t < 19.65) {
    if (t < 17.92) {
      const pin = easeOutCubic(prog(t, 16.15, 16.62));
      const scrollP = easeInOutCubic(prog(t, 16.68, 17.55));
      const phoneY = lerp(H + 340, H * 0.52, pin) - scrollP * 70;
      drawIPhoneSignalUI(ctx, W * 0.28, phoneY, 1.04, scrollP, t);

      const pNo = easeOutBack(prog(t, 16.18, 16.48), 1.3);
      const pCol = easeOutBack(prog(t, 16.32, 16.66), 1.3);
      ctx.save();
      ctx.font = '800 108px Archivo';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      const tx = W * 0.485;
      ctx.globalAlpha = clamp(pNo, 0, 1);
      ctx.fillStyle = OPT_STEEL;
      ctx.fillText('No', tx, H * 0.50 + (1 - pNo) * 32);
      const wNo = ctx.measureText('No ').width;
      ctx.globalAlpha = clamp(pCol, 0, 1);
      ctx.fillStyle = OPT_DARK;
      ctx.fillText('Feed Lag', tx + wNo, H * 0.50 + (1 - pCol) * 32);
      ctx.restore();
    } else {
      const pin = easeOutCubic(prog(t, 17.92, 18.35));
      const pout = easeInOutCubic(prog(t, 19.44, 19.65));
      const scrollP = easeInOutCubic(prog(t, 18.02, 19.15));
      const phoneY = lerp(H * 0.44, H * 0.64, pin) + pout * 480;

      ctx.save();
      ctx.globalAlpha = 1 - pout;
      drawIPhoneSignalUI(ctx, W * 0.72, phoneY, 1.04, scrollP, t);

      const pNo = easeOutBack(prog(t, 17.94, 18.22), 1.3);
      const pFib = easeOutBack(prog(t, 18.06, 18.40), 1.3);
      ctx.font = '800 104px Archivo';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      const tx = W * 0.115;
      ctx.globalAlpha = clamp(pNo, 0, 1) * (1 - pout);
      ctx.fillStyle = OPT_STEEL;
      ctx.fillText('No', tx, H * 0.50 + (1 - pNo) * 28);
      const wNo = ctx.measureText('No ').width;
      ctx.globalAlpha = clamp(pFib, 0, 1) * (1 - pout);
      ctx.fillStyle = OPT_DARK;
      ctx.fillText('Missed Fills', tx + wNo, H * 0.50 + (1 - pFib) * 28);
      ctx.restore();
    }
    return;
  }

  // =======================================================================
  // BEAT 11a (19.65s - 21.42s): Scale-Contrast CTA "Just Plug and Trade"
  // =======================================================================
  if (t >= 19.65 && t < 21.42) {
    const pout = easeInOutCubic(prog(t, 21.22, 21.42));
    const parts = [
      { txt: 'One Key.', size: 86,  col: OPT_STEEL, t0: 19.68 },
      { txt: 'Plug',     size: 146, col: OPT_DARK,  t0: 19.84 },
      { txt: 'and',      size: 86,  col: OPT_STEEL, t0: 20.02 },
      { txt: 'Trade',    size: 146, col: OPT_DARK,  t0: 20.16 },
    ];
    const gap = 26;
    const widths = parts.map((p) => {
      ctx.font = `900 ${p.size}px Archivo`;
      return ctx.measureText(p.txt).width;
    });
    const totalW = widths.reduce((a, b) => a + b, 0) + gap * (parts.length - 1);
    let curX = (W - totalW) / 2;

    ctx.save();
    ctx.globalAlpha = 1 - pout;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    const baseY = H * 0.54;

    parts.forEach((p, idx) => {
      const anim = easeOutBack(prog(t, p.t0, p.t0 + 0.32), 1.55);
      ctx.save();
      ctx.translate(curX + widths[idx] / 2, baseY + (1 - anim) * 48);
      ctx.scale(lerp(0.65, 1.0, clamp(anim, 0, 1)), lerp(0.65, 1.0, clamp(anim, 0, 1)));
      ctx.globalAlpha = clamp(anim, 0, 1) * (1 - pout);
      ctx.font = `900 ${p.size}px Archivo`;
      ctx.fillStyle = p.col;
      ctx.fillText(p.txt, 0, 0);
      ctx.restore();
      curX += widths[idx] + gap;
    });
    ctx.restore();
    return;
  }

  // =======================================================================
  // BEAT 11b (21.42s - 23.70s): Official Optimum X Obsidian Logo + 4 Liquid-Chrome Metaballs
  // =======================================================================
  if (t >= 21.42) {
    const rev = easeOutCubic(prog(t, 21.44, 22.05));
    const pop = easeOutBack(prog(t, 21.44, 21.95), 1.25);
    const subP = easeOutCubic(prog(t, 21.92, 22.38));

    ctx.save();
    ctx.translate(W * 0.50, H * 0.465);
    ctx.scale(lerp(0.88, 1.0, pop), lerp(0.88, 1.0, pop));

    // Official Optimum Wordmark in EXACT Official X Obsidian Slate (#232731)!
    if (ASSETS.wordmarkObsidian) {
      const targetW = 760;
      const targetH = targetW * (ASSETS.wordmarkObsidian.height / ASSETS.wordmarkObsidian.width);
      ctx.save();
      ctx.beginPath();
      ctx.rect(-targetW / 2 - 10, -targetH / 2 - 20, (targetW + 20) * rev, targetH + 40);
      ctx.clip();
      ctx.drawImage(ASSETS.wordmarkObsidian, -targetW / 2, -targetH / 2, targetW, targetH);
      ctx.restore();
    }
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = subP;
    const tagY = H * 0.605 + (1 - subP) * 24;

    ctx.fillStyle = OPT_SLATE;
    roundRectPath(ctx, W * 0.50 - 116, tagY - 34, 232, 54, 27);
    ctx.fill();
    ctx.fillStyle = '#F8FAFC';
    ctx.font = '900 28px Archivo';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('S I G N A L', W * 0.50, tagY - 6);

    ctx.fillStyle = OPT_STEEL;
    ctx.font = '700 30px Archivo';
    ctx.fillText('Speed is money. 24h trial for $1.', W * 0.50, tagY + 58);
    ctx.restore();
  }
}

window.renderAt = renderAt;
window.__READY = false;

loadAllAssets().then(() => {
  renderAt(0);
  window.__READY = true;
});
