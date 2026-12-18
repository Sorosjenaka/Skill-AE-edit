import * as THREE from './three.module.js';
import { AUDIO } from './music-data.js';

const W = 1080;
const H = 1080;
const stage = document.getElementById('stage');
const ctx = stage.getContext('2d', { alpha: false });

const scratch = document.createElement('canvas');
scratch.width = W;
scratch.height = H;
const sctx = scratch.getContext('2d');

// ---------------------------------------------------------------------------
// PALETTE (Locked from moodreel MEASURE.md + rea-video 29-shot review)
// ---------------------------------------------------------------------------
const C = {
  void: '#030102',
  velvet: '#180302',
  darkRed: '#380D0B',
  blood: '#600A04',
  crimson: '#D91424',
  signalRed: '#E60012',
  chalk: '#F5F3EE',
  ink: '#0E0E12',
  emerald: '#00E070',
  yellow: '#F7D61E',
  orange: '#F06A14',
  magenta: '#F222A8',
  exitGreen: '#18F078',
  bulbGold: '#FFCF6E',
  paper: '#ECE8E1',
};

// ---------------------------------------------------------------------------
// DETERMINISTIC MATH, EASING & AUDIO REACTIVITY (119.085 BPM music-data.js)
// ---------------------------------------------------------------------------
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const norm = (t, t0, t1) => clamp((t - t0) / Math.max(1e-6, t1 - t0), 0, 1);

const easeOutCubic = (x) => 1 - Math.pow(1 - clamp(x), 3);
const easeOutQuart = (x) => 1 - Math.pow(1 - clamp(x), 4);
const easeInQuart = (x) => Math.pow(clamp(x), 4);
const easeInOutCubic = (x) => {
  x = clamp(x);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
const easeOutBack = (x, s = 1.70158) => {
  x = clamp(x);
  const c3 = s + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);
};

// Seeded deterministic PRNG for dust embers & glitch slices
function hash1(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function kickPulse(t, decay = 0.13) {
  let best = 0;
  for (let i = 0; i < AUDIO.onsets.kick.length; i++) {
    const [kt, str] = AUDIO.onsets.kick[i];
    const dt = t - kt;
    if (dt >= 0 && dt < decay * 3) {
      const p = str * Math.exp(-dt / decay);
      if (p > best) best = p;
    }
  }
  return best;
}

function beatPulse(t, decay = 0.14) {
  let best = 0;
  for (let i = 0; i < AUDIO.beats.length; i++) {
    const dt = t - AUDIO.beats[i];
    if (dt >= 0 && dt < decay * 3) {
      const p = Math.exp(-dt / decay);
      if (p > best) best = p;
    }
  }
  return best;
}

// ---------------------------------------------------------------------------
// ASSET LOADING & PRE-BAKED STYLIZATION (6-Squad Full Cinema Cast!)
// ---------------------------------------------------------------------------
const ASSET_FILES = {
  wordmarkWhite: '../assets/brand_wordmark_white.png',
  wordmarkGold: '../assets/brand_wordmark_gold.png',
  peanutWhite: '../assets/brand_peanut_white.png',
  peanutGold: '../assets/brand_peanut_gold.png',
  logo3d: '../assets/brand_logo_3d.png',
  // 1. Optimum Mascot (NO banned static front pose, RAZOR-SHARP FIXED KATANA BLADE!)
  optBack: '../assets/opt_back.png',
  optDj: '../assets/opt_dj.png',
  optKatanaV1: '../assets/opt_katana_v1.png',
  optKatanaV2: '../assets/opt_katana_v2.png',
  optNoirWatch: '../assets/opt_noir_watch.png',
  optLeap: '../assets/opt_leap.png',
  // 2. Soros (NO banned static front pose!)
  sorosSpin: '../assets/soros_spin.png',
  sorosPopart: '../assets/soros_popart.png',
  sorosSkate: '../assets/soros_skate.png',
  sorosPeace: '../assets/soros_peace.png',
  sorosMangaBw: '../assets/soros_manga_bw.png',
  // 3. Flash (incl. NEW streetwear & zine poses!)
  flashCyber: '../assets/flash_cyber.png',
  flashZine: '../assets/flash_zine.png',
  flashPunk: '../assets/flash_punk.png',
  flashShoulder: '../assets/flash_shoulder.png',
  // 4. Sunday (incl. NEW skate & DJ pop-art poses!)
  sundaySkate: '../assets/sunday_skate.png',
  sundayDj: '../assets/sunday_dj.png',
  sundayStride: '../assets/sunday_stride.png',
  // 5. Baster (BRAND-NEW crimson leather bomber streetwear pose!)
  basterBomber: '../assets/baster_new_bomber.png',
  basterWave: '../assets/baster_wave.png',
  // 6. Jultoshi / Phantom (BRAND-NEW billowing Phantom-Thief streetwear pose!)
  jultPhantom: '../assets/jultoshi_new_phantom.png',
};

const IMGS = {};
const STYLED = {}; // Pre-baked stylized variants: bw, crimson, whiteSil, magentaRim, sticker

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const im = new Image();
    im.onload = () => resolve(im);
    im.onerror = () => reject(new Error(`Failed to load ${src}`));
    im.src = src;
  });
}

function bakeVariant(img, mode, maxDim = 680) {
  const sc = Math.min(1, maxDim / Math.max(img.width, img.height));
  const w = Math.max(2, Math.round(img.width * sc));
  const h = Math.max(2, Math.round(img.height * sc));
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const g = cv.getContext('2d');
  g.drawImage(img, 0, 0, w, h);

  if (mode === 'whiteSil') {
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = '#FFFFFF';
    g.fillRect(0, 0, w, h);
    return cv;
  }
  if (mode === 'crimsonSil') {
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = C.signalRed;
    g.fillRect(0, 0, w, h);
    return cv;
  }

  const id = g.getImageData(0, 0, w, h);
  const d = id.data;
  for (let i = 0; i < d.length; i += 4) {
    const a = d[i + 3];
    if (a < 8) continue;
    const r = d[i], gr = d[i + 1], b = d[i + 2];
    const luma = 0.299 * r + 0.587 * gr + 0.114 * b;
    if (mode === 'bw') {
      // High-contrast Seinen ink manga curve
      const v = luma > 135 ? 244 : (luma < 62 ? 12 : Math.round(((luma - 62) / 73) * 232 + 12));
      d[i] = v; d[i + 1] = v; d[i + 2] = Math.round(v * 0.98);
    } else if (mode === 'crimson') {
      // Blood-red cinema tint (Act 4)
      d[i] = Math.min(255, Math.round(luma * 1.25 + 48));
      d[i + 1] = Math.round(luma * 0.14);
      d[i + 2] = Math.round(luma * 0.16);
    } else if (mode === 'magentaRim') {
      // Hot magenta rim-lit anime finish (Act 3 yellow spiral)
      d[i] = Math.min(255, Math.round(luma * 1.15 + 75));
      d[i + 1] = Math.round(luma * 0.32 + 12);
      d[i + 2] = Math.min(255, Math.round(luma * 1.05 + 62));
    }
  }
  g.putImageData(id, 0, 0);
  return cv;
}

function buildStickerBorder(img, whitePad = 10, inkPad = 5, maxDim = 640) {
  const sc = Math.min(1, maxDim / Math.max(img.width, img.height));
  const sw = Math.round(img.width * sc);
  const sh = Math.round(img.height * sc);
  const pad = whitePad + inkPad + 8;
  const out = document.createElement('canvas');
  out.width = sw + pad * 2;
  out.height = sh + pad * 2;
  const octx = out.getContext('2d');

  const stamp = (rad, col) => {
    const tmp = document.createElement('canvas');
    tmp.width = sw; tmp.height = sh;
    const tc = tmp.getContext('2d');
    tc.drawImage(img, 0, 0, sw, sh);
    tc.globalCompositeOperation = 'source-in';
    tc.fillStyle = col;
    tc.fillRect(0, 0, sw, sh);
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      octx.drawImage(tmp, pad + Math.cos(a) * rad, pad + Math.sin(a) * rad);
    }
    octx.drawImage(tmp, pad, pad);
  };
  if (inkPad > 0) stamp(whitePad + inkPad, C.ink);
  if (whitePad > 0) stamp(whitePad, '#FFFFFF');
  octx.drawImage(img, pad, pad, sw, sh);
  return out;
}

function drawSprite(g, img, cx, cy, targetH, rot = 0, flipX = false, alpha = 1) {
  if (!img || alpha <= 0.002) return;
  const aspect = img.width / img.height;
  const dh = targetH;
  const dw = dh * aspect;
  g.save();
  g.globalAlpha = alpha;
  g.translate(cx, cy);
  if (rot) g.rotate(rot);
  if (flipX) g.scale(-1, 1);
  g.drawImage(img, -dw / 2, -dh / 2, dw, dh);
  g.restore();
}

// ---------------------------------------------------------------------------
// GLOBAL ATMOSPHERIC DUST EMBERS (MEASURE.md: ~350 specks rising @ -98.6 deg)
// ---------------------------------------------------------------------------
function drawRisingEmbers(g, t, count = 160, color = 'rgba(255, 200, 150, 0.42)') {
  g.save();
  g.fillStyle = color;
  for (let i = 0; i < count; i++) {
    const x0 = hash1(i * 3.1) * W;
    const y0 = hash1(i * 7.3) * H;
    const spd = 85 + hash1(i * 11.7) * 195;
    const r = 1.2 + hash1(i * 19.3) * 1.8;
    const driftX = (hash1(i * 5.9) - 0.56) * 42;
    const x = ((x0 + driftX * t) % W + W) % W;
    const y = ((y0 - spd * t) % H + H) % H;
    g.globalAlpha = 0.2 + 0.5 * hash1(i * 13.1);
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  g.restore();
}

// Subtle RGB corner chromatic aberration post-pass (MEASURE.md: fringe 0.4-0.9px)
function applyChromaticAberration(g, px = 4.0) {
  if (px <= 0.2) return;
  sctx.clearRect(0, 0, W, H);
  sctx.drawImage(stage, 0, 0);
  g.save();
  g.globalCompositeOperation = 'lighter';
  g.globalAlpha = 0.14;
  g.drawImage(scratch, -px, 0);
  g.drawImage(scratch, px, 0);
  g.restore();
}

// ---------------------------------------------------------------------------
// THREE.JS OFFSCREEN 3D ENGINE (4 Dedicated 3D Worlds!)
// ---------------------------------------------------------------------------
const glCanvas = document.createElement('canvas');
glCanvas.width = W;
glCanvas.height = H;
const renderer = new THREE.WebGLRenderer({
  canvas: glCanvas,
  alpha: true,
  antialias: true,
  preserveDrawingBuffer: true,
});
renderer.setSize(W, H, false);
renderer.setPixelRatio(1);
renderer.outputColorSpace = THREE.SRGBColorSpace;

const cam3D = new THREE.PerspectiveCamera(50, 1, 0.1, 160);

// === 3D WORLD 1: DARK CRIMSON-VELVET CINEMA AUDITORIUM (Act 1: 0.00-1.50s) ===
const theaterScene = new THREE.Scene();
theaterScene.background = new THREE.Color(0x060102);
theaterScene.fog = new THREE.FogExp2(0x090203, 0.036);

function buildTheaterWorld() {
  const amb = new THREE.AmbientLight(0x88242b, 1.9);
  theaterScene.add(amb);
  const seatSpot = new THREE.PointLight(0xff4252, 28, 32);
  seatSpot.position.set(0, 3.8, 3.5);
  theaterScene.add(seatSpot);
  const screenGlow = new THREE.PointLight(0xd91424, 20, 35);
  screenGlow.position.set(0, 2.5, -14);
  theaterScene.add(screenGlow);

  // Coffered warm-brown/crimson theater ceiling with glowing pin-spot grid (exact match to 0.0-1.0s!)
  const ceilGeo = new THREE.PlaneGeometry(24, 28);
  const ceilCanvas = document.createElement('canvas');
  ceilCanvas.width = 512; ceilCanvas.height = 512;
  const cg = ceilCanvas.getContext('2d');
  cg.fillStyle = '#2B1110';
  cg.fillRect(0, 0, 512, 512);
  cg.strokeStyle = '#5B2B26';
  cg.lineWidth = 4;
  for (let i = 0; i <= 512; i += 64) {
    cg.beginPath(); cg.moveTo(i, 0); cg.lineTo(i, 512); cg.stroke();
    cg.beginPath(); cg.moveTo(0, i); cg.lineTo(512, i); cg.stroke();
  }
  for (let y = 32; y < 512; y += 64) {
    for (let x = 32; x < 512; x += 64) {
      const rg = cg.createRadialGradient(x, y, 1, x, y, 14);
      rg.addColorStop(0, '#FFFFFF');
      rg.addColorStop(0.3, '#FFE0A6');
      rg.addColorStop(1, 'rgba(255,180,100,0)');
      cg.fillStyle = rg;
      cg.fillRect(x - 14, y - 14, 28, 28);
    }
  }
  const ceilTex = new THREE.CanvasTexture(ceilCanvas);
  ceilTex.colorSpace = THREE.SRGBColorSpace;
  const ceil = new THREE.Mesh(ceilGeo, new THREE.MeshBasicMaterial({ map: ceilTex }));
  ceil.rotation.x = Math.PI / 2;
  ceil.position.set(0, 6.4, -4);
  theaterScene.add(ceil);

  // Side crimson velvet walls & curtains
  const wallMat = new THREE.MeshLambertMaterial({ color: 0x2a0709 });
  const leftW = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), wallMat);
  leftW.rotation.y = Math.PI / 2;
  leftW.position.set(-10.5, 0.5, -5);
  theaterScene.add(leftW);
  const rightW = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), wallMat);
  rightW.rotation.y = -Math.PI / 2;
  rightW.position.set(10.5, 0.5, -5);
  theaterScene.add(rightW);

  // Giant pure black cinema screen at front
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(18.5, 9.6),
    new THREE.MeshBasicMaterial({ color: 0x020102 })
  );
  screen.position.set(0, 1.3, -15.5);
  theaterScene.add(screen);

  // Plush crimson velvet theater seat rows (5 tiered rows stepping down toward screen!)
  const seatBackGeo = new THREE.BoxGeometry(1.55, 1.85, 0.36);
  const seatTopGeo = new THREE.CylinderGeometry(0.18, 0.18, 1.55, 10);
  const seatMat = new THREE.MeshLambertMaterial({ color: 0x8b151e });
  const seatDarkMat = new THREE.MeshLambertMaterial({ color: 0x4e090f });

  for (let row = 0; row < 5; row++) {
    const z = 4.6 - row * 2.4;
    const y = -1.6 - row * 0.42;
    for (let col = -5; col <= 5; col++) {
      const grp = new THREE.Group();
      const back = new THREE.Mesh(seatBackGeo, row % 2 === 0 ? seatMat : seatDarkMat);
      const top = new THREE.Mesh(seatTopGeo, seatMat);
      top.rotation.z = Math.PI / 2;
      top.position.y = 0.92;
      grp.add(back, top);
      grp.position.set(col * 1.75, y, z);
      theaterScene.add(grp);
    }
  }
}

// === 3D WORLD 2: RED-LIT SUBWAY CAR CORRIDOR (Act 3a: 6.40-7.30s) ===
const subwayScene = new THREE.Scene();
subwayScene.background = new THREE.Color(0x160304);
subwayScene.fog = new THREE.FogExp2(0x1b0405, 0.055);
let subwayEyeMesh = null;

function buildSubwayWorld() {
  const amb = new THREE.AmbientLight(0xaa1a20, 1.6);
  subwayScene.add(amb);
  const pt = new THREE.PointLight(0xff2b38, 22, 32);
  pt.position.set(0, 2.5, -2);
  subwayScene.add(pt);

  // Floor & ceiling
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(8, 36), new THREE.MeshLambertMaterial({ color: 0x1a0607 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -3.0, -10);
  subwayScene.add(floor);

  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(8, 36), new THREE.MeshLambertMaterial({ color: 0x3b090c }));
  ceil.rotation.x = Math.PI / 2;
  ceil.position.set(0, 3.3, -10);
  subwayScene.add(ceil);

  // Subway interior walls with crisp white sliding doors & dark windows (exact match to 6.5s!)
  const wallCanvas = document.createElement('canvas');
  wallCanvas.width = 1024; wallCanvas.height = 512;
  const wg = wallCanvas.getContext('2d');
  wg.fillStyle = '#5A0D10';
  wg.fillRect(0, 0, 1024, 512);
  // 3 sliding doors along the carriage
  for (let i = 0; i < 3; i++) {
    const dx = 70 + i * 330;
    wg.fillStyle = '#EAE4DF';
    wg.fillRect(dx, 56, 200, 440);
    wg.strokeStyle = '#141418';
    wg.lineWidth = 8;
    wg.strokeRect(dx, 56, 200, 440);
    wg.beginPath(); wg.moveTo(dx + 100, 56); wg.lineTo(dx + 100, 496); wg.stroke();
    // Door windows
    wg.fillStyle = '#180506';
    wg.fillRect(dx + 18, 92, 66, 170);
    wg.fillRect(dx + 116, 92, 66, 170);
  }
  const wallTex = new THREE.CanvasTexture(wallCanvas);
  wallTex.colorSpace = THREE.SRGBColorSpace;
  wallTex.wrapS = THREE.RepeatWrapping;
  wallTex.repeat.set(2, 1);

  const sideMat = new THREE.MeshBasicMaterial({ map: wallTex });
  const lw = new THREE.Mesh(new THREE.PlaneGeometry(34, 6.4), sideMat);
  lw.rotation.y = Math.PI / 2; lw.position.set(-3.4, 0.1, -10);
  subwayScene.add(lw);
  const rw = new THREE.Mesh(new THREE.PlaneGeometry(34, 6.4), sideMat);
  rw.rotation.y = -Math.PI / 2; rw.position.set(3.4, 0.1, -10);
  subwayScene.add(rw);

  // End carriage bulkhead with center window
  const endWall = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 6.4), new THREE.MeshBasicMaterial({ color: 0x240507 }));
  endWall.position.set(0, 0.1, -24);
  subwayScene.add(endWall);

  // Glowing golden-yellow eye/emblem panel suspended on upper left ceiling (exact 6.5s motif!)
  const eyeCv = document.createElement('canvas');
  eyeCv.width = 512; eyeCv.height = 256;
  const eg = eyeCv.getContext('2d');
  eg.fillStyle = '#F7D61E';
  eg.beginPath();
  eg.moveTo(30, 128);
  eg.quadraticCurveTo(256, 10, 482, 128);
  eg.quadraticCurveTo(256, 246, 30, 128);
  eg.closePath();
  eg.fill();
  eg.lineWidth = 14; eg.strokeStyle = '#121215'; eg.stroke();
  eg.fillStyle = '#D91424';
  eg.beginPath(); eg.arc(256, 128, 66, 0, Math.PI * 2); eg.fill();
  if (IMGS.peanutWhite) eg.drawImage(IMGS.peanutWhite, 206, 98, 100, 60);
  const eyeTex = new THREE.CanvasTexture(eyeCv);
  eyeTex.colorSpace = THREE.SRGBColorSpace;
  subwayEyeMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 1.9), new THREE.MeshBasicMaterial({ map: eyeTex, transparent: true }));
  subwayEyeMesh.position.set(-0.6, 2.2, -9.5);
  subwayScene.add(subwayEyeMesh);
}

// === 3D WORLD 3: BRUTALIST CRIMSON SKYSCRAPER CITYSCAPE (Act 3b: 7.30-8.30s) ===
const cityScene = new THREE.Scene();
cityScene.background = new THREE.Color(0x090203);
const cityGroup = new THREE.Group();
cityScene.add(cityGroup);

function buildCityWorld() {
  const targetCv = document.createElement('canvas');
  targetCv.width = 512; targetCv.height = 512;
  const tg = targetCv.getContext('2d');
  tg.fillStyle = '#520B0A';
  tg.fillRect(0, 0, 512, 512);
  // Diagonal orange/yellow hypnotic target rings on skyscraper face (exact 7.5s motif!)
  for (let r = 360; r >= 40; r -= 42) {
    tg.beginPath();
    tg.arc(320, 140, r, 0, Math.PI * 2);
    tg.fillStyle = (Math.floor(r / 42) % 2 === 0) ? '#E87A14' : '#7A110E';
    tg.fill();
  }
  // Black architectural window grid
  tg.fillStyle = '#0A0708';
  for (let y = 30; y < 500; y += 52) {
    for (let x = 24; x < 490; x += 56) {
      tg.fillRect(x, y, 28, 30);
    }
  }
  const targetTex = new THREE.CanvasTexture(targetCv);
  targetTex.colorSpace = THREE.SRGBColorSpace;

  const bldgMat1 = new THREE.MeshBasicMaterial({ map: targetTex });
  const bldgMat2 = new THREE.MeshBasicMaterial({ color: 0x7c1012 });
  const bldgMat3 = new THREE.MeshBasicMaterial({ color: 0x1e0809 });
  const wireMat = new THREE.LineBasicMaterial({ color: 0x100405 });

  const specs = [
    [-4.8, 0.5, -10, 3.6, 12.0, 3.6, bldgMat1, 0.14],
    [4.4, 1.5, -11, 4.2, 14.0, 4.0, bldgMat1, -0.10],
    [-1.4, -1.8, -14, 3.0, 9.5, 3.0, bldgMat2, 0.05],
    [1.6, -2.5, -13, 2.8, 8.5, 2.8, bldgMat3, -0.06],
    [-6.6, -2.2, -7.5, 2.6, 8.0, 2.6, bldgMat2, 0.22],
    [6.4, -1.5, -7.5, 2.8, 9.0, 2.8, bldgMat3, -0.18],
  ];
  for (const [x, y, z, bw, bh, bd, mat, rz] of specs) {
    const geo = new THREE.BoxGeometry(bw, bh, bd);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.rotation.z = rz;
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), wireMat);
    mesh.add(edges);
    cityGroup.add(mesh);
  }
  // Low skyline red-block horizon bar at bottom
  for (let i = -8; i <= 8; i++) {
    const h = 1.2 + hash1(i * 17.3) * 2.4;
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, h, 0.95),
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xd91424 : 0x8e0b14 })
    );
    m.position.set(i * 0.98, -4.4 + h / 2, -6.5);
    cityGroup.add(m);
  }
}

// === 3D WORLD 4: DARK CRIMSON GALLERY HALLWAY & MARQUEE POSTERS (Act 6: 21.73-27.10s!) ===
const hallScene = new THREE.Scene();
hallScene.background = new THREE.Color(0x050203);
hallScene.fog = new THREE.FogExp2(0x080204, 0.036);

function makeMarqueePosterTexture(title, subtitle, accentHex, heroImg) {
  const cv = document.createElement('canvas');
  cv.width = 512; cv.height = 680;
  const g = cv.getContext('2d');

  // Outer crimson marquee frame studded with glowing warm-gold Hollywood bulbs!
  g.fillStyle = '#7A0D16';
  g.fillRect(0, 0, 512, 680);
  g.strokeStyle = '#180406';
  g.lineWidth = 8;
  g.strokeRect(4, 4, 504, 672);

  // Inner poster art area
  g.fillStyle = '#12080A';
  g.fillRect(42, 42, 428, 596);
  const bg = g.createLinearGradient(42, 42, 470, 638);
  bg.addColorStop(0, accentHex);
  bg.addColorStop(0.65, '#190609');
  bg.addColorStop(1, '#090305');
  g.fillStyle = bg;
  g.fillRect(42, 42, 428, 596);

  // Subtle sunburst beams inside poster
  g.save();
  g.translate(256, 320);
  g.fillStyle = 'rgba(255,255,255,0.08)';
  for (let i = 0; i < 12; i++) {
    g.rotate(Math.PI / 6);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(-22, -320); g.lineTo(22, -320); g.closePath(); g.fill();
  }
  g.restore();

  if (heroImg) {
    drawSprite(g, heroImg, 256, 330, 390, 0, false, 1);
  }
  if (IMGS.wordmarkWhite) {
    drawSprite(g, IMGS.wordmarkWhite, 256, 94, 40, 0, false, 0.95);
  }

  // Poster title banner at bottom
  g.fillStyle = 'rgba(10, 4, 6, 0.82)';
  g.fillRect(42, 516, 428, 122);
  g.font = '900 44px "ArchivoVar", "Arial Black", sans-serif';
  g.textAlign = 'center';
  g.fillStyle = '#FFFFFF';
  g.fillText(title, 256, 568);
  g.font = '700 22px "ArchivoVar", sans-serif';
  g.fillStyle = C.bulbGold;
  g.fillText(subtitle, 256, 610);

  // Glowing Hollywood bulbs around all 4 border edges (exact 23.5-24.5s look!)
  const drawBulb = (bx, by) => {
    const rg = g.createRadialGradient(bx, by, 2, bx, by, 16);
    rg.addColorStop(0, '#FFFFFF');
    rg.addColorStop(0.45, '#FFE08A');
    rg.addColorStop(1, 'rgba(255,190,80,0)');
    g.fillStyle = rg;
    g.beginPath(); g.arc(bx, by, 16, 0, Math.PI * 2); g.fill();
  };
  for (let x = 22; x <= 490; x += 42) { drawBulb(x, 22); drawBulb(x, 658); }
  for (let y = 64; y <= 616; y += 44) { drawBulb(22, y); drawBulb(490, y); }

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeWallTypeTexture(lines) {
  const cv = document.createElement('canvas');
  cv.width = 1024; cv.height = 512;
  const g = cv.getContext('2d');
  g.clearRect(0, 0, 1024, 512);
  g.font = '900 164px "ArchivoVar", "Arial Black", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#FFFFFF';
  lines.forEach((ln, idx) => {
    const y = lines.length === 1 ? 256 : 165 + idx * 182;
    g.fillText(ln, 512, y);
  });
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCutoutPlane(img, heightWorld) {
  const cv = document.createElement('canvas');
  cv.width = 512; cv.height = 512;
  const g = cv.getContext('2d');
  const asp = img.width / img.height;
  const dh = 490;
  const dw = Math.min(490, dh * asp);
  g.drawImage(img, (512 - dw) / 2, 504 - dh, dw, dh);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide });
  return new THREE.Mesh(new THREE.PlaneGeometry(heightWorld, heightWorld), mat);
}

let hallBuilt = false;
function buildHallwayWorld() {
  if (hallBuilt) return;
  hallBuilt = true;

  const amb = new THREE.AmbientLight(0x4a1218, 1.3);
  hallScene.add(amb);

  // Corridor floor + plush red carpet runner
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(11, 60), new THREE.MeshLambertMaterial({ color: 0x0e0608 }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, -2.8, -24);
  hallScene.add(floor);

  const carpet = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 60), new THREE.MeshLambertMaterial({ color: 0x6b0b12 }));
  carpet.rotation.x = -Math.PI / 2; carpet.position.set(0, -2.78, -24);
  hallScene.add(carpet);

  // Dark crimson gallery side walls + obsidian ceiling
  const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(60, 10), new THREE.MeshLambertMaterial({ color: 0x3a070c }));
  leftWall.rotation.y = Math.PI / 2; leftWall.position.set(-4.6, 2.0, -24);
  hallScene.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(60, 10), new THREE.MeshLambertMaterial({ color: 0x3a070c }));
  rightWall.rotation.y = -Math.PI / 2; rightWall.position.set(4.6, 2.0, -24);
  hallScene.add(rightWall);

  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(11, 60), new THREE.MeshBasicMaterial({ color: 0x060406 }));
  ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 6.4, -24);
  hallScene.add(ceil);

  // Glowing Neon-Green "OPTIMUM 🏃" EXIT sign hanging overhead at entrance (exact 22.0s signature!)
  const exitCv = document.createElement('canvas');
  exitCv.width = 512; exitCv.height = 192;
  const eg = exitCv.getContext('2d');
  eg.fillStyle = '#0F9E4A';
  eg.fillRect(0, 0, 512, 192);
  eg.strokeStyle = '#D8FFE8';
  eg.lineWidth = 10;
  eg.strokeRect(8, 8, 496, 176);
  eg.font = '900 72px "ArchivoVar", "Arial Black", sans-serif';
  eg.fillStyle = '#FFFFFF';
  eg.textAlign = 'left';
  eg.textBaseline = 'middle';
  eg.fillText('OPTIMUM', 30, 98);
  // Crisp white exit arrow + running icon on right
  eg.fillStyle = '#FFFFFF';
  eg.fillRect(410, 42, 66, 108);
  eg.fillStyle = '#0F9E4A';
  eg.beginPath(); eg.arc(444, 68, 12, 0, Math.PI * 2); eg.fill();
  eg.fillRect(435, 84, 18, 36);
  eg.beginPath(); eg.moveTo(436, 118); eg.lineTo(422, 144); eg.lineTo(432, 144); eg.lineTo(445, 122); eg.closePath(); eg.fill();
  eg.beginPath(); eg.moveTo(450, 118); eg.lineTo(466, 142); eg.lineTo(456, 144); eg.lineTo(444, 124); eg.closePath(); eg.fill();

  const exitTex = new THREE.CanvasTexture(exitCv);
  exitTex.colorSpace = THREE.SRGBColorSpace;
  const exitSign = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.05, 0.2), new THREE.MeshBasicMaterial({ map: exitTex }));
  exitSign.position.set(0, 3.85, -5.2);
  hallScene.add(exitSign);
  const exitLight = new THREE.PointLight(0x18f078, 8, 12);
  exitLight.position.set(0, 3.4, -5.0);
  hallScene.add(exitLight);

  // Brass velvet-rope stanchions lining both corridor sides
  const postGeo = new THREE.CylinderGeometry(0.06, 0.07, 1.55, 8);
  const knobGeo = new THREE.SphereGeometry(0.11, 10, 10);
  const brassMat = new THREE.MeshLambertMaterial({ color: 0xd4a448 });
  const ropeMat = new THREE.MeshBasicMaterial({ color: 0xb8101c });
  for (let z = -6; z >= -42; z -= 4.2) {
    for (const sx of [-2.85, 2.85]) {
      const post = new THREE.Mesh(postGeo, brassMat);
      post.position.set(sx, -2.02, z);
      const knob = new THREE.Mesh(knobGeo, brassMat);
      knob.position.set(sx, -1.22, z);
      hallScene.add(post, knob);
      if (z > -40) {
        const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 4.2, 6), ropeMat);
        rope.rotation.x = Math.PI / 2;
        rope.position.set(sx, -1.42, z - 2.1);
        hallScene.add(rope);
      }
    }
  }

  // 3 Illuminated Hollywood Marquee Movie Posters + 2.5D Squad Cutouts standing beside them!
  const poster1Tex = makeMarqueePosterTexture('SPEED OF LIGHT', 'STARRING SUNDAY', '#C25A12', IMGS.sundaySkate);
  const poster1 = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 4.5), new THREE.MeshBasicMaterial({ map: poster1Tex }));
  poster1.rotation.y = -Math.PI / 2;
  poster1.position.set(4.52, 0.65, -15.5);
  hallScene.add(poster1);
  const l1 = new THREE.PointLight(0xffcf6e, 14, 14); l1.position.set(2.5, 1.2, -15.5); hallScene.add(l1);

  if (IMGS.sundayDj) {
    const c1 = makeCutoutPlane(IMGS.sundayDj, 3.6);
    c1.position.set(2.95, -0.98, -13.4);
    c1.rotation.y = -0.55;
    hallScene.add(c1);
  }

  const poster2Tex = makeMarqueePosterTexture('OPTIMUM RLNC', 'ZERO LATENCY', '#8A0E1B', IMGS.optKatanaV2);
  const poster2 = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 4.7), new THREE.MeshBasicMaterial({ map: poster2Tex }));
  poster2.rotation.y = Math.PI / 2;
  poster2.position.set(-4.52, 0.65, -22.0);
  hallScene.add(poster2);
  const l2 = new THREE.PointLight(0xffcf6e, 16, 15); l2.position.set(-2.2, 1.2, -22.0); hallScene.add(l2);

  if (IMGS.jultPhantom) {
    const c2 = makeCutoutPlane(IMGS.jultPhantom, 3.7);
    c2.position.set(-2.75, -0.95, -19.8);
    c2.rotation.y = 0.55;
    hallScene.add(c2);
  }

  const poster3Tex = makeMarqueePosterTexture('MEMORY LAYER', 'OPTIMUM SQUAD', '#28166B', IMGS.basterBomber);
  const poster3 = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 4.7), new THREE.MeshBasicMaterial({ map: poster3Tex }));
  poster3.rotation.y = -Math.PI / 2;
  poster3.position.set(4.52, 0.65, -31.5);
  hallScene.add(poster3);
  const l3 = new THREE.PointLight(0xffcf6e, 16, 15); l3.position.set(2.2, 1.2, -31.5); hallScene.add(l3);

  if (IMGS.basterBomber) {
    const c3 = makeCutoutPlane(IMGS.basterBomber, 3.5);
    c3.position.set(2.8, -1.0, -29.2);
    c3.rotation.y = -0.52;
    hallScene.add(c3);
  }
  if (IMGS.optNoirWatch) {
    const c4 = makeCutoutPlane(IMGS.optNoirWatch, 3.5);
    c4.position.set(-2.7, -1.0, -29.8);
    c4.rotation.y = 0.45;
    hallScene.add(c4);
  }

  // Giant bold white 3D wall typography ("COMING UP" / "IT'S OPTIMUM") mounted prominently along gallery walls!
  const wType1 = new THREE.Mesh(
    new THREE.PlaneGeometry(7.6, 3.8),
    new THREE.MeshBasicMaterial({ map: makeWallTypeTexture(['COMING', 'UP']), transparent: true })
  );
  wType1.rotation.y = -Math.PI / 2;
  wType1.position.set(4.48, 0.9, -23.5);
  hallScene.add(wType1);

  const wType2 = new THREE.Mesh(
    new THREE.PlaneGeometry(7.6, 3.8),
    new THREE.MeshBasicMaterial({ map: makeWallTypeTexture(["IT'S", 'OPTIMUM']), transparent: true })
  );
  wType2.rotation.y = Math.PI / 2;
  wType2.position.set(-4.48, 0.9, -31.8);
  hallScene.add(wType2);
}

// ---------------------------------------------------------------------------
// HELPER VECTOR SHAPES (Persona 5 Stars, Ransom-Note Letters, Concentric Vortex)
// ---------------------------------------------------------------------------
function drawP5Star(g, cx, cy, r, rot = 0, layers = 3) {
  g.save();
  g.translate(cx, cy);
  g.rotate(rot);
  const starPath = (rad) => {
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const rr = i % 2 === 0 ? rad : rad * 0.42;
      if (i === 0) g.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    g.closePath();
  };
  for (let l = 0; l < layers; l++) {
    starPath(r * (1 - l * 0.28));
    g.fillStyle = l % 2 === 0 ? '#0E0E12' : '#FFFFFF';
    g.fill();
  }
  g.restore();
}

function drawRansomWord(g, word, cx, cy, size = 76, reveal = 1) {
  const letters = word.split('');
  const step = size * 0.92;
  const startX = cx - ((letters.length - 1) * step) / 2;
  g.save();
  letters.forEach((ch, idx) => {
    const lp = clamp((reveal * letters.length) - idx, 0, 1);
    if (lp <= 0.01) return;
    const sc = easeOutBack(lp, 1.8);
    const x = startX + idx * step;
    const tilt = ((idx % 2 === 0 ? -1 : 1) * (0.09 + (idx % 3) * 0.05));
    const yOff = (idx % 2 === 0 ? -7 : 7);
    const darkBg = idx % 2 === 0;

    g.save();
    g.translate(x, cy + yOff);
    g.rotate(tilt);
    g.scale(sc, sc);
    // Cutout paper backing rectangle
    const rw = size * 0.86;
    const rh = size * 1.08;
    g.fillStyle = darkBg ? '#0C0C10' : '#FFFFFF';
    g.fillRect(-rw / 2, -rh / 2, rw, rh);
    g.lineWidth = 4;
    g.strokeStyle = darkBg ? '#E8A5B0' : '#0C0C10';
    g.strokeRect(-rw / 2, -rh / 2, rw, rh);

    g.font = `900 ${size * 0.82}px "ArchivoVar", "Arial Black", sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = darkBg ? '#FFFFFF' : '#0C0C10';
    g.fillText(ch, 0, 3);
    g.restore();
  });
  g.restore();
}

function drawConcentricVortex(g, cx, cy, t, ringColor = C.signalRed, bgColor = '#070203', ringStep = 66) {
  g.fillStyle = bgColor;
  g.fillRect(0, 0, W, H);
  g.save();
  g.translate(cx, cy);
  g.rotate(t * 0.55);
  const offset = (t * 140) % (ringStep * 2);
  for (let r = 980; r >= 20; r -= ringStep) {
    const rr = r + offset;
    g.beginPath();
    for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.14) {
      const wobble = Math.sin(a * 7 + t * 5 + r * 0.03) * 14;
      const px = Math.cos(a) * (rr + wobble);
      const py = Math.sin(a) * (rr + wobble);
      if (a === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.closePath();
    g.strokeStyle = ringColor;
    g.lineWidth = ringStep * 0.42;
    g.stroke();
  }
  g.restore();
}

// ---------------------------------------------------------------------------
// ACT 1 (0.00 - 3.43s): 3D CINEMA THEATER -> RANSOM TITLE -> CALLING CARD -> P5 DIALOGUE
// ---------------------------------------------------------------------------
function renderAct1(g, t) {
  if (t < 1.48) {
    // 0.00 - 1.48s: Real Three.js 3D crimson-velvet theater auditorium pushing in (+15%/s -> +22%/s)
    const p = norm(t, 0, 1.48);
    cam3D.fov = 48;
    cam3D.updateProjectionMatrix();
    cam3D.position.set(0, lerp(0.95, 1.35, p), lerp(7.8, 1.6, easeInOutCubic(p)));
    cam3D.lookAt(0, 1.25, -15.5);
    renderer.clear();
    renderer.render(theaterScene, cam3D);
    g.drawImage(glCanvas, 0, 0);

    // Optimum Mascot back-view seated cleanly in foreground row facing screen (cropped lower so head/shoulders frame cleanly!)
    const seatScale = lerp(1.02, 1.48, easeInOutCubic(p));
    const seatY = lerp(975, 1170, easeInOutCubic(p));
    drawSprite(g, IMGS.optBack, W * 0.50, seatY, 470 * seatScale, 0, false, 0.96);

    // Ransom-note Persona 5 title "OPTIMUM" + red ∞ Phantom badge slamming on cinema screen (0.45-1.48s)
    if (t >= 0.42) {
      const rp = norm(t, 0.42, 1.05);
      const screenScale = lerp(0.84, 1.12, p);
      g.save();
      g.translate(W / 2, H * 0.43);
      g.scale(screenScale, screenScale);
      drawRansomWord(g, 'OPTIMUM', 0, 0, 72, rp);
      // Red Phantom ∞ emblem at upper right of title (matching red top-hat emblem at 0.5-1.0s!)
      if (IMGS.peanutWhite) {
        const ep = easeOutBack(norm(t, 0.62, 0.92), 1.8);
        g.save();
        g.translate(275, -110);
        g.rotate(0.18);
        g.scale(ep, ep);
        g.fillStyle = C.signalRed;
        g.beginPath(); g.roundRect(-64, -44, 128, 88, 22); g.fill();
        g.lineWidth = 5; g.strokeStyle = '#FFFFFF'; g.stroke();
        g.drawImage(IMGS.peanutWhite, -48, -28, 96, 56);
        g.restore();
      }
      g.restore();
    }
    drawRisingEmbers(g, t, 85, 'rgba(255, 180, 140, 0.35)');
    applyChromaticAberration(g, 2.5 + p * 3.5);
    return;
  }

  if (t < 1.92) {
    // 1.48 - 1.92s: Brief white paper flash (1.48-1.58s) -> Obsidian Black with Glowing Crimson ∞ Heart ("TAKE THE SPEED", exact 1.65s!)
    const isBlack = t >= 1.58;
    g.fillStyle = isBlack ? '#040203' : C.paper;
    g.fillRect(0, 0, W, H);
    const sc = easeOutBack(norm(t, 1.48, 1.72), 1.6);
    g.save();
    g.translate(W / 2, H * 0.46);
    g.scale(sc, sc);
    if (isBlack) {
      const rg = g.createRadialGradient(0, -30, 30, 0, -30, 260);
      rg.addColorStop(0, 'rgba(230, 0, 18, 0.55)');
      rg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      g.fillStyle = rg;
      g.fillRect(-280, -290, 560, 560);
    }
    g.fillStyle = C.signalRed;
    g.beginPath(); g.arc(0, -30, 152, 0, Math.PI * 2); g.fill();
    g.lineWidth = 9; g.strokeStyle = isBlack ? '#FFFFFF' : C.ink; g.stroke();
    if (IMGS.peanutWhite) g.drawImage(IMGS.peanutWhite, -110, -96, 220, 132);
    g.font = '900 74px "ArchivoVar", "Arial Black", sans-serif';
    g.textAlign = 'center';
    g.fillStyle = '#F7D61E';
    g.lineWidth = 9;
    g.strokeStyle = C.ink;
    g.strokeText('TAKE THE SPEED', 0, 198);
    g.fillText('TAKE THE SPEED', 0, 198);
    g.restore();
    return;
  }

  if (t < 2.38) {
    // 1.92 - 2.38s: Crimson ink splash burst + monochrome hero profile (exact 2.0s!)
    const p = norm(t, 1.92, 2.38);
    drawConcentricVortex(g, W / 2, H / 2, t * 2.2, '#A00A16', '#050102', 54);
    drawSprite(g, STYLED.optMangaBw, W / 2, H * 0.50, 520 * lerp(0.82, 1.08, easeOutQuart(p)), -0.05, false, 1);
    return;
  }

  // 2.38 - 3.43s: Persona 5 JRPG Character Intro Dialogue Box over Spinning Crimson Vortex (exact 2.5-3.0s!)
  const lt = t - 2.38;
  const kp = kickPulse(t, 0.14);
  drawConcentricVortex(g, W * 0.48, H * 0.44, t, '#960B15', '#060102', 62);

  // Subtle sunburst red/yellow halftone glow on left behind sidekick
  const pop1 = easeOutBack(norm(lt, 0.0, 0.30), 1.5);
  const pop2 = easeOutBack(norm(lt, 0.12, 0.42), 1.5);

  // Right hero: Optimum Mascot DJ Hype + Left sidekick: Sunday Pop-Art DJ Varsity!
  drawSprite(g, STYLED.optDjSticker, lerp(W + 180, 745, pop1), 460 + Math.sin(t * 10) * 6, 620 * (1 + kp * 0.03), 0.03, false, 1);
  drawSprite(g, STYLED.sundayDjSticker, lerp(-180, 265, pop2), 625 - Math.sin(t * 10) * 6, 440 * (1 + kp * 0.03), -0.06, false, 1);

  // Skewed Persona 5 JRPG Dialogue Box at bottom (exact 2.5-3.0s!)
  const boxPop = easeOutBack(norm(lt, 0.08, 0.34), 1.4);
  g.save();
  g.translate(W / 2, lerp(H + 140, 882, boxPop));
  g.rotate(-0.025);
  // White jagged outer plate
  g.beginPath();
  g.moveTo(-455, -72); g.lineTo(445, -88); g.lineTo(472, 64); g.lineTo(-420, 82); g.closePath();
  g.fillStyle = '#FFFFFF'; g.fill();
  // Inner jet-black dialogue fill
  g.beginPath();
  g.moveTo(-442, -62); g.lineTo(432, -76); g.lineTo(456, 52); g.lineTo(-408, 68); g.closePath();
  g.fillStyle = '#0C0C10'; g.fill();

  // Crimson Nameplate Tab
  g.save();
  g.translate(-225, -82);
  g.rotate(-0.04);
  g.fillStyle = C.signalRed;
  g.fillRect(-130, -28, 260, 50);
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 4; g.strokeRect(-130, -28, 260, 50);
  g.font = '900 28px "ArchivoVar", sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = '#FFFFFF';
  g.fillText('OPTIMUM', 0, -2);
  g.restore();

  // Typewriter JRPG dialogue line
  const fullTxt = 'OPTIMUM · THE MEMORY LAYER.';
  const chars = Math.floor(clamp(norm(lt, 0.14, 0.85)) * fullTxt.length);
  g.font = '800 38px "ArchivoVar", sans-serif';
  g.textAlign = 'left'; g.textBaseline = 'middle';
  g.fillStyle = '#FFFFFF';
  g.fillText(fullTxt.slice(0, chars), -370, 6);

  // Red triangular continue prompt on right
  g.fillStyle = C.signalRed;
  g.beginPath(); g.moveTo(392, -16); g.lineTo(426, 2); g.lineTo(392, 20); g.closePath(); g.fill();
  g.restore();
}

// ---------------------------------------------------------------------------
// ACT 2 (3.43 - 6.40s): NOIR PULL FLASH -> B&W MANGA STARS -> EMERALD PAINT SLASH
// ---------------------------------------------------------------------------
function renderAct2(g, t) {
  if (t < 4.77) {
    // 3.43 - 4.77s: Dark noir tension silhouette -> crisp white flash build (exact 3.5-4.5s!)
    const p = norm(t, 3.43, 4.77);
    if (t >= 4.46) {
      // Pure white pre-drop flash frame (4.46-4.77s)
      const f = norm(t, 4.46, 4.77);
      g.fillStyle = '#ECECE8';
      g.fillRect(0, 0, W, H);
      // Expanding subtle crimson infinity ring before slam
      g.strokeStyle = `rgba(230, 0, 18, ${0.35 * f})`;
      g.lineWidth = 14;
      g.beginPath(); g.arc(W / 2, H / 2, 120 + f * 480, 0, Math.PI * 2); g.stroke();
      return;
    }
    g.fillStyle = '#050406';
    g.fillRect(0, 0, W, H);
    // Dramatic red dotted energy diagonal + monochrome silhouette zooming slightly
    g.save();
    g.strokeStyle = C.signalRed;
    g.lineWidth = 10;
    g.setLineDash([18, 16]);
    g.beginPath(); g.moveTo(120, 120); g.lineTo(380 + p * 260, 740); g.stroke();
    g.restore();
    drawSprite(g, STYLED.jultBw, W * 0.52, H * 0.54, 580 + p * 140, -0.06, false, 0.35 + p * 0.45);
    return;
  }

  if (t < 5.30) {
    // 4.77 - 5.30s: High-Contrast B&W Manga Cutout + P5 Stars + Angled "OPTIMUM" over Crimson (exact 5.0s!)
    const p = norm(t, 4.77, 5.30);
    g.fillStyle = C.signalRed;
    g.fillRect(0, 0, W, H);

    // Bold black-and-white diagonal comic slash bands behind hero
    g.save();
    g.fillStyle = '#FFFFFF';
    g.beginPath(); g.moveTo(0, 180); g.lineTo(W, 60); g.lineTo(W, 880); g.lineTo(0, 980); g.closePath(); g.fill();
    g.fillStyle = C.signalRed;
    g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); g.lineTo(W, 240); g.lineTo(0, 420); g.closePath(); g.fill();
    g.restore();

    // Clustered Persona 5 stars!
    drawP5Star(g, 195, 420, 118, p * 0.4, 3);
    drawP5Star(g, 875, 290, 148, -p * 0.5, 3);
    drawP5Star(g, 830, 560, 88, p * 0.7, 3);

    // FIXED Razor-Sharp Optimum Mascot Monochrome Manga + Crimson Katana Slash!
    const sc = easeOutBack(norm(p, 0, 0.45), 1.5);
    drawSprite(g, IMGS.optKatanaV2, W * 0.50, H * 0.49, 860 * lerp(0.84, 1.04, sc), -0.03, false, 1);

    // Bold tilted Persona 5 headline "OPTIMUM" across lower right (exact "DARE" position at 5.0s!)
    g.save();
    g.translate(W * 0.60, H * 0.84);
    g.rotate(-0.11);
    g.font = '900 132px "ArchivoVar", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = 22; g.strokeStyle = C.ink; g.strokeText('OPTIMUM', 0, 0);
    g.fillStyle = '#FFFFFF'; g.fillText('OPTIMUM', 0, 0);
    g.restore();
    return;
  }

  // 5.30 - 6.40s: Explosive Toxic-Emerald Paint/Energy Rip (#00E070) -> Flash Cyber Lightning Punch (exact 5.5-6.0s!)
  const p = norm(t, 5.30, 6.40);
  g.fillStyle = '#070E0A';
  g.fillRect(0, 0, W, H);

  if (t < 5.75) {
    // Emerald paint energy rip tearing outward!
    const rp = norm(t, 5.30, 5.75);
    g.save();
    g.translate(W / 2, H / 2);
    g.rotate(-0.25 + rp * 0.35);
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const len = (180 + hash1(i * 9.2) * 440) * easeOutQuart(rp);
      g.fillStyle = i % 2 === 0 ? C.emerald : '#58FFAA';
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(Math.cos(a - 0.14) * len, Math.sin(a - 0.14) * len);
      g.lineTo(Math.cos(a + 0.14) * len, Math.sin(a + 0.14) * len);
      g.closePath();
      g.fill();
    }
    g.restore();
    drawSprite(g, IMGS.flashCyber, W * 0.50, H * 0.54, 520 + rp * 320, 0.08 * (1 - rp), false, 0.4 + rp * 0.6);
  } else {
    // Full explosive action punch with emerald splatter + crimson kinetic backdrop!
    const ap = norm(t, 5.75, 6.40);
    g.fillStyle = C.signalRed;
    g.fillRect(0, 0, W, H);
    // Diagonal white comic page split
    g.fillStyle = '#F2EFEA';
    g.beginPath(); g.moveTo(0, 80); g.lineTo(W, 240); g.lineTo(W, 860); g.lineTo(0, 740); g.closePath(); g.fill();
    // Toxic emerald splatter bursts framing Flash Cyber-Streetwear!
    g.save();
    g.fillStyle = C.emerald;
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2 + ap * 0.5;
      const dist = 210 + hash1(i * 15.1) * 320;
      const r = 24 + hash1(i * 21.7) * 58;
      g.beginPath(); g.arc(W / 2 + Math.cos(a) * dist, H / 2 + Math.sin(a) * dist, r, 0, Math.PI * 2); g.fill();
    }
    g.restore();
    // NEW Flash Cyber-Streetwear Lightning Dash punching huge!
    drawSprite(g, STYLED.flashCyberSticker, W * 0.52, H * 0.50, 820 * lerp(0.85, 1.12, easeOutQuart(ap)), -0.06 + ap * 0.08, false, 1);
  }
}

// ---------------------------------------------------------------------------
// ACT 3 (6.40 - 10.30s): 3D SUBWAY -> 3D BRUTALIST CITY -> FULL MOON -> YELLOW SPIRAL
// ---------------------------------------------------------------------------
function renderAct3(g, t) {
  if (t < 7.32) {
    // 6.40 - 7.32s: Real Three.js 3D Red-Lit Subway Car Corridor Dolly (exact 6.5-7.0s!)
    const p = norm(t, 6.40, 7.32);
    cam3D.fov = 56;
    cam3D.updateProjectionMatrix();
    cam3D.position.set(Math.sin(p * 3.1) * 0.4, 0.15, lerp(2.0, -7.5, p));
    cam3D.lookAt(0, 0.1, -24);
    if (subwayEyeMesh) subwayEyeMesh.rotation.z = Math.sin(t * 4) * 0.08;
    renderer.clear();
    renderer.render(subwayScene, cam3D);
    g.drawImage(glCanvas, 0, 0);

    // NEW Jultoshi Phantom Thief dashing across the red-lit 3D subway aisle with crimson speed trails!
    const runX = lerp(180, 900, easeInOutCubic(p));
    for (let k = 3; k >= 1; k--) {
      drawSprite(g, IMGS.jultPhantom, runX - k * 38, 645, 580, 0.06, false, 0.16);
    }
    drawSprite(g, IMGS.jultPhantom, runX, 645, 580, 0.06, false, 0.98);
    applyChromaticAberration(g, 3.0);
    return;
  }

  if (t < 8.32) {
    // 7.32 - 8.32s: Real Three.js 3D Brutalist Crimson Cityscape + Target Rings + "OPTIMUM" (exact 7.5-8.0s!)
    const p = norm(t, 7.32, 8.32);
    cam3D.fov = 54;
    cam3D.updateProjectionMatrix();
    cam3D.position.set(Math.sin(p * 2.5) * 1.4, lerp(-0.5, 1.8, p), lerp(3.5, -1.5, p));
    cam3D.lookAt(0, 0.2, -12);
    cityGroup.rotation.z = Math.sin(p * 3.2) * 0.05;
    renderer.clear();
    renderer.render(cityScene, cam3D);
    g.drawImage(glCanvas, 0, 0);

    // FIXED Clean Katana Optimum leaping across skyscraper foreground!
    drawSprite(g, IMGS.optKatanaV1, lerp(840, 620, p), lerp(680, 535, p), 610, -0.06, false, 1);

    // Crisp white square poster border + bold white center typography "OPTIMUM" (exact 7.5s!)
    g.save();
    g.strokeStyle = '#FFFFFF';
    g.lineWidth = 18;
    g.strokeRect(42, 42, W - 84, H - 84);
    g.font = '900 128px "ArchivoVar", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#FFFFFF';
    g.shadowColor = 'rgba(0,0,0,0.85)'; g.shadowBlur = 18;
    g.fillText('OPTIMUM', W / 2, H * 0.48);
    g.restore();

    // Crimson whip-blur out at end (8.05-8.32s)
    if (t > 8.05) {
      const wp = norm(t, 8.05, 8.32);
      g.fillStyle = `rgba(200, 12, 20, ${wp * 0.72})`;
      g.fillRect(0, 0, W, H);
    }
    return;
  }

  if (t < 9.30) {
    // 8.32 - 9.30s: Pure White Silhouette Hero against Giant Full Moon + Orange/Red Target Sky (exact 8.5-9.0s!)
    const p = norm(t, 8.32, 9.30);
    g.fillStyle = '#0D0405';
    g.fillRect(0, 0, W, H);

    // Orange-red concentric target ring glow at top (8.32-8.78s), transitioning into giant Full Moon (8.78-9.30s)!
    if (t < 8.78) {
      drawConcentricVortex(g, W * 0.56, H * 0.24, t, C.orange, '#2E0507', 48);
      drawSprite(g, IMGS.sorosSpin, W * 0.50, H * 0.58, 720 * lerp(0.9, 1.08, p * 2), -0.04, false, 1);
    } else {
      const mp = norm(t, 8.78, 9.30);
      // Giant luminous full moon
      const rg = g.createRadialGradient(W / 2, H * 0.42, 180, W / 2, H * 0.42, 440);
      rg.addColorStop(0, '#FFFDF5');
      rg.addColorStop(0.58, '#E8DFD2');
      rg.addColorStop(0.62, 'rgba(255,245,220,0.28)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = rg;
      g.fillRect(0, 0, W, H);

      // Diagonal crimson "RLNC · SPEED" stamp behind silhouette
      g.save();
      g.translate(W * 0.66, H * 0.62);
      g.rotate(-0.68);
      g.font = '900 92px "ArchivoVar", "Arial Black", sans-serif';
      g.fillStyle = '#B81420';
      g.fillText('RLNC', 0, 0);
      g.restore();

      // Crisp inked Optimum Katana hero standing out dramatically against the glowing full moon (exact 8.95s readability!)
      drawSprite(g, IMGS.optKatanaV2, W * 0.50, H * 0.56, 780 * lerp(0.92, 1.12, mp), -0.04, false, 1);
    }
    return;
  }

  // 9.30 - 10.30s: Vivid Neon-Yellow Concentric Hypnotic Spiral + Hot-Magenta Rim-Lit NEW Baster Bomber! (exact 9.5s!)
  const p = norm(t, 9.30, 10.30);
  drawConcentricVortex(g, W / 2, H / 2, t * 1.4, '#E8A800', C.yellow, 68);
  g.save();
  g.strokeStyle = C.magenta;
  g.lineWidth = 22;
  g.beginPath();
  g.moveTo(220, 0); g.bezierCurveTo(180, 360, 290, 720, 230, H);
  g.moveTo(860, 0); g.bezierCurveTo(910, 360, 780, 720, 850, H);
  g.stroke();
  g.restore();

  drawSprite(g, STYLED.basterMagenta, W * 0.50, H * 0.55, 760 * lerp(0.92, 1.12, p), Math.sin(t * 7) * 0.03, false, 1);
}

// ---------------------------------------------------------------------------
// ACT 4 (10.30 - 13.83s): P5 CRITICAL SHATTER -> CANDY-STRIPE -> RED PORTRAIT -> FINGER VIEWFINDER
// ---------------------------------------------------------------------------
function renderAct4(g, t) {
  if (t < 11.30) {
    // 10.30 - 11.30s: Persona 5 "CRITICAL!" Crimson Shatter Impact (exact 10.5s!)
    const p = norm(t, 10.30, 11.30);
    g.fillStyle = '#0A0205';
    g.fillRect(0, 0, W, H);
    // Red glass-shard fracture grid
    g.save();
    g.strokeStyle = C.signalRed;
    g.lineWidth = 7;
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      g.beginPath(); g.moveTo(W / 2, H / 2); g.lineTo(W / 2 + Math.cos(a) * 800, H / 2 + Math.sin(a) * 800); g.stroke();
    }
    g.restore();

    // Soros Pop-Art & Flash Punk colliding on impact!
    const sp = easeOutBack(norm(p, 0, 0.35), 1.6);
    drawSprite(g, IMGS.sorosPopart, lerp(160, 310, sp), 520, 620, -0.08, false, 1);
    drawSprite(g, IMGS.flashPunk, lerp(920, 770, sp), 540, 620, 0.08, false, 1);

    // Hot crimson/magenta splatter explosion in center
    g.save();
    g.fillStyle = 'rgba(235, 22, 92, 0.85)';
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + p * 0.8;
      const d = (80 + hash1(i * 4.7) * 240) * easeOutQuart(norm(p, 0, 0.5));
      g.beginPath(); g.arc(W / 2 + Math.cos(a) * d, H / 2 + Math.sin(a) * d, 28 + hash1(i * 8.1) * 44, 0, Math.PI * 2); g.fill();
    }
    g.restore();

    // Bold Persona 5 "CRITICAL" badge bottom-left (exact 10.5s!)
    g.save();
    g.translate(310, 820);
    g.rotate(-0.14);
    g.font = '900 108px "ArchivoVar", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = 18; g.strokeStyle = C.signalRed; g.strokeText('CRITICAL', 0, 0);
    g.fillStyle = '#FFFFFF'; g.fillText('CRITICAL', 0, 0);
    g.restore();
    return;
  }

  if (t < 12.34) {
    // 11.30 - 12.34s: Diagonal Red/White Candy-Stripe Star Wipe -> Blood-Red Portrait (exact 11.5-12.0s!)
    if (t < 11.82) {
      const p = norm(t, 11.30, 11.82);
      g.fillStyle = '#F8F6F2';
      g.fillRect(0, 0, W, H);
      // Crisp diagonal crimson stripes
      g.save();
      g.strokeStyle = C.signalRed;
      g.lineWidth = 16;
      const shift = p * 260;
      for (let x = -H; x < W + H; x += 68) {
        g.beginPath(); g.moveTo(x + shift, 0); g.lineTo(x - 320 + shift, H); g.stroke();
      }
      g.restore();
      drawP5Star(g, 835, 165, 128, p * 0.8, 3);
      drawP5Star(g, 710, 130, 74, -p * 1.1, 3);
      drawSprite(g, IMGS.sundaySkate, W * 0.50, H * 0.54, 720 * lerp(0.88, 1.08, p), -0.05, false, 0.88);
    } else {
      const p = norm(t, 11.82, 12.34);
      g.fillStyle = '#7E050A';
      g.fillRect(0, 0, W, H);
      drawSprite(g, STYLED.sorosSkateCrimson, W * 0.50, H * 0.52, 820 * lerp(0.95, 1.14, p), 0.02, false, 1);
      g.save();
      g.font = '900 124px "ArchivoVar", "Arial Black", sans-serif';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#FFFFFF';
      g.fillText('OPTIMUM', W * 0.50, H * 0.56);
      g.restore();
    }
    return;
  }

  // 12.34 - 13.83s: Cinematic Crimson/Emerald/Cobalt Speed Burst -> Cinema Viewfinder (exact 12.5-13.5s!)
  const p = norm(t, 12.34, 13.83);
  drawConcentricVortex(g, W / 2, H * 0.54, t * 1.8, '#B80C18', '#140408', 58);
  // Dramatic diagonal speed-energy streaks (crimson, cobalt, toxic emerald)
  g.save();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + p * 0.6;
    g.strokeStyle = i % 3 === 0 ? C.emerald : (i % 3 === 1 ? '#2A6BFF' : C.signalRed);
    g.lineWidth = 10 + (i % 4) * 5;
    g.globalAlpha = 0.68;
    g.beginPath();
    g.moveTo(W / 2 + Math.cos(a) * 140, H * 0.54 + Math.sin(a) * 140);
    g.lineTo(W / 2 + Math.cos(a) * 760, H * 0.54 + Math.sin(a) * 760);
    g.stroke();
  }
  g.restore();

  // Central hero (Optimum Leap Kick!) + blazing ∞ energy core
  drawSprite(g, IMGS.optLeap, W * 0.50, H * 0.50, 740 * lerp(0.9, 1.12, p), -0.04, false, 1);

  // Additive white/crimson energy core glow
  const rg = g.createRadialGradient(W / 2, H * 0.56, 15, W / 2, H * 0.56, 320);
  rg.addColorStop(0, 'rgba(255,255,255,0.95)');
  rg.addColorStop(0.4, 'rgba(255,70,90,0.55)');
  rg.addColorStop(1, 'rgba(255,0,30,0)');
  g.fillStyle = rg;
  g.fillRect(0, 0, W, H);
  if (IMGS.peanutWhite) {
    drawSprite(g, IMGS.peanutWhite, W / 2, H * 0.56, 140 + p * 45, 0, false, 0.95);
  }

  // Stylized Cinema Viewfinder L-Brackets (echoing two-hand director frame at 13.0s!)
  if (t >= 12.90) {
    const vp = easeOutBack(norm(t, 12.90, 13.25), 1.4);
    const pad = lerp(240, 128, vp);
    g.save();
    g.strokeStyle = '#FFFFFF';
    g.lineWidth = 18;
    g.lineJoin = 'round';
    const b = 170;
    g.beginPath();
    // Top-left & bottom-right bold cinema framing brackets
    g.moveTo(pad, pad + b); g.lineTo(pad, pad); g.lineTo(pad + b, pad);
    g.moveTo(W - pad - b, H - pad); g.lineTo(W - pad, H - pad); g.lineTo(W - pad, H - pad - b);
    g.moveTo(W - pad - 90, pad); g.lineTo(W - pad, pad); g.lineTo(W - pad, pad + 90);
    g.moveTo(pad, H - pad - 90); g.lineTo(pad, H - pad); g.lineTo(pad + 90, H - pad);
    g.stroke();
    g.restore();
  }
}

// ---------------------------------------------------------------------------
// ACT 5 (13.83 - 21.73s): 7.9s MONOCHROME INK MANGA + SELECTIVE SIGNAL-CRIMSON CENTERPIECE!
// ---------------------------------------------------------------------------
function renderAct5(g, t) {
  const kp = kickPulse(t, 0.13);

  // 13.83 - 14.85s: Stark Monochrome Hero inside Glowing Signal-Crimson Halo Ring (exact 14.0-14.5s!)
  if (t < 14.85) {
    const p = norm(t, 13.83, 14.85);
    g.fillStyle = '#070406';
    g.fillRect(0, 0, W, H);
    // Glowing crimson ring halo
    g.save();
    g.strokeStyle = C.signalRed;
    g.lineWidth = 18;
    g.shadowColor = C.signalRed; g.shadowBlur = 35;
    g.beginPath(); g.arc(W / 2, H * 0.46, 320 + kp * 26, 0, Math.PI * 2); g.stroke();
    g.restore();
    drawSprite(g, STYLED.basterBw, W / 2, H * 0.54, 720 * lerp(0.92, 1.12, p), 0, false, 1);
    return;
  }

  // 14.85 - 16.05s: Vertical Split-Screen Manga Close-Up Panels (exact 15.0-15.5s!)
  if (t < 16.05) {
    const p = norm(t, 14.85, 16.05);
    g.fillStyle = '#120305';
    g.fillRect(0, 0, W, H);
    // Left panel: FIXED Clean Katana Optimum close-up visor
    g.save();
    g.beginPath(); g.rect(0, 0, W * 0.49, H); g.clip();
    g.fillStyle = '#EFECE7'; g.fillRect(0, 0, W * 0.49, H);
    drawSprite(g, IMGS.optKatanaV2, W * 0.28, H * 0.58 + p * 40, 1280, -0.04, false, 1);
    g.restore();
    // Right panel: Flash Shoulder B&W close-up eyes
    g.save();
    g.beginPath(); g.rect(W * 0.51, 0, W * 0.49, H); g.clip();
    g.fillStyle = '#DF9096'; g.fillRect(W * 0.51, 0, W * 0.49, H);
    drawSprite(g, STYLED.flashShoulderBw, W * 0.76, H * 0.62 - p * 40, 1240, 0.04, true, 1);
    g.restore();
    // Sharp ink divider + crimson accent streak
    g.fillStyle = '#09090C';
    g.fillRect(W * 0.485, 0, W * 0.03, H);
    g.fillStyle = C.signalRed;
    g.fillRect(W * 0.496, 0, 8, H);
    return;
  }

  // 16.05 - 17.35s: Crimson Architectural City Skyline + Towering Manga Silhouettes (exact 16.5s!)
  if (t < 17.35) {
    const p = norm(t, 16.05, 17.35);
    g.fillStyle = '#070204';
    g.fillRect(0, 0, W, H);
    g.fillStyle = C.signalRed;
    for (let i = 0; i < 24; i++) {
      const bx = i * 48 - 10;
      const bh = 160 + hash1(i * 13.7) * 320;
      g.fillRect(bx, H - bh, 42, bh);
    }
    drawSprite(g, IMGS.sorosMangaBw, lerp(180, 240, p), 540, 740, -0.05, false, 1);
    drawSprite(g, STYLED.jultBw, lerp(900, 830, p), 540, 730, 0.05, false, 1);
    return;
  }

  // 17.35 - 18.85s: Layered B&W Manga Trio + Vertical Typography ("O P T I M U M" / "S Q U A D") + Crimson Splatter (exact 17.5s!)
  if (t < 18.85) {
    const p = norm(t, 17.35, 18.85);
    g.fillStyle = '#121216';
    g.fillRect(0, 0, W, H);
    // Ghosted background squad flanks
    drawSprite(g, STYLED.sundaySkateBw, 220, 560, 740, -0.06, false, 0.42);
    drawSprite(g, STYLED.flashZineBw, 860, 560, 740, 0.06, false, 0.42);
    // Center hero Soros Manga B&W
    drawSprite(g, IMGS.sorosMangaBw, W / 2, 560, 820 * lerp(0.95, 1.08, p), 0, false, 1);

    // Selective Signal-Crimson ink splatters & bold vertical typography!
    g.save();
    g.fillStyle = C.signalRed;
    for (let i = 0; i < 14; i++) {
      const sx = hash1(i * 3.9) * W;
      const sy = hash1(i * 8.4) * 260;
      g.beginPath(); g.arc(sx, sy, 10 + hash1(i * 2.1) * 24, 0, Math.PI * 2); g.fill();
    }
    g.font = '900 44px "ArchivoVar", sans-serif';
    g.textAlign = 'center';
    g.fillStyle = '#FFFFFF';
    'OPTIMUM'.split('').forEach((ch, idx) => g.fillText(ch, 78, 170 + idx * 72));
    'SQUAD'.split('').forEach((ch, idx) => g.fillText(ch, W - 78, 220 + idx * 82));
    g.restore();
    return;
  }

  // 18.85 - 20.45s: Rapid Beat-Locked B&W & Crimson Ink Slash Cuts featuring NEW Optimum Manga Crimson! (exact 19.0-20.0s!)
  if (t < 20.45) {
    const phase = Math.floor((t - 18.85) / 0.38) % 4;
    const isCrimsonBg = phase === 1 || phase === 3;
    g.fillStyle = isCrimsonBg ? C.signalRed : '#08080A';
    g.fillRect(0, 0, W, H);

    // Circular crimson/white manga moon ring behind action slash
    g.strokeStyle = isCrimsonBg ? '#08080A' : C.signalRed;
    g.lineWidth = 14;
    g.beginPath(); g.arc(W / 2, H / 2, 340 + kp * 35, 0, Math.PI * 2); g.stroke();

    // Diagonal ink speed slash lines
    g.strokeStyle = isCrimsonBg ? '#FFFFFF' : C.signalRed;
    g.lineWidth = 6;
    for (let i = 0; i < 9; i++) {
      const y0 = i * 135;
      g.beginPath(); g.moveTo(0, y0); g.lineTo(W, y0 - 260); g.stroke();
    }

    const hero = phase % 2 === 0 ? IMGS.optKatanaV1 : IMGS.sorosMangaBw;
    drawSprite(g, hero, W / 2, H * 0.52, 840 * (1 + kp * 0.08), (phase % 2 === 0 ? -0.05 : 0.06), phase === 2, 1);
    return;
  }

  // 20.45 - 21.65s: Balcony Hero Silhouette before Giant Glowing White Full Moon & Crimson City Skyline (exact 21.0s!)
  if (t < 21.65) {
    const p = norm(t, 20.45, 21.65);
    g.fillStyle = '#0D0204';
    g.fillRect(0, 0, W, H);

    // Deep crimson skyscraper background left & right
    g.fillStyle = '#B80C18';
    g.fillRect(0, 120, 290, 960);
    g.fillRect(790, 160, 290, 920);
    g.fillStyle = '#180406';
    for (let y = 160; y < 880; y += 64) {
      g.fillRect(36, y, 72, 36); g.fillRect(148, y, 72, 36);
      g.fillRect(830, y, 72, 36); g.fillRect(942, y, 72, 36);
    }

    // Giant luminous white manga full moon right behind hero's head!
    const mg = g.createRadialGradient(W / 2, 235, 120, W / 2, 235, 255);
    mg.addColorStop(0, '#FFFFFF');
    mg.addColorStop(0.76, '#EAE4DE');
    mg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = mg;
    g.beginPath(); g.arc(W / 2, 235, 255, 0, Math.PI * 2); g.fill();

    // Monochrome Optimum Watch / Hero leaning behind crisp white manga balcony railings!
    drawSprite(g, STYLED.optNoirBw, W / 2, 485 - p * 18, 620, 0, false, 1);

    // Crisp hand-inked white manga balcony railings in foreground (exact 21.0s!)
    g.fillStyle = '#F2EFEA';
    g.strokeStyle = '#0D0D10';
    g.lineWidth = 10;
    g.fillRect(-10, 620, W + 20, 44); g.strokeRect(-10, 620, W + 20, 44);
    for (let x = 56; x < W; x += 124) {
      g.fillRect(x, 664, 42, 420); g.strokeRect(x, 664, 42, 420);
    }
    applyChromaticAberration(g, 3.2);
    return;
  }

  // 21.65 - 21.95s: Aggressive RGB Horizontal VHS Glitch Tear Transition into Act 6 Hallway (exact 21.5s!)
  const gp = norm(t, 21.65, 21.95);
  g.fillStyle = '#06060A';
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 34; i++) {
    const sy = hash1(i * 19.1 + Math.floor(t * 30)) * H;
    const sh = 8 + hash1(i * 7.3) * 44;
    const sx = (hash1(i * 11.7 + Math.floor(t * 30)) - 0.5) * 380;
    const cols = ['#FF143C', '#00F0FF', '#18F078', '#FFFFFF'];
    g.fillStyle = cols[i % cols.length];
    g.globalAlpha = 0.65;
    g.fillRect(sx, sy, W * 0.72, sh);
  }
  g.globalAlpha = 1;
}

// ---------------------------------------------------------------------------
// ACT 6 (21.95 - 27.90s): REAL THREE.JS 3D DARK CINEMA GALLERY HALLWAY SHOWSTOPPER!
// ---------------------------------------------------------------------------
function renderAct6(g, t) {
  if (t >= 27.10) {
    // 27.10 - 27.90s: Warm atmospheric hallway dissolve cameo (exact 27.5s!)
    const p = norm(t, 27.10, 27.90);
    const bg = g.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 680);
    bg.addColorStop(0, '#3C1B1E');
    bg.addColorStop(1, '#060304');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);
    drawSprite(g, IMGS.optDj, W * 0.44, H * 0.54, 720 * lerp(0.95, 1.1, p), -0.04, false, 1 - p * 0.35);
    drawSprite(g, IMGS.basterWave, W * 0.70, H * 0.60, 440, 0.08, false, 1 - p * 0.35);
    return;
  }

  // Real Three.js 3D Gallery Corridor Fly-Through (21.95 - 27.10s!)
  cam3D.fov = 56;
  cam3D.updateProjectionMatrix();

  if (t < 23.23) {
    // 21.95 - 23.23s: Fast +66%/s push-in down dark red-carpet corridor under glowing green "OPTIMUM" EXIT sign
    const p = norm(t, 21.95, 23.23);
    cam3D.position.set(0, lerp(1.0, 0.35, p), lerp(2.6, -8.8, easeInOutCubic(p)));
    cam3D.lookAt(0, lerp(1.5, 0.35, p), -32);
  } else if (t < 24.77) {
    // 23.23 - 24.77s: Dramatic 3D close-up framing Marquee Poster 1 (Sunday @ z=-15.5) then Poster 2 (Optimum + Jultoshi @ z=-22.0)!
    const p = norm(t, 23.23, 24.77);
    if (t < 24.18) {
      const p1 = norm(t, 23.23, 24.18);
      cam3D.position.set(lerp(-0.4, -1.6, p1), 0.35, lerp(-8.8, -11.6, p1));
      cam3D.lookAt(4.1, 0.35, -14.8);
    } else {
      const p2 = norm(t, 24.18, 24.77);
      cam3D.position.set(lerp(-1.6, 1.5, easeInOutCubic(p2)), 0.35, lerp(-11.6, -17.2, p2));
      cam3D.lookAt(lerp(4.1, -4.1, easeInOutCubic(p2)), 0.35, lerp(-14.8, -21.2, p2));
    }
  } else {
    // 24.77 - 27.10s: High-speed lateral gallery sweep framing Giant White 3D Wall Type ("COMING UP" / "IT'S OPTIMUM") & Poster 3 (Baster)!
    const p = norm(t, 24.77, 27.10);
    if (t < 25.95) {
      const p3 = norm(t, 24.77, 25.95);
      cam3D.position.set(lerp(1.5, -1.5, easeInOutCubic(p3)), 0.45, lerp(-17.2, -21.8, p3));
      cam3D.lookAt(lerp(-3.5, 4.3, easeInOutCubic(p3)), 0.55, lerp(-21.2, -23.8, p3));
    } else {
      const p4 = norm(t, 25.95, 27.10);
      cam3D.position.set(lerp(-1.5, 1.4, easeInOutCubic(p4)), 0.45, lerp(-21.8, -27.5, p4));
      cam3D.lookAt(lerp(4.3, -4.0, easeInOutCubic(p4)), 0.50, lerp(-23.8, -31.5, p4));
    }
  }

  renderer.clear();
  renderer.render(hallScene, cam3D);
  g.drawImage(glCanvas, 0, 0);

  // Additive bloom glow enhancement on bright marquee bulbs & green EXIT sign + rising embers!
  drawRisingEmbers(g, t, 140, 'rgba(255, 210, 140, 0.36)');
  applyChromaticAberration(g, 3.8);
}

// ---------------------------------------------------------------------------
// ACT 7 (27.90 - 30.00s): VINTAGE CINEMA MARQUEE EXTERIOR + 2.39:1 LED SHUTTER CLOSE!
// ---------------------------------------------------------------------------
function renderAct7(g, t) {
  const p = norm(t, 27.90, 29.43);
  const kp = beatPulse(t, 0.16);
  const pullBack = lerp(1.16, 0.98, easeOutQuart(p));

  g.fillStyle = '#070405';
  g.fillRect(0, 0, W, H);

  g.save();
  g.translate(W / 2, H / 2);
  g.scale(pullBack, pullBack);
  g.translate(-W / 2, -H / 2);

  // Dark theater exterior glass facade & poster showcase box
  g.fillStyle = '#18181D';
  g.fillRect(0, 310, W, H - 310);
  // Glass mullions on right side
  g.fillStyle = '#2B2C32';
  for (let gx = 680; gx < W; gx += 125) {
    g.fillRect(gx, 340, 108, 680);
  }
  // Illuminated "OPTIMUM ∞" movie poster box on left-center (exact "DARE" poster box at 28.0-29.0s!)
  g.fillStyle = '#1E080E';
  g.fillRect(285, 470, 215, 310);
  g.strokeStyle = C.signalRed;
  g.lineWidth = 8;
  g.strokeRect(285, 470, 215, 310);
  if (IMGS.peanutWhite) drawSprite(g, IMGS.peanutWhite, 392, 575, 86, 0, false, 0.95);
  g.font = '900 36px "ArchivoVar", "Arial Black", sans-serif';
  g.textAlign = 'center'; g.fillStyle = '#FFFFFF';
  g.fillText('OPTIMUM', 392, 685);
  g.font = '800 22px "ArchivoVar", sans-serif';
  g.fillStyle = C.signalRed;
  g.fillText('SPEED OF LIGHT', 392, 725);

  // ALL 6 UPGRADED CHARACTERS gathered in crisp monochrome ink manga style outside the theater!
  drawSprite(g, STYLED.sundaySkateBw, 148, 760, 385, -0.05, false, 0.95);
  drawSprite(g, STYLED.flashZineBw, 305, 815, 360, 0.04, false, 0.95);
  drawSprite(g, IMGS.optKatanaV2, 610, 695, 480, 0, false, 1.0);
  drawSprite(g, IMGS.sorosMangaBw, 855, 770, 405, 0.05, false, 0.96);
  drawSprite(g, STYLED.basterBw, 462, 875, 335, -0.05, false, 0.96);
  drawSprite(g, STYLED.jultBw, 962, 845, 365, 0.06, false, 0.96);

  // Comic speech bubble bottom-right (exact "CHAINSAW MAAAAAN!" bubble at 28.0-28.5s!)
  if (t >= 28.25 && t < 29.43) {
    g.save();
    g.translate(825, 920);
    g.fillStyle = '#F2EFEA';
    g.strokeStyle = '#0D0D10';
    g.lineWidth = 7;
    g.beginPath(); g.ellipse(0, 0, 175, 82, -0.05, 0, Math.PI * 2); g.fill(); g.stroke();
    g.font = '900 38px "ArchivoVar", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#0D0D10';
    g.fillText('OPTIMUM', 0, -14);
    g.fillText('SQUAD!!', 0, 26);
    g.restore();
  }

  // Illuminated Vintage Cinema Marquee Sign at top ("NOW SHOWING / OPTIMUM × SQUAD") with chase bulbs!
  g.save();
  g.translate(W / 2, 175);
  // Crimson marquee awning box
  g.fillStyle = '#B80C18';
  g.beginPath();
  g.moveTo(-490, -108); g.lineTo(490, -108); g.lineTo(445, 118); g.lineTo(-445, 118); g.closePath();
  g.fill();
  g.lineWidth = 8; g.strokeStyle = '#180406'; g.stroke();

  // Warm backlit cream marquee letterboard
  g.fillStyle = '#FFF3DA';
  g.fillRect(-405, -62, 810, 140);
  g.strokeStyle = '#5C0B10'; g.lineWidth = 5; g.strokeRect(-405, -62, 810, 140);

  // Marquee lettering
  g.font = '900 44px "ArchivoVar", "Arial Black", sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = '#C6121E';
  g.fillText('NOW SHOWING', 0, -24);
  g.font = '900 52px "ArchivoVar", "Arial Black", sans-serif';
  g.fillStyle = '#16090B';
  g.fillText('OPTIMUM × SQUAD', 0, 36);

  // Glowing golden chase bulbs around the marquee awning!
  const drawMarqueeBulb = (bx, by, idx) => {
    const lit = (Math.floor(t * 8) + idx) % 2 === 0;
    const rg = g.createRadialGradient(bx, by, 2, bx, by, lit ? 22 : 12);
    rg.addColorStop(0, '#FFFFFF');
    rg.addColorStop(0.45, lit ? '#FFE28A' : '#FF884D');
    rg.addColorStop(1, 'rgba(255,150,60,0)');
    g.fillStyle = rg;
    g.beginPath(); g.arc(bx, by, lit ? 22 : 12, 0, Math.PI * 2); g.fill();
  };
  let bi = 0;
  for (let x = -460; x <= 460; x += 38) { drawMarqueeBulb(x, -92, bi++); drawMarqueeBulb(x * 0.92, 102, bi++); }
  g.restore();

  g.restore();

  // Glowing Red Dot-Matrix LED Text "OPTIMUM" + Clean 2.39:1 Cinematic Letterbox Shutter Close (29.20 - 30.00s!)
  if (t >= 29.15) {
    const sp = norm(t, 29.15, 29.88);
    const barH = lerp(0, H * 0.495, easeInOutCubic(sp));
    g.fillStyle = '#000000';
    g.fillRect(0, 0, W, barH);
    g.fillRect(0, H - barH, W, barH);

    // Non-overlapping glowing red dot-matrix LED headline inside the cinema slit!
    if (barH < H * 0.44) {
      g.save();
      g.font = '900 84px "ArchivoVar", "Arial Black", sans-serif';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.shadowColor = C.signalRed; g.shadowBlur = 24;
      g.fillStyle = '#FF2A42';
      g.fillText('OPTIMUM', W * 0.34, H * 0.47);
      g.restore();
    }
    if (t >= 29.86) {
      g.fillStyle = '#000000';
      g.fillRect(0, 0, W, H);
    }
  }
  applyChromaticAberration(g, 2.8 + kp * 2.2);
}

// ---------------------------------------------------------------------------
// MASTER TIMELINE ROUTER (Exact 7-Act, 30.00s @ 30fps Forensic Structure)
// ---------------------------------------------------------------------------
function renderAtTime(t) {
  t = clamp(t, 0, 30.0);
  ctx.save();
  if (t < 3.43) {
    renderAct1(ctx, t);
  } else if (t < 6.40) {
    renderAct2(ctx, t);
  } else if (t < 10.30) {
    renderAct3(ctx, t);
  } else if (t < 13.83) {
    renderAct4(ctx, t);
  } else if (t < 21.95) {
    renderAct5(ctx, t);
  } else if (t < 27.90) {
    renderAct6(ctx, t);
  } else {
    renderAct7(ctx, t);
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// BOOTSTRAP
// ---------------------------------------------------------------------------
async function init() {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }
  await Promise.all(
    Object.entries(ASSET_FILES).map(async ([k, src]) => {
      try {
        IMGS[k] = await loadImage(src);
      } catch (e) {
        console.warn('Missing asset:', k, src);
      }
    })
  );

  // Pre-bake stylized variants once (instant zero-lag rendering!)
  STYLED.optDjSticker = buildStickerBorder(IMGS.optDj, 10, 5);
  STYLED.sundayDjSticker = buildStickerBorder(IMGS.sundayDj, 10, 5);
  STYLED.flashCyberSticker = buildStickerBorder(IMGS.flashCyber, 10, 5);
  STYLED.optMangaBw = bakeVariant(IMGS.optKatanaV2, 'bw');
  STYLED.jultBw = bakeVariant(IMGS.jultPhantom, 'bw');
  STYLED.basterBw = bakeVariant(IMGS.basterBomber, 'bw');
  STYLED.basterMagenta = bakeVariant(IMGS.basterBomber, 'magentaRim');
  STYLED.sorosSkateCrimson = bakeVariant(IMGS.sorosSkate, 'crimson');
  STYLED.flashShoulderBw = bakeVariant(IMGS.flashShoulder, 'bw');
  STYLED.sundaySkateBw = bakeVariant(IMGS.sundaySkate, 'bw');
  STYLED.flashZineBw = bakeVariant(IMGS.flashZine, 'bw');
  STYLED.optNoirBw = bakeVariant(IMGS.optNoirWatch, 'bw');

  // Build all 4 Three.js 3D worlds!
  buildTheaterWorld();
  buildSubwayWorld();
  buildCityWorld();
  buildHallwayWorld();

  window.renderAtTime = renderAtTime;
  window.__READY__ = true;
  renderAtTime(24.0);
}

init();
