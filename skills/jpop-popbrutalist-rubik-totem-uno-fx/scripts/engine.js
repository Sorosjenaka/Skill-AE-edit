import * as THREE from './three.module.js';
import { AUDIO } from './music-data.js';

const W = 1080;
const H = 1080;
const stage = document.getElementById('stage');
const ctx = stage.getContext('2d', { alpha: false });

// Secondary buffer for whip-zoom radial blur & curtain compositing
const scratch = document.createElement('canvas');
scratch.width = W;
scratch.height = H;
const sctx = scratch.getContext('2d');

const scratch2 = document.createElement('canvas');
scratch2.width = W;
scratch2.height = H;
const sctx2 = scratch2.getContext('2d');

// ---------------------------------------------------------------------------
// PALETTE (Locked from moodreel measure + rea-video forensic blueprint)
// ---------------------------------------------------------------------------
const C = {
  purple: '#B062F4',
  purpleDeep: '#7520C9',
  orange: '#E88A24',
  cream: '#F4EFEA',
  creamGrid: '#D9D2C8',
  mustard: '#F2C21A',
  mustardLine: '#DFB012',
  charcoal: '#1E1F22',
  charcoalAlt: '#26272B',
  red: '#E02E24',
  crimson: '#D41919',
  blue: '#3273D6',
  blueBright: '#5476EA',
  green: '#2DAC54',
  yellow: '#F7DC2E',
  lime: '#C8FF3D',
  magenta: '#E303CE',
  ink: '#151518',
  white: '#FFFFFF',
  pole: '#D2C7B4',
  poleDark: '#A99C87',
  poleLight: '#E8DFCF',
};

// ---------------------------------------------------------------------------
// MATH & EASING HELPERS (100% deterministic pure functions of t)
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
const easeOutElasticSoft = (x) => {
  x = clamp(x);
  if (x === 0 || x === 1) return x;
  return Math.pow(2, -9 * x) * Math.sin((x * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1;
};

// Audio reactivity helpers directly from moodreel music-data.js
function sampleBand(arr, t) {
  const idx = clamp(Math.floor(t * AUDIO.fps), 0, arr.length - 1);
  return arr[idx] || 0;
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

function kickPulse(t, decay = 0.12) {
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

// ---------------------------------------------------------------------------
// ASSET LOADER + POP-BRUTALIST DIE-CUT STICKER GENERATOR
// ---------------------------------------------------------------------------
const ASSET_FILES = {
  bliss: '../assets/bliss_hill_bg.png',
  wordmarkWhite: '../assets/brand_wordmark_white.png',
  wordmarkGold: '../assets/brand_wordmark_gold.png',
  peanutWhite: '../assets/brand_peanut_white.png',
  peanutGold: '../assets/brand_peanut_gold.png',
  logo3d: '../assets/brand_logo_3d.png',
  // 4 characters x unique dynamic poses (0% banned static default poses, brand-new Sunday & Flash styles!)
  optDj: '../assets/opt_dj_hype.png',
  optKatana: '../assets/opt_katana.png',
  optLeap: '../assets/opt_leap_kick.png',
  sorosPopart: '../assets/soros_popart.png',
  sorosPeace: '../assets/soros_peace_sticker.png',
  sorosSpin: '../assets/soros_air_spin.png',
  sorosComic: '../assets/soros_comic.png',
  flashPunk: '../assets/flash_punk_mugshot.png',
  flashCyber: '../assets/flash_new_cyber.png',
  flashZine: '../assets/flash_new_zine.png',
  sundaySkate: '../assets/sunday_new_skate.png',
  sundayDj: '../assets/sunday_new_dj.png',
  sundayStride: '../assets/sunday_stride.png',
};

const IMGS = {};
const STICKERS = {};

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const im = new Image();
    im.onload = () => resolve(im);
    im.onerror = (e) => reject(new Error(`Failed to load ${src}`));
    im.src = src;
  });
}

// Bake crisp white die-cut sticker edge + thick ink border for cohesive Pop-Brutalist look
function buildStickerCanvas(img, whitePad = 14, inkPad = 6, maxDim = 680) {
  const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
  const sw = Math.round(img.width * scale);
  const sh = Math.round(img.height * scale);
  const pad = whitePad + inkPad + 12;
  const cw = sw + pad * 2;
  const ch = sh + pad * 2;

  const out = document.createElement('canvas');
  out.width = cw;
  out.height = ch;
  const octx = out.getContext('2d');

  // Helper to stamp tinted silhouette in radial ring
  const stampRing = (radius, color) => {
    const tmp = document.createElement('canvas');
    tmp.width = sw;
    tmp.height = sh;
    const tctx = tmp.getContext('2d');
    tctx.drawImage(img, 0, 0, sw, sh);
    tctx.globalCompositeOperation = 'source-in';
    tctx.fillStyle = color;
    tctx.fillRect(0, 0, sw, sh);

    const steps = 24;
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      octx.drawImage(tmp, pad + Math.cos(a) * radius, pad + Math.sin(a) * radius);
    }
    octx.drawImage(tmp, pad, pad);
  };

  if (inkPad > 0) stampRing(whitePad + inkPad, C.ink);
  if (whitePad > 0) stampRing(whitePad, C.white);
  octx.drawImage(img, pad, pad, sw, sh);
  return out;
}

function drawSpriteCentered(targetCtx, sprite, cx, cy, targetH, rot = 0, flipX = false, alpha = 1) {
  if (!sprite || alpha <= 0.001) return;
  const aspect = sprite.width / sprite.height;
  const dh = targetH;
  const dw = dh * aspect;
  targetCtx.save();
  targetCtx.globalAlpha = alpha;
  targetCtx.translate(cx, cy);
  if (rot) targetCtx.rotate(rot);
  if (flipX) targetCtx.scale(-1, 1);
  targetCtx.drawImage(sprite, -dw / 2, -dh / 2, dw, dh);
  targetCtx.restore();
}

// ---------------------------------------------------------------------------
// THREE.JS OFFSCREEN 3D ENGINE (Rubik's Cube + UNO Wild & Reverse Cards)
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

const camera3D = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
camera3D.position.set(0, 0, 9.2);

// --- 3D SCENE A: Cel-Shaded Rubik's Cube (Bar 2 & Bar 6) ---
const rubikScene = new THREE.Scene();
const rubikRoot = new THREE.Group();
rubikScene.add(rubikRoot);

function makeRubikStickerTexture(bgColor, drawLogo = false, logoImg = null, isDarkLogo = true) {
  const cv = document.createElement('canvas');
  cv.width = 256;
  cv.height = 256;
  const g = cv.getContext('2d');
  // Thick black ink border matching ref_original.mp4's cel-shaded cube grid
  g.fillStyle = C.ink;
  g.fillRect(0, 0, 256, 256);
  const b = 15;
  g.fillStyle = bgColor;
  g.fillRect(b, b, 256 - b * 2, 256 - b * 2);

  if (drawLogo && logoImg) {
    // Draw Optimum infinity peanut mark crisp inside the tile
    const tmp = document.createElement('canvas');
    tmp.width = 180;
    tmp.height = 110;
    const tctx = tmp.getContext('2d');
    tctx.drawImage(logoImg, 0, 0, 180, 110);
    tctx.globalCompositeOperation = 'source-in';
    tctx.fillStyle = isDarkLogo ? C.ink : C.white;
    tctx.fillRect(0, 0, 180, 110);
    g.drawImage(tmp, 38, 73, 180, 110);
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

let rubikBuilt = false;
function buildRubikCube() {
  if (rubikBuilt) return;
  rubikBuilt = true;

  // Inner black core so gaps between cubies are solid ink black
  const core = new THREE.Mesh(
    new THREE.BoxGeometry(2.96, 2.96, 2.96),
    new THREE.MeshBasicMaterial({ color: 0x151518 })
  );
  rubikRoot.add(core);

  // Subtle inverted-hull black cel outline around whole cube for authentic hand-inked pop
  const outlineGeo = new THREE.BoxGeometry(3.16, 3.16, 3.16);
  const outlineMat = new THREE.MeshBasicMaterial({ color: 0x151518, side: THREE.BackSide });
  rubikRoot.add(new THREE.Mesh(outlineGeo, outlineMat));

  // Color layout modeled closely after ref_original.mp4 (#05 & #06):
  // Mostly crisp white tiles with bold pops of Emerald Green, Signal Red, Magenta, Cobalt Blue, Yellow & Optimum ∞ center tiles!
  const whiteMat = new THREE.MeshBasicMaterial({ map: makeRubikStickerTexture('#FFFFFF') });
  const whiteLogoMat = new THREE.MeshBasicMaterial({ map: makeRubikStickerTexture('#FFFFFF', true, IMGS.peanutWhite, true) });
  const greenMat = new THREE.MeshBasicMaterial({ map: makeRubikStickerTexture(C.green) });
  const redMat = new THREE.MeshBasicMaterial({ map: makeRubikStickerTexture(C.red) });
  const magentaMat = new THREE.MeshBasicMaterial({ map: makeRubikStickerTexture(C.magenta) });
  const blueMat = new THREE.MeshBasicMaterial({ map: makeRubikStickerTexture(C.blue) });
  const yellowMat = new THREE.MeshBasicMaterial({ map: makeRubikStickerTexture(C.yellow) });
  const purpleLogoMat = new THREE.MeshBasicMaterial({ map: makeRubikStickerTexture(C.purple, true, IMGS.peanutWhite, false) });
  const orangeLogoMat = new THREE.MeshBasicMaterial({ map: makeRubikStickerTexture(C.orange, true, IMGS.peanutWhite, false) });
  const darkMat = new THREE.MeshBasicMaterial({ color: 0x151518 });

  const pickFaceMat = (face, x, y, z) => {
    // Center tiles get Optimum ∞ mark!
    if (face === '+z' && x === 0 && y === 0) return whiteLogoMat;
    if (face === '+x' && y === 0 && z === 0) return purpleLogoMat;
    if (face === '+y' && x === 0 && z === 0) return orangeLogoMat;
    if (face === '-z' && x === 0 && y === 0) return whiteLogoMat;
    if (face === '-x' && y === 0 && z === 0) return purpleLogoMat;
    if (face === '-y' && x === 0 && z === 0) return orangeLogoMat;

    // Vivid accent cells matching ref_original.mp4 (#05/#06)
    if (face === '+z') {
      if (x === -1 && y === 1) return redMat;
      if (x === 1 && y === 0) return magentaMat;
      if (x === 1 && y === -1) return blueMat;
      return whiteMat;
    }
    if (face === '+y') {
      if (x === 0 && z === 1) return greenMat;
      if (x === -1 && z === -1) return yellowMat;
      return whiteMat;
    }
    if (face === '+x') {
      if (y === -1 && z === 1) return magentaMat;
      if (y === 1 && z === -1) return blueMat;
      return whiteMat;
    }
    if (face === '-z') {
      if (x === 1 && y === 1) return greenMat;
      if (x === -1 && y === -1) return redMat;
      return whiteMat;
    }
    if (face === '-x') {
      if (y === 1 && z === 1) return yellowMat;
      if (y === -1 && z === -1) return redMat;
      return whiteMat;
    }
    if (face === '-y') {
      if (x === 1 && z === 0) return blueMat;
      if (x === -1 && z === 1) return greenMat;
      return whiteMat;
    }
    return whiteMat;
  };

  const cubieGeo = new THREE.BoxGeometry(0.985, 0.985, 0.985);
  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        if (x === 0 && y === 0 && z === 0) continue;
        const mats = [
          x === 1 ? pickFaceMat('+x', x, y, z) : darkMat,
          x === -1 ? pickFaceMat('-x', x, y, z) : darkMat,
          y === 1 ? pickFaceMat('+y', x, y, z) : darkMat,
          y === -1 ? pickFaceMat('-y', x, y, z) : darkMat,
          z === 1 ? pickFaceMat('+z', x, y, z) : darkMat,
          z === -1 ? pickFaceMat('-z', x, y, z) : darkMat,
        ];
        const m = new THREE.Mesh(cubieGeo, mats);
        m.position.set(x * 1.01, y * 1.01, z * 1.01);
        rubikRoot.add(m);
      }
    }
  }
}

// --- 3D SCENE B: Spinning UNO Wild Card Stack & Crimson Reverse Card (Bar 5) ---
const unoScene = new THREE.Scene();
const unoWildGroup = new THREE.Group();
const unoReverseGroup = new THREE.Group();
unoScene.add(unoWildGroup);
unoScene.add(unoReverseGroup);

function drawRoundedRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.lineTo(x + w - r, y);
  g.quadraticCurveTo(x + w, y, x + w, y + r);
  g.lineTo(x + w, y + h - r);
  g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  g.lineTo(x + r, y + h);
  g.quadraticCurveTo(x, y + h, x, y + h - r);
  g.lineTo(x, y + r);
  g.quadraticCurveTo(x, y, x + r, y);
  g.closePath();
}

function drawQuadMiniOval(g, cx, cy, rx, ry) {
  g.save();
  g.translate(cx, cy);
  g.rotate(-0.42);
  g.beginPath();
  g.ellipse(0, 0, rx + 7, ry + 7, 0, 0, Math.PI * 2);
  g.fillStyle = C.white;
  g.fill();

  const colors = [C.red, C.blue, C.green, C.yellow];
  const starts = [Math.PI, 1.5 * Math.PI, 0, 0.5 * Math.PI];
  for (let i = 0; i < 4; i++) {
    g.beginPath();
    g.moveTo(0, 0);
    g.ellipse(0, 0, rx, ry, 0, starts[i], starts[i] + Math.PI / 2);
    g.closePath();
    g.fillStyle = colors[i];
    g.fill();
  }
  g.restore();
}

function makeUnoWildTexture(showOptText = true, secondLine = false) {
  const cv = document.createElement('canvas');
  cv.width = 768;
  cv.height = 1152;
  const g = cv.getContext('2d');

  // Outer card white border with rounded corners
  g.clearRect(0, 0, 768, 1152);
  drawRoundedRect(g, 8, 8, 752, 1136, 56);
  g.fillStyle = '#F8F7F2';
  g.fill();
  g.lineWidth = 10;
  g.strokeStyle = '#18181C';
  g.stroke();

  // Inner black UNO body
  drawRoundedRect(g, 44, 44, 680, 1064, 38);
  g.fillStyle = '#121316';
  g.fill();

  // Huge tilted cream-white oval (exact match to ref_original.mp4 #12/#13)
  g.save();
  g.translate(384, 576);
  g.rotate(0.46);
  g.beginPath();
  g.ellipse(0, 0, 278, 488, 0, 0, Math.PI * 2);
  g.fillStyle = '#F6F4EE';
  g.fill();
  g.lineWidth = 14;
  g.strokeStyle = '#FFFFFF';
  g.stroke();
  g.restore();

  // Top-left & bottom-right 4-color UNO Wild mini ovals
  drawQuadMiniOval(g, 134, 152, 54, 72);
  drawQuadMiniOval(g, 634, 1000, 54, 72);

  // Crisp Optimum ∞ corner badges (top-right & bottom-left)
  if (IMGS.peanutWhite) {
    g.drawImage(IMGS.peanutWhite, 558, 92, 118, 70);
    g.drawImage(IMGS.peanutWhite, 92, 990, 118, 70);
  }

  // Chunky 3D-extruded Bright Yellow text inside the white oval (matches #12/#13 yellow なんか/ない)
  if (showOptText) {
    g.save();
    g.translate(384, 576);
    g.rotate(0.46);
    g.textAlign = 'center';
    g.textBaseline = 'middle';

    const drawExtruded = (txt, yOff, fSize) => {
      g.font = `900 ${fSize}px "ArchivoVar", "Arial Black", sans-serif`;
      for (let d = 22; d >= 1; d--) {
        g.fillStyle = d > 16 ? '#141418' : '#24242A';
        g.fillText(txt, d * 0.9, yOff + d * 1.25);
      }
      g.lineWidth = 11;
      g.strokeStyle = '#141418';
      g.lineJoin = 'round';
      g.strokeText(txt, 0, yOff);
      g.fillStyle = C.yellow;
      g.fillText(txt, 0, yOff);
    };

    if (!secondLine) {
      drawExtruded('OPT', -82, 168);
      drawExtruded('IMUM', 92, 162);
    } else {
      drawExtruded('OPT', -126, 148);
      drawExtruded('RLNC', 18, 148);
      drawExtruded('SPEED', 158, 134);
    }
    g.restore();
  }

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function drawReverseArrows(g, cx, cy, s) {
  g.save();
  g.translate(cx, cy);
  g.fillStyle = C.white;
  g.strokeStyle = '#141418';
  g.lineWidth = 5;
  // Upper right arrow
  const arrow = (flip) => {
    g.save();
    if (flip) g.rotate(Math.PI);
    g.beginPath();
    g.moveTo(-s * 0.55, -s * 0.12);
    g.lineTo(s * 0.12, -s * 0.12);
    g.lineTo(s * 0.12, -s * 0.42);
    g.lineTo(s * 0.62, -s * 0.02);
    g.lineTo(s * 0.12, s * 0.36);
    g.lineTo(s * 0.12, s * 0.1);
    g.lineTo(-s * 0.55, s * 0.1);
    g.closePath();
    g.fill();
    g.stroke();
    g.restore();
  };
  g.save(); g.translate(-s * 0.05, -s * 0.25); g.rotate(-0.48); arrow(false); g.restore();
  g.save(); g.translate(s * 0.05, s * 0.25); g.rotate(-0.48); arrow(true); g.restore();
  g.restore();
}

function makeUnoReverseTexture() {
  const cv = document.createElement('canvas');
  cv.width = 768;
  cv.height = 1152;
  const g = cv.getContext('2d');

  drawRoundedRect(g, 8, 8, 752, 1136, 56);
  g.fillStyle = '#FFFFFF';
  g.fill();
  g.lineWidth = 10;
  g.strokeStyle = '#141418';
  g.stroke();

  // Crimson red card body (exact match to ref_original.mp4 #14 t=8.55s!)
  drawRoundedRect(g, 48, 48, 672, 1056, 36);
  g.fillStyle = C.crimson;
  g.fill();

  // Giant tilted white-stroked oval
  g.save();
  g.translate(384, 576);
  g.rotate(0.42);
  g.beginPath();
  g.ellipse(0, 0, 272, 476, 0, 0, Math.PI * 2);
  g.lineWidth = 22;
  g.strokeStyle = '#FFFFFF';
  g.stroke();
  g.restore();

  // Reverse arrows in top-left & bottom-right corners
  drawReverseArrows(g, 152, 178, 92);
  drawReverseArrows(g, 616, 974, 92);

  // Center Optimum ∞ + punchy "GO" (echoing #14 "Uh" center card punch!)
  if (IMGS.peanutWhite) {
    g.drawImage(IMGS.peanutWhite, 224, 420, 320, 192);
  }
  g.font = '900 132px "ArchivoVar", "Arial Black", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.lineWidth = 16;
  g.strokeStyle = '#141418';
  g.strokeText('GO!', 384, 710);
  g.fillStyle = '#FFFFFF';
  g.fillText('GO!', 384, 710);

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

let unoBuilt = false;
let wildFrontMesh = null;
let wildBackMesh = null;
let wildTex1 = null;
let wildTex2 = null;

function buildUnoCards() {
  if (unoBuilt) return;
  unoBuilt = true;

  wildTex1 = makeUnoWildTexture(true, false);
  wildTex2 = makeUnoWildTexture(true, true);
  const edgeMat = new THREE.MeshBasicMaterial({ color: 0xe8e6df });
  const backFaceMat = new THREE.MeshBasicMaterial({ map: makeUnoWildTexture(false, false) });

  const cardGeo = new THREE.BoxGeometry(3.55, 5.32, 0.08);
  const frontMats = [
    edgeMat, edgeMat, edgeMat, edgeMat,
    new THREE.MeshBasicMaterial({ map: wildTex1, transparent: true }),
    backFaceMat,
  ];
  wildFrontMesh = new THREE.Mesh(cardGeo, frontMats);
  unoWildGroup.add(wildFrontMesh);

  // Second fanned card behind it (just like ref_original.mp4 #12!)
  const backMats = [
    edgeMat, edgeMat, edgeMat, edgeMat,
    new THREE.MeshBasicMaterial({ map: makeUnoWildTexture(false, false), transparent: true }),
    backFaceMat,
  ];
  wildBackMesh = new THREE.Mesh(cardGeo, backMats);
  wildBackMesh.position.set(0.62, -0.15, -0.35);
  wildBackMesh.rotation.z = -0.16;
  unoWildGroup.add(wildBackMesh);

  // Crimson Red UNO Reverse Card
  const revTex = makeUnoReverseTexture();
  const revMats = [
    edgeMat, edgeMat, edgeMat, edgeMat,
    new THREE.MeshBasicMaterial({ map: revTex, transparent: true }),
    new THREE.MeshBasicMaterial({ map: revTex, transparent: true }),
  ];
  const revMesh = new THREE.Mesh(cardGeo, revMats);
  unoReverseGroup.add(revMesh);
}

// ---------------------------------------------------------------------------
// BACKGROUND HELPERS
// ---------------------------------------------------------------------------
function drawGraphGrid(g, bgHex, lineColor, cell = 216, ox = 0, oy = 0, lw = 3) {
  g.fillStyle = bgHex;
  g.fillRect(0, 0, W, H);
  g.strokeStyle = lineColor;
  g.lineWidth = lw;
  g.beginPath();
  const startX = ((ox % cell) + cell) % cell - cell;
  const startY = ((oy % cell) + cell) % cell - cell;
  for (let x = startX; x <= W + cell; x += cell) {
    g.moveTo(x, 0);
    g.lineTo(x, H);
  }
  for (let y = startY; y <= H + cell; y += cell) {
    g.moveTo(0, y);
    g.lineTo(W, y);
  }
  g.stroke();
}

function drawDiagonalGrid(g, bgHex, lineColor, step = 128, ox = 0, oy = 0, lw = 2.5) {
  g.fillStyle = bgHex;
  g.fillRect(0, 0, W, H);
  g.save();
  g.strokeStyle = lineColor;
  g.lineWidth = lw;
  g.translate(W / 2 + ox, H / 2 + oy);
  g.rotate(-0.42);
  g.beginPath();
  for (let x = -W; x <= W; x += step) {
    g.moveTo(x, -H);
    g.lineTo(x, H);
  }
  for (let y = -H; y <= H; y += step) {
    g.moveTo(-W, y);
    g.lineTo(W, y);
  }
  g.stroke();
  g.restore();
}

function drawCharcoalCheckerboard(g, cell = 64, shiftX = 0, shiftY = 0) {
  g.fillStyle = C.charcoal;
  g.fillRect(0, 0, W, H);
  g.fillStyle = C.charcoalAlt;
  const sx = ((shiftX % (cell * 2)) + cell * 2) % (cell * 2) - cell * 2;
  const sy = ((shiftY % (cell * 2)) + cell * 2) % (cell * 2) - cell * 2;
  for (let y = sy; y < H + cell; y += cell) {
    for (let x = sx; x < W + cell; x += cell) {
      const ix = Math.round((x - sx) / cell);
      const iy = Math.round((y - sy) / cell);
      if ((ix + iy) % 2 === 0) {
        g.fillRect(x, y, cell, cell);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// PIXEL ART UI STICKERS (25% pixel-art DNA, 0% dither, crisp stepped blocks)
// ---------------------------------------------------------------------------
function drawPixelSpeechBubble(g, cx, cy, label, bgColor, textColor, tilt = -0.14, tailSide = 'left', scale = 1) {
  g.save();
  g.translate(cx, cy);
  g.rotate(tilt);
  g.scale(scale, scale);

  const px = 7; // crisp retro pixel step
  const bw = 22 * px;
  const bh = 12 * px;
  const x0 = -bw / 2;
  const y0 = -bh / 2;

  // Hard pixel drop shadow
  g.fillStyle = 'rgba(20,20,24,0.32)';
  g.fillRect(x0 + px * 1.4, y0 + px * 1.6, bw, bh);

  // Outer stepped black pixel border (cut corners)
  g.fillStyle = C.ink;
  g.fillRect(x0 + px, y0, bw - px * 2, bh);
  g.fillRect(x0, y0 + px, bw, bh - px * 2);

  // Inner fill
  g.fillStyle = bgColor;
  g.fillRect(x0 + px, y0 + px, bw - px * 2, bh - px * 2);

  // Pixel speech tail
  const tx = tailSide === 'left' ? x0 + px * 3 : x0 + bw - px * 6;
  g.fillStyle = C.ink;
  g.fillRect(tx, y0 + bh - px, px * 3, px * 2);
  g.fillRect(tx + (tailSide === 'left' ? -px : px), y0 + bh + px, px * 2, px);
  g.fillStyle = bgColor;
  g.fillRect(tx + px, y0 + bh - px, px, px * 2);

  // Bold label
  g.font = '900 40px "ArchivoVar", "Arial Black", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = textColor;
  g.fillText(label, 0, 2);
  g.restore();
}

function drawPixelCloseX(g, cx, cy, size = 58, rot = 0.08) {
  g.save();
  g.translate(cx, cy);
  g.rotate(rot);
  const s = size;
  // Retro Windows 95/XP beveled pixel close button
  g.fillStyle = '#18181C';
  g.fillRect(-s / 2 - 4, -s / 2 - 4, s + 8, s + 8);
  g.fillStyle = '#C8CFD8';
  g.fillRect(-s / 2, -s / 2, s, s);
  g.fillStyle = '#EEF2F6';
  g.fillRect(-s / 2, -s / 2, s, 5);
  g.fillRect(-s / 2, -s / 2, 5, s);
  g.fillStyle = '#7E8794';
  g.fillRect(-s / 2, s / 2 - 5, s, 5);
  g.fillRect(s / 2 - 5, -s / 2, 5, s);
  // Pixel X
  const u = Math.round(s / 9);
  g.fillStyle = '#1A1C20';
  for (let i = -2; i <= 2; i++) {
    g.fillRect(i * u - u / 2, i * u - u / 2, u, u);
    g.fillRect(i * u - u / 2, -i * u - u / 2, u, u);
  }
  g.restore();
}

function drawPixelLightbulb(g, cx, cy, scale = 1, rot = -0.22) {
  const art = [
    '....OOOO....',
    '..OOYYYYOO..',
    '.OYYWWWWYYO.',
    '.OYWWYYYYYO.',
    '.OYYYYYYYYO.',
    '..OYYYYYYO..',
    '...OYYYYO...',
    '...OGGGGO...',
    '...ODDDDO...',
    '....OOOO....',
  ];
  const pal = { O: '#141418', Y: '#F7DC2E', W: '#FFFFFF', G: '#9AA3AF', D: '#5D6673' };
  const u = 9;
  g.save();
  g.translate(cx, cy);
  g.rotate(rot);
  g.scale(scale, scale);
  // Rays
  g.fillStyle = '#F7DC2E';
  const rays = [[-66, -18], [62, -18], [-54, -56], [48, -56], [0, -72]];
  for (const [rx, ry] of rays) {
    g.fillRect(rx - 5, ry - 5, 10, 10);
  }
  const ox = -(art[0].length * u) / 2;
  const oy = -(art.length * u) / 2;
  for (let r = 0; r < art.length; r++) {
    for (let c = 0; c < art[r].length; c++) {
      const ch = art[r][c];
      if (pal[ch]) {
        g.fillStyle = pal[ch];
        g.fillRect(ox + c * u, oy + r * u, u + 0.5, u + 0.5);
      }
    }
  }
  g.restore();
}

function drawPixelWarningBang(g, cx, cy, scale = 1, rot = 0.16) {
  const art = [
    '.....OO.....',
    '....OYYO....',
    '...OYYYYO...',
    '...OYOOYO...',
    '..OYYOOYYO..',
    '..OYYOOYYO..',
    '.OYYYOOYYYO.',
    '.OYYYYYYYYO.',
    'OYYYYOOYYYYO',
    'OYYYYYYYYYYO',
    'OOOOOOOOOOOO',
  ];
  const pal = { O: '#141418', Y: '#F7DC2E' };
  const u = 9.5;
  g.save();
  g.translate(cx, cy);
  g.rotate(rot);
  g.scale(scale, scale);
  const ox = -(art[0].length * u) / 2;
  const oy = -(art.length * u) / 2;
  for (let r = 0; r < art.length; r++) {
    for (let c = 0; c < art[r].length; c++) {
      const ch = art[r][c];
      if (pal[ch]) {
        g.fillStyle = pal[ch];
        g.fillRect(ox + c * u, oy + r * u, u + 0.5, u + 0.5);
      }
    }
  }
  g.restore();
}

// ---------------------------------------------------------------------------
// BAR 1 (0.00 - 1.96s): 3D EXTRUDED WORDMARK OPENER ("OPT" / "IMU" / "M∞")
// ---------------------------------------------------------------------------
function drawExtrudedBlock(g, label, cx, cy, faceColor, extrudeColor, flipProgress, boxScale = 1, withPeanut = false) {
  const p = clamp(flipProgress);
  const scaleX = lerp(0.18, 1.0, easeOutBack(p, 1.55));
  const scaleY = lerp(0.62, 1.0, easeOutBack(p, 1.35));
  const rot = lerp(-0.28, -0.05, easeOutQuart(p));
  const yLift = lerp(110, 0, easeOutBack(p, 1.4));

  g.save();
  g.translate(cx, cy + yLift);
  g.rotate(rot);
  g.scale(scaleX * boxScale, scaleY * boxScale);

  // Wireframe transform bounding box + corner anchor squares (signature detail in #01-#03!)
  g.font = '900 186px "ArchivoVar", "Arial Black", sans-serif';
  const tw = Math.max(220, g.measureText(label).width + 44);
  const bw = tw;
  const bh = 236;
  g.strokeStyle = 'rgba(20, 20, 24, 0.55)';
  g.lineWidth = 2.5;
  g.strokeRect(-bw / 2, -bh / 2, bw, bh);
  g.fillStyle = '#FFFFFF';
  const corners = [
    [-bw / 2, -bh / 2], [bw / 2, -bh / 2],
    [-bw / 2, bh / 2], [bw / 2, bh / 2],
  ];
  for (const [ax, ay] of corners) {
    g.fillRect(ax - 6, ay - 6, 12, 12);
    g.strokeRect(ax - 6, ay - 6, 12, 12);
  }

  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.lineJoin = 'round';

  // Deep cel-shaded 3D extrusion slab
  const depth = 26;
  for (let d = depth; d >= 1; d--) {
    const ox = d * 1.15;
    const oy = d * 0.95;
    if (d === depth) {
      g.lineWidth = 14;
      g.strokeStyle = C.ink;
      g.strokeText(label, ox, oy);
    }
    g.fillStyle = d > depth - 4 ? C.ink : extrudeColor;
    g.fillText(label, ox, oy);
  }

  // Front bold face + thick black cel ink stroke
  g.lineWidth = 14;
  g.strokeStyle = C.ink;
  g.strokeText(label, 0, 0);
  g.fillStyle = faceColor;
  g.fillText(label, 0, 0);

  // Optional Optimum ∞ peanut badge stamped on top-right of block 3 ("M∞")
  if (withPeanut && IMGS.peanutWhite) {
    g.save();
    g.translate(82, -88);
    g.rotate(0.14);
    g.beginPath();
    g.roundRect(-58, -38, 116, 76, 38);
    g.fillStyle = C.ink;
    g.fill();
    g.drawImage(IMGS.peanutWhite, -46, -27, 92, 54);
    g.restore();
  }

  g.restore();
}

function renderBar1(g, t) {
  // 0.00 - 0.32s: Vivid Purple flash (exact match to storyboard #1)
  if (t < 0.31) {
    g.fillStyle = C.purple;
    g.fillRect(0, 0, W, H);
    // Subtle pulsing Optimum ∞ watermark on beat build
    if (IMGS.peanutWhite && t > 0.12) {
      const a = norm(t, 0.12, 0.28) * 0.22;
      drawSpriteCentered(g, IMGS.peanutWhite, W / 2, H / 2, 190 + norm(t, 0.12, 0.31) * 40, 0, false, a);
    }
    return;
  }

  // Exact 1-frame pure white impact flashes on beats 1, 2, 3 (matching ref_original.mp4)
  const isWhiteFlash =
    (t >= 0.31 && t < 0.345) ||
    (t >= 0.742 && t < 0.778) ||
    (t >= 1.170 && t < 1.206);

  const stageIdx = t < 0.75 ? 1 : (t < 1.18 ? 2 : 3);
  const bg = stageIdx === 2 ? C.purple : C.orange;
  const gridShift = Math.sin(t * 2.4) * 18;
  drawGraphGrid(g, bg, 'rgba(255,255,255,0.62)', 216, gridShift, gridShift * 0.6, 3.2);

  // Subtle camera punch on beat
  const kp = kickPulse(t, 0.11);
  g.save();
  g.translate(W / 2, H / 2);
  g.scale(1 + kp * 0.045, 1 + kp * 0.045);
  g.translate(-W / 2, -H / 2);

  if (stageIdx === 1) {
    // Beat 1 (0.32 - 0.75s): Single huge chunky Red "OPT" with Blue 3D extrusion flipping up (#01)
    const p1 = norm(t, 0.32, 0.54);
    drawExtrudedBlock(g, 'OPT', W * 0.50, H * 0.65, C.red, C.blue, p1, 1.48, false);
  } else if (stageIdx === 2) {
    // Beat 2 (0.75 - 1.18s): "OPT" shifts cleanly left, Yellow "IMU" flips right-center with ZERO overlap (#02)
    const p2 = norm(t, 0.75, 0.96);
    const shift1 = easeOutQuart(p2);
    drawExtrudedBlock(g, 'OPT', lerp(W * 0.36, W * 0.27, shift1), H * 0.50, C.red, C.blue, 1.0, 1.02, false);
    drawExtrudedBlock(g, 'IMU', W * 0.70, H * 0.50, C.yellow, C.red, p2, 1.18, false);
  } else {
    // Beat 3 (1.18 - 1.96s): Full 3-block "OPT" / "IMU" / "M∞" + Optimum Mascot DJ Hype popping behind right (#03)!
    const p3 = norm(t, 1.18, 1.42);
    // Optimum Mascot (Pose #1: opt_dj_hype) pops cleanly above right block!
    const mPop = easeOutBack(norm(t, 1.24, 1.50), 1.6);
    const mY = lerp(420, 268, mPop) + Math.sin(t * 14) * 5;
    drawSpriteCentered(g, STICKERS.optDj, W * 0.77, mY, 345 * clamp(mPop, 0.1, 1.08), 0.08 + Math.sin(t * 9) * 0.03, false, clamp(mPop * 1.4));

    drawExtrudedBlock(g, 'OPT', W * 0.21, H * 0.55, C.white, C.blue, 1.0, 0.96, false);
    drawExtrudedBlock(g, 'IMU', W * 0.54, H * 0.55, C.yellow, C.red, 1.0, 1.02, false);
    drawExtrudedBlock(g, 'M', W * 0.84, H * 0.55, C.red, C.blue, p3, 1.02, true);
  }
  g.restore();

  // Micro bottom caption (exact style of "daijoubu" in #02/#03)
  const cap = stageIdx === 1 ? 'opt' : (stageIdx === 2 ? 'opti' : 'optimum');
  g.save();
  g.font = '800 30px "ArchivoVar", sans-serif';
  g.textAlign = 'center';
  g.lineWidth = 7;
  g.strokeStyle = C.ink;
  g.strokeText(cap, W / 2, H - 72);
  g.fillStyle = C.white;
  g.fillText(cap, W / 2, H - 72);
  if (stageIdx === 3 && IMGS.wordmarkWhite) {
    drawSpriteCentered(g, IMGS.wordmarkWhite, W / 2, 118, 56, 0, false, 0.92);
  }
  g.restore();

  if (isWhiteFlash) {
    g.fillStyle = 'rgba(255,255,255,0.88)';
    g.fillRect(0, 0, W, H);
  }
}

// ---------------------------------------------------------------------------
// DARK INVERTED 3D GRID FLASH (1.96-2.04s & 8.88-8.96s, matching #04 t=1.98s!)
// ---------------------------------------------------------------------------
function renderDarkGridFlash(g, p, isCycle2 = false) {
  g.fillStyle = '#050507';
  g.fillRect(0, 0, W, H);

  // Glowing white graph grid
  g.save();
  g.strokeStyle = 'rgba(255,255,255,0.68)';
  g.lineWidth = 4;
  const cell = 135;
  const sc = lerp(0.88, 1.18, p);
  g.translate(W / 2, H / 2);
  g.scale(sc, sc);
  g.beginPath();
  for (let x = -W; x <= W; x += cell) {
    g.moveTo(x, -H);
    g.lineTo(x, H);
  }
  for (let y = -H; y <= H; y += cell) {
    g.moveTo(-W, y);
    g.lineTo(W, y);
  }
  g.stroke();
  g.restore();

  // Giant white letter fragment sweeping past top-right (just like #04!)
  g.save();
  g.font = '900 440px "ArchivoVar", "Arial Black", sans-serif';
  g.fillStyle = 'rgba(245,245,245,0.92)';
  g.fillText(isCycle2 ? 'R' : 'O', lerp(W * 0.65, W * 0.82, p), H * 0.34);
  g.restore();

  // Miniature bright Rubik's cube in exact center
  rubikRoot.rotation.set(0.55 + p * 1.2, 0.8 + p * 1.6, 0.25);
  rubikRoot.scale.setScalar(lerp(0.32, 0.54, p));
  renderer.clear();
  renderer.render(rubikScene, camera3D);
  g.drawImage(glCanvas, 0, 0);
}

// ---------------------------------------------------------------------------
// BAR 2 & BAR 6: CREAM GRAPH GRID + GIANT BLACK TYPE + 3D RUBIK + BUBBLES + SQUAD
// ---------------------------------------------------------------------------
function renderRubikStage(g, localT, cycle = 1) {
  const isC2 = cycle === 2;
  const kp = beatPulse(localT, 0.14);

  // Warm cream paper graph grid (#F4EFEA)
  drawGraphGrid(g, C.cream, C.creamGrid, 144, localT * 18, 0, 2.2);

  // Giant matte-black 2-row backdrop typography (matching #05/#06 huge black もう/って)
  const row1 = isC2 ? 'RLNC' : 'OPTI';
  const row2 = isC2 ? 'SYNC' : 'MUM';
  const typeZoom = lerp(0.92, 1.03, easeOutQuart(norm(localT, 0, 0.45))) + kp * 0.025;

  g.save();
  g.translate(W / 2, H / 2);
  g.scale(typeZoom, typeZoom);
  g.fillStyle = '#1D1D20';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '900 372px "ArchivoVar", "Arial Black", sans-serif';
  g.fillText(row1, 0, -210);
  g.fillText(row2, 0, 210);
  g.restore();

  // Flanking Squad Characters (distinct poses per cycle, tucked cleanly in corners so Rubik + huge black type shine!)
  const charPop = easeOutBack(norm(localT, 0.14, 0.46), 1.55);
  const bob = Math.sin(localT * 10.5) * 8;
  if (!isC2) {
    // Cycle 1: Optimum Mascot Katana (opt_katana) bottom-left + Soros Purple Pop-Art (soros_popart) bottom-right
    drawSpriteCentered(g, STICKERS.optKatana, lerp(-140, 158, charPop), 878 + bob, 315, -0.06, false, clamp(charPop * 1.4));
    drawSpriteCentered(g, STICKERS.sorosPopart, lerp(W + 140, W - 142, charPop), 872 - bob, 330, 0.06, false, clamp(charPop * 1.4));
  } else {
    // Cycle 2: NEW Sunday Pop-Art DJ Varsity (sunday_new_dj) bottom-left + Soros Air Spin (soros_air_spin) top-right!
    drawSpriteCentered(g, STICKERS.sundayDj, lerp(-140, 162, charPop), 872 + bob, 325, -0.06, false, clamp(charPop * 1.4));
    drawSpriteCentered(g, STICKERS.sorosSpin, lerp(W + 140, W - 155, charPop), 205 - bob, 315, 0.08, false, clamp(charPop * 1.4));
  }

  // Real Three.js 3D Cel-Shaded Tumbling Rubik's Cube — EXACT compact 38% frame width match to ref_original.mp4 (#05/#06)!
  const spinSpeed = isC2 ? 1.55 : 1.18;
  const cubePop = easeOutBack(norm(localT, 0.0, 0.30), 1.45);
  const cubeScale = lerp(0.46, 0.58, cubePop) * (1 + kp * 0.06);
  rubikRoot.scale.setScalar(cubeScale);
  rubikRoot.rotation.set(
    0.42 + localT * 1.25 * spinSpeed + Math.sin(localT * 4.5) * 0.18,
    0.65 + localT * 1.85 * spinSpeed,
    -0.18 + Math.cos(localT * 3.2) * 0.16
  );
  renderer.clear();
  renderer.render(rubikScene, camera3D);
  g.drawImage(glCanvas, 0, 0);

  // Retro Pixel-Art Speech Bubbles popping cleanly flanking the compact cube (exact match to #06!)
  const b1 = easeOutBack(norm(localT, 0.30, 0.54), 1.8);
  const b2 = easeOutBack(norm(localT, 0.56, 0.80), 1.8);

  if (b1 > 0.01) {
    drawPixelSpeechBubble(
      g, 232, 430,
      isC2 ? 'MEM' : 'RLNC',
      '#A64CF2', C.white, -0.18, 'right', b1 * (1 + kp * 0.05)
    );
    g.save();
    g.font = '800 24px "ArchivoVar", sans-serif';
    g.textAlign = 'center';
    g.lineWidth = 6;
    g.strokeStyle = C.ink;
    const microL = isC2 ? 'any chain' : 'zero lag';
    g.strokeText(microL, 212, 336);
    g.fillStyle = C.white;
    g.fillText(microL, 212, 336);
    g.restore();
  }

  if (b2 > 0.01) {
    drawPixelSpeechBubble(
      g, 846, 442,
      isC2 ? 'NODE' : 'FAST',
      C.lime, C.ink, 0.16, 'left', b2 * (1 + kp * 0.05)
    );
    g.save();
    g.font = '800 24px "ArchivoVar", sans-serif';
    g.textAlign = 'center';
    g.lineWidth = 6;
    g.strokeStyle = C.ink;
    const microR = isC2 ? 'pure speed' : 'sub-second';
    g.strokeText(microR, 836, 616);
    g.fillStyle = C.white;
    g.fillText(microR, 836, 616);
    g.restore();
  }

  // Bottom micro credit line (matching #06 bottom text)
  g.save();
  g.font = '800 26px "ArchivoVar", sans-serif';
  g.textAlign = 'center';
  g.lineWidth = 6;
  g.strokeStyle = C.ink;
  const foot = isC2 ? 'optimum · memory layer' : 'optimum · speed of light';
  g.strokeText(foot, W / 2, H - 56);
  g.fillStyle = C.white;
  g.fillText(foot, W / 2, H - 56);
  g.restore();
}

// ---------------------------------------------------------------------------
// BAR 3 & BAR 7: CONTINUOUS VERTICAL POLE-PAN -> MUSTARD STREET-SIGN TOTEM
// ---------------------------------------------------------------------------
function drawStreetSignTotem(g, localT, cycle = 1) {
  const isC2 = cycle === 2;
  const kp = beatPulse(localT, 0.13);
  const sway = Math.sin(localT * 4.8) * 0.016;
  const zoom = 1.0 + (isC2 ? lerp(0.0, 0.14, easeInOutCubic(norm(localT, 0.35, 1.75))) : lerp(0.0, 0.06, norm(localT, 0.4, 1.7))) + kp * 0.025;

  // Mustard-Yellow diagonal graph grid (#F2C21A)
  drawDiagonalGrid(g, C.mustard, C.mustardLine, 128, -localT * 14, localT * 18, 2.8);

  g.save();
  g.translate(W / 2, H / 2);
  g.scale(zoom, zoom);
  g.rotate(sway);
  g.translate(-W / 2, -H / 2);

  // Squad Cameos tucked cleanly beside totem (distinct poses per cycle, smooth scale+alpha pop-in!)
  const cRaw = norm(localT, 0.22, 0.56);
  const cPop = easeOutBack(cRaw, 1.5);
  const cAlpha = clamp(norm(localT, 0.22, 0.34));
  const bob = Math.sin(localT * 9) * 7;
  if (cAlpha > 0.01) {
    if (!isC2) {
      drawSpriteCentered(g, STICKERS.sundaySkate, 134, 244 + bob, 290 * lerp(0.55, 1.0, cPop), -0.09, false, cAlpha);
      drawSpriteCentered(g, STICKERS.flashPunk, 932, 515 - bob, 305 * lerp(0.55, 1.0, cPop), 0.07, false, cAlpha);
    } else {
      drawSpriteCentered(g, STICKERS.sorosComic, 136, 250 - bob, 295 * lerp(0.55, 1.0, cPop), -0.08, false, cAlpha);
      drawSpriteCentered(g, STICKERS.sundayStride, 922, 495 + bob, 325 * lerp(0.55, 1.0, cPop), 0.09, false, cAlpha);
    }
  }

  // Central Vertical Beige Sign Pole (exact match to #07/#08/#15)
  const poleX = W * 0.50;
  const poleW = 58;
  g.fillStyle = C.pole;
  g.fillRect(poleX - poleW / 2, -260, poleW, H + 520);
  g.fillStyle = C.poleLight;
  g.fillRect(poleX - poleW / 2 + 5, -260, 14, H + 520);
  g.fillStyle = C.poleDark;
  g.fillRect(poleX + poleW / 2 - 14, -260, 14, H + 520);
  g.strokeStyle = C.ink;
  g.lineWidth = 5;
  g.strokeRect(poleX - poleW / 2, -260, poleW, H + 520);

  // Bolts on pole
  for (const by of [140, 290, 460, 690, 880]) {
    g.beginPath();
    g.arc(poleX, by, 7, 0, Math.PI * 2);
    g.fillStyle = '#8F8370';
    g.fill();
    g.lineWidth = 3;
    g.strokeStyle = C.ink;
    g.stroke();
  }

  // 1. TOP-LEFT: Signal Red Octagon STOP sign + diagonal black patch "LAG" / "SLOW" (#08)
  g.save();
  g.translate(362, 142);
  g.rotate(-0.08 + Math.sin(localT * 5) * 0.02);
  const rOct = 114;
  const octPath = (rad) => {
    g.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI / 8) + (i * Math.PI) / 4;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.closePath();
  };
  octPath(rOct);
  g.fillStyle = C.red;
  g.fill();
  g.lineWidth = 6;
  g.strokeStyle = C.ink;
  g.stroke();
  octPath(rOct - 12);
  g.lineWidth = 4.5;
  g.strokeStyle = C.white;
  g.stroke();
  g.font = '900 58px "ArchivoVar", "Arial Black", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = C.white;
  g.fillText('STOP', -8, -10);
  // Black diagonal patch (echoing "ART" sticker on STOP sign in #08!)
  g.save();
  g.translate(34, 24);
  g.rotate(-0.18);
  g.fillStyle = C.ink;
  g.fillRect(-58, -24, 116, 48);
  g.font = '900 32px "ArchivoVar", sans-serif';
  g.fillStyle = C.white;
  g.fillText(isC2 ? 'SLOW' : 'LAG', 0, 2);
  g.restore();
  g.restore();

  // 2. TOP-RIGHT: Black Directional Arrow Sign "ZERO LATENCY" / "SUB-SECOND" (#08)
  g.save();
  g.translate(710, 142);
  g.rotate(0.02);
  g.beginPath();
  g.moveTo(-164, -44);
  g.lineTo(106, -44);
  g.lineTo(158, 0);
  g.lineTo(106, 44);
  g.lineTo(-164, 44);
  g.closePath();
  g.fillStyle = C.ink;
  g.fill();
  g.lineWidth = 5;
  g.strokeStyle = C.white;
  g.stroke();
  g.font = '900 34px "ArchivoVar", "Arial Black", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = C.white;
  g.fillText(isC2 ? 'SUB-SECOND' : 'ZERO LATENCY', -14, 2);
  g.restore();

  // 3. UPPER-RIGHT TILTED: Cobalt Blue Arrow Sign "MADE BY OPTIMUM" + ∞ (#08 "MADE BY LAWK")
  g.save();
  g.translate(658, 304);
  g.rotate(0.32);
  g.beginPath();
  g.moveTo(-175, -42);
  g.lineTo(128, -42);
  g.lineTo(175, 0);
  g.lineTo(128, 42);
  g.lineTo(-175, 42);
  g.closePath();
  g.fillStyle = C.blue;
  g.fill();
  g.lineWidth = 6;
  g.strokeStyle = C.ink;
  g.stroke();
  g.strokeStyle = C.white;
  g.lineWidth = 3.5;
  g.strokeRect(-162, -31, 282, 62);
  g.font = '900 29px "ArchivoVar", "Arial Black", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = C.white;
  g.fillText('MADE BY OPTIMUM', -12, 2);
  g.restore();

  // 4. MID-RIGHT: Circular Yellow Badge with Optimum ∞ Emblem (echoing yellow smiley in #08!)
  g.save();
  g.translate(652, 502);
  g.rotate(Math.sin(localT * 6) * 0.08);
  g.beginPath();
  g.arc(0, 0, 96, 0, Math.PI * 2);
  g.fillStyle = C.yellow;
  g.fill();
  g.lineWidth = 7;
  g.strokeStyle = C.ink;
  g.stroke();
  g.beginPath();
  g.arc(0, 0, 78, 0, Math.PI * 2);
  g.lineWidth = 4.5;
  g.stroke();
  // Crisp black Optimum ∞ peanut emblem centered
  if (IMGS.peanutWhite) {
    const tmp = document.createElement('canvas');
    tmp.width = 140;
    tmp.height = 84;
    const tc = tmp.getContext('2d');
    tc.drawImage(IMGS.peanutWhite, 0, 0, 140, 84);
    tc.globalCompositeOperation = 'source-in';
    tc.fillStyle = C.ink;
    tc.fillRect(0, 0, 140, 84);
    g.drawImage(tmp, -64, -38, 128, 76);
  }
  g.restore();

  // 5. MID-LEFT: 3-Lamp Yellow Traffic Light with Red / Yellow / Green Thumbs-Up (#08)
  g.save();
  g.translate(360, 560);
  g.rotate(-0.07);
  // Housing
  drawRoundedRect(g, -92, -214, 184, 428, 20);
  g.fillStyle = '#F7C91E';
  g.fill();
  g.lineWidth = 6.5;
  g.strokeStyle = C.ink;
  g.stroke();

  const lampY = [-136, 0, 136];
  const lampColors = [C.red, '#FFD728', '#5AD642'];
  for (let i = 0; i < 3; i++) {
    const ly = lampY[i];
    // Side visors
    g.beginPath();
    g.moveTo(-92, ly - 48);
    g.lineTo(-124, ly - 32);
    g.lineTo(-116, ly + 22);
    g.lineTo(-92, ly + 10);
    g.closePath();
    g.fillStyle = '#E5B410';
    g.fill();
    g.lineWidth = 5;
    g.strokeStyle = C.ink;
    g.stroke();

    // Lamp frame
    g.strokeStyle = C.ink;
    g.lineWidth = 4.5;
    g.strokeRect(-72, ly - 58, 144, 116);

    // Glowing circle
    g.beginPath();
    g.arc(0, ly, 48, 0, Math.PI * 2);
    g.fillStyle = lampColors[i];
    g.fill();
    g.lineWidth = 5;
    g.strokeStyle = C.ink;
    g.stroke();
  }
  // Bold drawn Thumbs-Up inside bottom green lamp (exact signature icon from #08!)
  g.save();
  g.translate(0, 136);
  g.strokeStyle = C.ink;
  g.fillStyle = '#B7FF8E';
  g.lineWidth = 4.5;
  g.lineJoin = 'round';
  g.beginPath();
  g.roundRect(-24, -6, 14, 28, 4);
  g.fill(); g.stroke();
  g.beginPath();
  g.moveTo(-10, -4);
  g.lineTo(-2, -26);
  g.quadraticCurveTo(6, -28, 7, -18);
  g.lineTo(5, -6);
  g.lineTo(22, -6);
  g.quadraticCurveTo(28, -4, 26, 4);
  g.lineTo(22, 20);
  g.quadraticCurveTo(20, 24, 12, 24);
  g.lineTo(-10, 22);
  g.closePath();
  g.fill(); g.stroke();
  g.restore();
  g.restore();

  // 6. BOTTOM-RIGHT: Red-bordered White Warning Triangle ("10X SPEED" + lightning, matching #08!)
  g.save();
  g.translate(718, 840);
  g.rotate(0.05);
  g.beginPath();
  g.moveTo(0, -188);
  g.lineTo(188, 148);
  g.lineTo(-188, 148);
  g.closePath();
  g.lineJoin = 'round';
  g.fillStyle = C.white;
  g.fill();
  g.lineWidth = 24;
  g.strokeStyle = C.red;
  g.stroke();
  g.lineWidth = 6;
  g.strokeStyle = C.ink;
  g.stroke();
  // Bold graphic lightning & "10X" inside triangle
  g.fillStyle = C.ink;
  g.beginPath();
  g.moveTo(12, -96);
  g.lineTo(-34, -8);
  g.lineTo(4, -8);
  g.lineTo(-18, 64);
  g.lineTo(44, -28);
  g.lineTo(4, -28);
  g.closePath();
  g.fill();
  g.font = '900 42px "ArchivoVar", "Arial Black", sans-serif';
  g.textAlign = 'center';
  g.fillText(isC2 ? 'MAX TPS' : '10X FAST', 0, 116);
  g.restore();

  // Micro footer credit at bottom of pole (matching #08 "all made by lawk")
  g.save();
  g.font = '800 26px "ArchivoVar", sans-serif';
  g.textAlign = 'center';
  g.lineWidth = 6;
  g.strokeStyle = C.ink;
  g.strokeText('all made by optimum', poleX, H - 54);
  g.fillStyle = C.white;
  g.fillText('all made by optimum', poleX, H - 54);
  g.restore();

  g.restore();
}

// Continuous vertical camera pan from Rubik's Cube (top) down the pole onto Street-Sign Totem (bottom)
function renderPolePanTransition(g, panProgress, rubikEndT, totemStartT, cycle = 1) {
  const easeP = easeInOutCubic(panProgress);
  const offset = easeP * H;

  // Render Rubik onto scratch
  renderRubikStage(sctx, rubikEndT, cycle);
  // Render Street-Sign Totem onto scratch2
  drawStreetSignTotem(sctx2, totemStartT, cycle);

  g.drawImage(scratch, 0, -offset);
  g.drawImage(scratch2, 0, H - offset);

  // Continuous bridging beige sign pole spanning right across the seam!
  const poleX = W * 0.50;
  const poleW = 58;
  g.save();
  g.fillStyle = C.pole;
  g.fillRect(poleX - poleW / 2, H - offset - 320, poleW, 380);
  g.fillStyle = C.poleLight;
  g.fillRect(poleX - poleW / 2 + 5, H - offset - 320, 14, 380);
  g.fillStyle = C.poleDark;
  g.fillRect(poleX + poleW / 2 - 14, H - offset - 320, 14, 380);
  g.strokeStyle = C.ink;
  g.lineWidth = 5;
  g.strokeRect(poleX - poleW / 2, H - offset - 320, poleW, 380);
  g.restore();
}

// ---------------------------------------------------------------------------
// BAR 4 & BAR 8: 3-BAND CURTAIN WIPE -> WINDOWS XP BLISS + 3 STACKED CARDS
// ---------------------------------------------------------------------------
function renderBlissScene(g, localT, cycle = 1) {
  const isC2 = cycle === 2;
  const kp = beatPulse(localT, 0.14);

  // Sunlit Windows XP Bliss hill + sky backdrop with gentle camera roll & push-in
  const roll = Math.sin(localT * 1.9 + cycle) * 0.032;
  const bgScale = 1.14 + localT * 0.04 + kp * 0.02;
  g.save();
  g.translate(W / 2, H / 2);
  g.rotate(roll);
  g.scale(bgScale, bgScale);
  if (IMGS.bliss) {
    g.drawImage(IMGS.bliss, -W / 2, -H / 2, W, H);
  } else {
    const grad = g.createLinearGradient(0, -H / 2, 0, H / 2);
    grad.addColorStop(0, '#1D5FD6');
    grad.addColorStop(0.66, '#87C1FA');
    grad.addColorStop(0.67, '#4FA528');
    grad.addColorStop(1, '#2D6B14');
    g.fillStyle = grad;
    g.fillRect(-W / 2, -H / 2, W, H);
  }
  g.restore();

  // Squad Cameo peeking cleanly behind/above the stacked cards (zero text obstruction!)
  const heroPop = easeOutBack(norm(localT, 0.36, 0.66), 1.65);
  const bob = Math.sin(localT * 11) * 7;
  if (!isC2) {
    // Cycle 1: Soros Peace Sticker (soros_peace_sticker) peeking cheerfully above top-left!
    drawSpriteCentered(g, STICKERS.sorosPeace, 212, lerp(390, 212, heroPop) + bob, 320, -0.09, false, clamp(heroPop * 1.4));
  } else {
    // Cycle 2: NEW Flash Neo-Pop Zine Spray Can (flash_new_zine) cheering above top-right!
    drawSpriteCentered(g, STICKERS.flashZine, 858, lerp(390, 216, heroPop) + bob, 340, 0.08, false, clamp(heroPop * 1.4));
  }

  // 3 Stacked Tilted Kinetic Cards popping sequentially on exact beats (generous padding, zero sticker-text collision!)
  const cards = !isC2
    ? [
        { t0: 0.04, text: 'OPTIMUM', bg: '#FFFFFF', fg: C.green, y: 405, w: 760, h: 162, rot: -0.042, icon: 'x' },
        { t0: 0.36, text: 'NO LIMITS', bg: '#FFFFFF', fg: '#141418', y: 584, w: 750, h: 162, rot: 0.025, icon: 'bulb' },
        { t0: 0.68, text: 'PURE SPEED', bg: C.green, fg: '#FFFFFF', y: 764, w: 790, h: 174, rot: -0.018, icon: 'bang' },
      ]
    : [
        { t0: 0.02, text: 'BUILT FOR', bg: '#FFFFFF', fg: C.green, y: 405, w: 760, h: 162, rot: -0.038, icon: 'x' },
        { t0: 0.28, text: 'THE FUTURE', bg: '#FFFFFF', fg: '#141418', y: 584, w: 790, h: 162, rot: 0.026, icon: 'bulb' },
        { t0: 0.56, text: 'OPTIMUM', bg: C.green, fg: '#FFFFFF', y: 764, w: 760, h: 174, rot: -0.018, icon: 'bang' },
      ];

  for (const card of cards) {
    if (localT < card.t0) continue;
    const cp = easeOutBack(norm(localT, card.t0, card.t0 + 0.22), 1.6);
    const sc = lerp(0.55, 1.0, cp) * (1 + kp * 0.03);
    const slideX = lerp(card.rot > 0 ? 120 : -120, 0, easeOutQuart(norm(localT, card.t0, card.t0 + 0.20)));

    g.save();
    g.translate(W / 2 + slideX, card.y);
    g.rotate(card.rot + Math.sin(localT * 6 + card.y) * 0.008);
    g.scale(sc, sc);

    // Crisp drop shadow
    g.fillStyle = 'rgba(15, 22, 18, 0.26)';
    g.fillRect(-card.w / 2 + 10, -card.h / 2 + 12, card.w, card.h);

    // Card plate
    g.fillStyle = card.bg;
    g.fillRect(-card.w / 2, -card.h / 2, card.w, card.h);

    // Bold uppercase typography (sized cleanly with generous margin from outer stickers!)
    g.font = '900 94px "ArchivoVar", "Arial Black", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = card.fg;
    g.fillText(card.text, 0, 4);

    // Retro pixel stickers docked cleanly on OUTER card corners (zero overlap with text!)
    if (card.icon === 'x') {
      drawPixelCloseX(g, card.w / 2 + 2, -card.h / 2 - 2, 58, 0.08);
    } else if (card.icon === 'bulb') {
      drawPixelLightbulb(g, -card.w / 2 - 18, card.h / 2 - 18, 1.24, -0.24);
    } else if (card.icon === 'bang') {
      drawPixelWarningBang(g, card.w / 2 + 14, -card.h / 2 + 16, 1.18, 0.16);
    }
    g.restore();
  }

  // Subtle white Optimum wordmark in top sky corner (clean brand reinforcement)
  if (IMGS.wordmarkWhite) {
    drawSpriteCentered(g, IMGS.wordmarkWhite, isC2 ? 235 : 835, 108, 48, 0, false, 0.92);
  }
}

// 3-Band Horizontal Curtain Wipe (Signal Red TOP / Pure White MID / Mustard Yellow BOTTOM — exact #09 & t=5.34s!)
function renderCurtainWipe(g, p, prevDrawFn, nextDrawFn) {
  const easeP = easeInOutCubic(p);
  if (easeP < 0.50) {
    prevDrawFn(g);
  } else {
    nextDrawFn(g);
  }
  const bandH = 440;
  const totalH = bandH * 3;
  const startY = lerp(H, -totalH, easeP);
  const colors = [C.red, C.white, C.mustard];
  for (let i = 0; i < 3; i++) {
    g.fillStyle = colors[i];
    g.fillRect(0, startY + i * bandH, W, bandH + 4);
  }
}

// Rotational Whip-Zoom + Radial Multi-Tap Blur Exit (exact 6.80-6.92s & 13.64-13.76s!)
function applyWhipZoomOut(g, p) {
  const ep = easeInQuart(p);
  sctx.clearRect(0, 0, W, H);
  sctx.drawImage(stage, 0, 0);

  g.fillStyle = '#0D0E12';
  g.fillRect(0, 0, W, H);

  const taps = 7;
  for (let i = 0; i < taps; i++) {
    const f = i / (taps - 1);
    const sc = 1 + ep * (1.85 + f * 1.15);
    const rot = ep * (0.42 + f * 0.28);
    g.save();
    g.globalAlpha = (1 / taps) * 1.65 * (1 - ep * 0.35);
    g.translate(W / 2, H / 2);
    g.rotate(rot);
    g.scale(sc, sc);
    g.drawImage(scratch, -W / 2, -H / 2);
    g.restore();
  }
}

// ---------------------------------------------------------------------------
// BAR 5 (6.92 - 8.88s): DARK CHARCOAL + 4 UNO RIBBONS + 3D UNO WILD & REVERSE
// ---------------------------------------------------------------------------
function drawUnoRibbons(g, localT, monochrome = false) {
  const cols = monochrome
    ? ['#505258', '#6B6E75', '#8C9098', '#3F4147']
    : [C.red, C.blue, C.yellow, C.green];
  const baseY = 580;
  const bandH = 88;

  for (let i = 0; i < 4; i++) {
    g.save();
    g.beginPath();
    const y0 = baseY + i * (bandH + 4);
    const amp = 46 + i * 6;
    const phase = localT * 3.4 - i * 0.35;
    g.moveTo(-40, y0 + Math.sin(phase) * amp);
    for (let x = 0; x <= W + 80; x += 60) {
      const nx = x / W;
      // Sweeping diagonal rise on right side matching storyboard #7 & #14!
      const curveLift = Math.pow(nx, 2.3) * -290;
      const wave = Math.sin(nx * 4.2 + phase) * amp;
      g.lineTo(x, y0 + curveLift + wave);
    }
    for (let x = W + 80; x >= -40; x -= 60) {
      const nx = x / W;
      const curveLift = Math.pow(nx, 2.3) * -290;
      const wave = Math.sin(nx * 4.2 + phase) * amp;
      g.lineTo(x, y0 + bandH + curveLift + wave);
    }
    g.closePath();
    g.fillStyle = cols[i];
    g.fill();
    g.lineWidth = 4;
    g.strokeStyle = 'rgba(18,18,22,0.75)';
    g.stroke();
    g.restore();
  }
}

function renderBar5(g, t) {
  const localT = t - 6.92;
  const kp = kickPulse(t, 0.12);
  const isReverse = t >= 8.38;
  const monoFlash = t >= 8.36 && t < 8.43;

  // Dark charcoal checkerboard + sweeping 4 curved UNO ribbons
  drawCharcoalCheckerboard(g, 64, localT * 32, localT * 18);
  drawUnoRibbons(g, localT, monoFlash);

  if (!isReverse) {
    // 6.92 - 8.38s: 3D Spinning UNO Wild Card Stack + Optimum Mascot Leap + Flash Sprint Dash!
    const pIn = easeOutBack(norm(localT, 0.0, 0.42), 1.35);
    const secondPhase = t >= 7.72;

    // Swap front texture cleanly at midpoint beat (7.72s) for rhythmic OPT/IMUM -> OPT/RLNC/SPEED punch!
    wildFrontMesh.material[4].map = secondPhase ? wildTex2 : wildTex1;

    unoWildGroup.visible = true;
    unoReverseGroup.visible = false;

    const rotY = lerp(-1.35, -0.16, pIn) + Math.sin(localT * 2.8) * 0.22;
    const rotX = lerp(0.24, -0.05, pIn) + Math.cos(localT * 2.4) * 0.07;
    const rotZ = 0.10 + Math.sin(localT * 3.1) * 0.07;
    const sc = lerp(0.64, 1.04, pIn) * (1 + kp * 0.05);

    unoWildGroup.rotation.set(rotX, rotY, rotZ);
    unoWildGroup.scale.setScalar(sc);
    wildBackMesh.position.set(0.68 + Math.sin(localT * 5) * 0.14, -0.16, -0.35);

    renderer.clear();
    renderer.render(unoScene, camera3D);
    g.drawImage(glCanvas, 0, 0);

    // Optimum Mascot (Pose #3: opt_leap_kick) bursting cleanly from upper-left without covering text!
    const mPop = easeOutBack(norm(localT, 0.24, 0.56), 1.6);
    drawSpriteCentered(
      g, STICKERS.optLeap,
      lerp(220, 168, mPop), lerp(440, 212, mPop) + Math.sin(localT * 12) * 8,
      325 * clamp(mPop, 0.1, 1.08), -0.14 + Math.sin(localT * 7) * 0.05, false, clamp(mPop * 1.4)
    );

    // NEW Flash Cyber-Streetwear Lightning Dash (flash_new_cyber) streaking across lower-right ribbon cleanly!
    const fPop = easeOutBack(norm(localT, 0.46, 0.78), 1.5);
    drawSpriteCentered(
      g, STICKERS.flashCyber,
      lerp(W + 180, 886, fPop), lerp(960, 864, fPop) - Math.sin(localT * 11) * 7,
      330 * clamp(fPop, 0.1, 1.06), 0.08, false, clamp(fPop * 1.4)
    );
  } else {
    // 8.38 - 8.88s: 3D Crimson-Red UNO Reverse Card Spin-Flip (compact framing so all 4 rounded corners stay inside 1080p!)
    const rp = norm(t, 8.38, 8.88);
    unoWildGroup.visible = false;
    unoReverseGroup.visible = true;

    const spinY = lerp(-1.15, 1.35, easeInOutCubic(rp));
    const spinZ = lerp(-0.14, 0.12, rp);
    const sc = lerp(0.80, 0.94, Math.sin(rp * Math.PI)) * (1 + kp * 0.045);

    unoReverseGroup.rotation.set(0.05, spinY, spinZ);
    unoReverseGroup.scale.setScalar(sc);

    renderer.clear();
    renderer.render(unoScene, camera3D);
    g.drawImage(glCanvas, 0, 0);

    // 1-frame crisp white flash right at switch (8.38s)
    if (t < 8.42) {
      g.fillStyle = 'rgba(255,255,255,0.65)';
      g.fillRect(0, 0, W, H);
    }
  }
}

// ---------------------------------------------------------------------------
// TAIL (13.76 - 15.31s): BLACK BREATH -> 1-BEAT OPTIMUM LOGO STING -> BLACK
// ---------------------------------------------------------------------------
function renderEndingSting(g, t) {
  // 13.76 - 14.037s: Crisp pure black hold before final downbeat
  if (t < 14.037) {
    g.fillStyle = '#000000';
    g.fillRect(0, 0, W, H);
    return;
  }

  // 14.895 - 15.31s: Hard beat-cut back to pure black as audio fades cleanly
  if (t >= 14.895) {
    g.fillStyle = '#000000';
    g.fillRect(0, 0, W, H);
    return;
  }

  // Exact 1-beat sting punch on downbeat 14.0374s!
  const st = t - 14.0374;
  const flashIn = st < 0.045;
  const pop = easeOutBack(norm(st, 0.0, 0.24), 1.55);
  const fadeOut = 1 - easeInQuart(norm(t, 14.74, 14.895));

  // Obsidian studio backdrop with faint architectural grid
  drawGraphGrid(g, '#0B0C10', 'rgba(255,255,255,0.06)', 135, 0, 0, 2);

  // Pop-brutalist color accent bars framing top & bottom corners (recalls the full 8-bar palette!)
  g.save();
  g.globalAlpha = fadeOut;
  const barW = 140 * clamp(pop);
  g.fillStyle = C.purple; g.fillRect(72, 72, barW, 10);
  g.fillStyle = C.orange; g.fillRect(72 + barW + 12, 72, barW * 0.55, 10);
  g.fillStyle = C.lime; g.fillRect(W - 72 - barW, H - 82, barW, 10);
  g.fillStyle = C.yellow; g.fillRect(W - 72 - barW * 1.6 - 12, H - 82, barW * 0.55, 10);

  // Subtle corner registration brackets
  g.strokeStyle = 'rgba(255,255,255,0.35)';
  g.lineWidth = 3;
  const m = 64;
  const bLen = 28;
  g.beginPath();
  g.moveTo(m, m + bLen); g.lineTo(m, m); g.lineTo(m + bLen, m);
  g.moveTo(W - m - bLen, m); g.lineTo(W - m, m); g.lineTo(W - m, m + bLen);
  g.moveTo(m, H - m - bLen); g.lineTo(m, H - m); g.lineTo(m + bLen, H - m);
  g.moveTo(W - m - bLen, H - m); g.lineTo(W - m, H - m); g.lineTo(W - m, H - m - bLen);
  g.stroke();

  // Center 3D Metallic Optimum ∞ Peanut Mark + Official Optimum Wordmark!
  const sc = lerp(0.68, 1.0, pop);
  g.translate(W / 2, H / 2);
  g.scale(sc, sc);

  // Soft purple/amber radial glow behind logo
  const rg = g.createRadialGradient(0, -40, 20, 0, -20, 340);
  rg.addColorStop(0, 'rgba(176, 98, 244, 0.28)');
  rg.addColorStop(0.55, 'rgba(232, 138, 36, 0.10)');
  rg.addColorStop(1, 'rgba(0, 0, 0, 0)');
  g.fillStyle = rg;
  g.fillRect(-380, -380, 760, 760);

  if (IMGS.logo3d) {
    drawSpriteCentered(g, IMGS.logo3d, 0, -118, 206, Math.sin(st * 4) * 0.02, false, 1);
  }
  if (IMGS.wordmarkWhite) {
    drawSpriteCentered(g, IMGS.wordmarkWhite, 0, 92, 152, 0, false, 1);
  }

  // Crisp mono tagline pill
  g.font = '800 28px "ArchivoVar", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = 'rgba(244, 239, 234, 0.82)';
  g.fillText('SPEED OF LIGHT · MEMORY LAYER', 0, 224);
  g.restore();

  if (flashIn) {
    g.fillStyle = st < 0.022 ? C.purple : '#FFFFFF';
    g.fillRect(0, 0, W, H);
  }
}

// ---------------------------------------------------------------------------
// MASTER TIMELINE ROUTER (Exact 8-Bar Forensic Timing of ref_original.mp4)
// ---------------------------------------------------------------------------
function renderAtTime(t) {
  t = clamp(t, 0, 15.35);
  ctx.save();

  if (t < 1.96) {
    // Bar 1: 3D Extruded Wordmark Opener
    renderBar1(ctx, t);
  } else if (t < 2.04) {
    // Dark Inverted 3D Grid Flash
    renderDarkGridFlash(ctx, norm(t, 1.96, 2.04), false);
  } else if (t < 3.40) {
    // Bar 2: Cycle 1 Rubik's Cube + Cream Grid + Pixel Bubbles
    renderRubikStage(ctx, t - 2.04, 1);
  } else if (t < 3.68) {
    // Snappy Continuous Vertical Pole-Pan Transition (Rubik -> Street-Sign Totem, arrives by 3.68s exact!)
    renderPolePanTransition(ctx, norm(t, 3.40, 3.68), 1.36 + (t - 3.40) * 0.4, (t - 3.40), 1);
  } else if (t < 5.22) {
    // Bar 3: Cycle 1 Mustard-Yellow Street-Sign Totem
    drawStreetSignTotem(ctx, t - 3.40, 1);
  } else if (t < 5.46) {
    // 3-Band Horizontal Curtain Wipe (Totem -> Bliss, Red/White/Yellow exact at 5.34s!)
    renderCurtainWipe(
      ctx,
      norm(t, 5.22, 5.46),
      (g) => drawStreetSignTotem(g, 1.82, 1),
      (g) => renderBlissScene(g, 0.02, 1)
    );
  } else if (t < 6.92) {
    // Bar 4: Cycle 1 Bliss Stacked Cards + Whip-Zoom Blur Exit
    renderBlissScene(ctx, t - 5.46, 1);
    if (t >= 6.76) {
      applyWhipZoomOut(ctx, norm(t, 6.76, 6.92));
    }
  } else if (t < 8.88) {
    // Bar 5: Dark Charcoal 4-Ribbon + 3D Spinning UNO Wild & Reverse Cards
    renderBar5(ctx, t);
  } else if (t < 8.96) {
    // Cycle 2 Dark Inverted 3D Grid Flash
    renderDarkGridFlash(ctx, norm(t, 8.88, 8.96), true);
  } else if (t < 10.28) {
    // Bar 6: Cycle 2 Rubik's Cube Callback
    renderRubikStage(ctx, t - 8.96, 2);
  } else if (t < 10.56) {
    // Cycle 2 Snappy Continuous Vertical Pole-Pan Transition (arrives cleanly by 10.56s!)
    renderPolePanTransition(ctx, norm(t, 10.28, 10.56), 1.32 + (t - 10.28) * 0.4, (t - 10.28), 2);
  } else if (t < 12.20) {
    // Bar 7: Cycle 2 Mustard-Yellow Street-Sign Totem + Punch Zoom
    drawStreetSignTotem(ctx, t - 10.28, 2);
  } else if (t < 12.42) {
    // Cycle 2 3-Band Curtain Wipe (Totem -> Bliss)
    renderCurtainWipe(
      ctx,
      norm(t, 12.20, 12.42),
      (g) => drawStreetSignTotem(g, 1.92, 2),
      (g) => renderBlissScene(g, 0.02, 2)
    );
  } else if (t < 13.76) {
    // Bar 8: Cycle 2 Bliss Stacked Cards Climax + Rotational Whip-Zoom Exit
    renderBlissScene(ctx, t - 12.42, 2);
    if (t >= 13.60) {
      applyWhipZoomOut(ctx, norm(t, 13.60, 13.76));
    }
  } else {
    // Tail: Black Breath -> 1-Beat Optimum Logo Sting (14.0374s) -> Black Resolve
    renderEndingSting(ctx, t);
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// BOOTSTRAP & READY SIGNAL
// ---------------------------------------------------------------------------
async function init() {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }
  const entries = Object.entries(ASSET_FILES);
  await Promise.all(
    entries.map(async ([k, src]) => {
      try {
        IMGS[k] = await loadImage(src);
      } catch (err) {
        console.warn('Optional image failed:', k, src, err.message);
      }
    })
  );

  // Pre-bake pop-brutalist die-cut sticker borders for all unique character poses!
  const charKeys = [
    'optDj', 'optKatana', 'optLeap',
    'sorosPopart', 'sorosPeace', 'sorosSpin', 'sorosComic',
    'flashPunk', 'flashCyber', 'flashZine',
    'sundaySkate', 'sundayDj', 'sundayStride',
  ];
  for (const k of charKeys) {
    if (IMGS[k]) {
      // Already-outlined sticker/cel-comic assets get a crisp medium die-cut white+ink border!
      const alreadySticker = (k === 'optLeap' || k === 'optKatana' || k === 'sorosPeace' || k === 'sorosPopart');
      const alreadyCelInk = (k === 'sundaySkate' || k === 'sundayDj' || k === 'flashCyber' || k === 'flashZine' || k === 'sorosComic');
      STICKERS[k] = buildStickerCanvas(
        IMGS[k],
        alreadySticker ? 4 : (alreadyCelInk ? 10 : 13),
        alreadyCelInk ? 5 : 6,
        640
      );
    }
  }

  buildRubikCube();
  buildUnoCards();

  window.renderAtTime = renderAtTime;
  window.__READY__ = true;
  renderAtTime(1.45);
}

init();
