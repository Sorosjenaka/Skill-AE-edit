import * as THREE from './three.module.js';

// ---------- Shared Cartoon Cel Gradient (2-band bright, zero muddy grey!) ----------
let _toonGrad = null;
export function getToonGradient() {
  if (!_toonGrad) {
    // Soft bright 3-level ramp: shadow=208, mid=238, lit=255 -> crisp cartoon warmth!
    const data = new Uint8Array([208, 208, 208, 255, 238, 238, 238, 255, 255, 255, 255, 255]);
    _toonGrad = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
    _toonGrad.minFilter = THREE.NearestFilter;
    _toonGrad.magFilter = THREE.NearestFilter;
    _toonGrad.needsUpdate = true;
  }
  return _toonGrad;
}

export function makeCelMat(hex, map = null, emissiveBoost = 0.08) {
  const opts = {
    color: map ? 0xffffff : hex,
    gradientMap: getToonGradient(),
  };
  if (map) opts.map = map;
  if (emissiveBoost > 0 && !map) {
    opts.emissive = new THREE.Color(hex);
    opts.emissiveIntensity = emissiveBoost;
  }
  return new THREE.MeshToonMaterial(opts);
}

const OUTLINE_CACHE = {};
export function getOutlineMat(hex = 0x16121c) {
  if (!OUTLINE_CACHE[hex]) {
    OUTLINE_CACHE[hex] = new THREE.MeshBasicMaterial({
      color: hex,
      side: THREE.BackSide,
    });
  }
  return OUTLINE_CACHE[hex];
}

export function addOutline(mesh, sx = 1.055, sy = null, sz = null, hex = 0x16121c) {
  const ol = new THREE.Mesh(mesh.geometry, getOutlineMat(hex));
  ol.scale.set(sx, sy !== null ? sy : sx, sz !== null ? sz : sx);
  ol.castShadow = false;
  ol.receiveShadow = false;
  mesh.add(ol);
  return ol;
}

export function makeFlatCanvasTex(w, h, drawFn) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function makeSuitTexture(coatHex, tieHex, pocketSq = true, buttons = true) {
  return makeFlatCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = coatHex;
    ctx.fillRect(0, 0, w, h);
    // Clean subtle cel side tone
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.fillRect(0, 0, w * 0.20, h);
    ctx.fillRect(w * 0.80, 0, w * 0.20, h);
    const cx = w * 0.5;
    // Crisp white shirt V-collar
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(cx - 24, 24);
    ctx.lineTo(cx + 24, 24);
    ctx.lineTo(cx, 108);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#16121C';
    ctx.lineWidth = 4;
    ctx.stroke();
    // Crisp necktie
    ctx.fillStyle = tieHex;
    ctx.beginPath();
    ctx.moveTo(cx - 8, 28);
    ctx.lineTo(cx + 8, 28);
    ctx.lineTo(cx + 10, 104);
    ctx.lineTo(cx, 120);
    ctx.lineTo(cx - 10, 104);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.stroke();
    // White round lapel badge / pocket square (matching original Lustig!)
    if (pocketSq) {
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(cx - 34, 88, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 3.5;
      ctx.stroke();
    }
    if (buttons) {
      ctx.fillStyle = '#16121C';
      ctx.beginPath();
      ctx.arc(cx, 148, 5, 0, Math.PI * 2);
      ctx.arc(cx, 180, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

// ---------- Authentic Reference Cartoon FaceSheet (Solid Black Oval Dots + Clean Lids!) ----------
class FaceSheet {
  constructor(hasMustache = false, mustacheStyle = 'thin') {
    this.hasMustache = hasMustache;
    this.mustacheStyle = mustacheStyle;
    this.canvas = document.createElement('canvas');
    this.canvas.width = 512;
    this.canvas.height = 512;
    this.ctx = this.canvas.getContext('2d');
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.lastKey = '';
    this.draw({ expr: 'smug', blink: 0, lookX: 0, lookY: 0, blush: false });
  }

  draw({ expr = 'smug', blink = 0, lookX = 0, lookY = 0, blush = false }) {
    const key = `${expr}|${Math.round(blink * 10)}|${Math.round(lookX * 8)}|${Math.round(lookY * 8)}|${blush ? 1 : 0}|${this.hasMustache ? this.mustacheStyle : 0}`;
    if (key === this.lastKey) return;
    this.lastKey = key;

    const ctx = this.ctx;
    ctx.clearRect(0, 0, 512, 512);
    const lx = lookX * 14;
    const ly = lookY * 12;
    const eY = 236;
    const eLX = 196;
    const eRX = 316;
    const mY = 326;

    // Rosy oval blush cheeks (matching shot-010!)
    if (blush || expr === 'blush_shrug' || expr === 'cheek_rub') {
      ctx.fillStyle = 'rgba(242, 92, 118, 0.52)';
      ctx.beginPath();
      ctx.ellipse(144, 286, 36, 17, 0, 0, Math.PI * 2);
      ctx.ellipse(368, 286, 36, 17, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Eyebrows (clean crisp ink strokes)
    ctx.strokeStyle = '#16121C';
    ctx.lineCap = 'round';
    ctx.lineWidth = expr === 'shush' || expr === 'smug' || expr === 'grumpy' ? 14 : 11;
    const drawBrow = (cx, side) => {
      if (expr === 'happy_open' || expr === 'neutral') return; // Clean open cartoon forehead
      ctx.beginPath();
      let y1 = eY - 54, y2 = eY - 54;
      if (expr === 'smug' || expr === 'wink') {
        y1 = side < 0 ? eY - 62 : eY - 46;
        y2 = side < 0 ? eY - 46 : eY - 68;
      } else if (expr === 'shush' || expr === 'grumpy') {
        y1 = side < 0 ? eY - 58 : eY - 34;
        y2 = side < 0 ? eY - 34 : eY - 58;
      } else if (expr === 'sweat_embarrassed' || expr === 'blush_shrug' || expr === 'cheek_rub') {
        y1 = side < 0 ? eY - 40 : eY - 58;
        y2 = side < 0 ? eY - 58 : eY - 40;
      } else if (expr === 'shock') {
        y1 = eY - 76; y2 = eY - 76;
      } else if (expr === 'reading') {
        y1 = eY - 44; y2 = eY - 44;
      }
      ctx.moveTo(cx - 32, y1);
      ctx.quadraticCurveTo(cx, (y1 + y2) * 0.5 - 4, cx + 32, y2);
      ctx.stroke();
    };
    drawBrow(eLX, -1);
    drawBrow(eRX, 1);

    // Eyes — matching reference strips 100%!
    const drawEye = (cx, side) => {
      if (expr === 'wink' && side < 0) {
        ctx.strokeStyle = '#16121C';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, eY + 8, 26, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();
        return;
      }
      if (blink > 0.72 || expr === 'sweat_embarrassed') {
        ctx.strokeStyle = '#16121C';
        ctx.lineWidth = 13;
        ctx.beginPath();
        ctx.moveTo(cx - 26, eY);
        ctx.lineTo(cx + 26, eY);
        ctx.stroke();
        return;
      }
      if (expr === 'grin') {
        ctx.strokeStyle = '#16121C';
        ctx.lineWidth = 13;
        ctx.beginPath();
        ctx.arc(cx, eY + 12, 26, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();
        return;
      }
      if (expr === 'shock') {
        // Big white cartoon shock eyeballs (matching shot-005 panel 3!)
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#16121C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.ellipse(cx, eY, 34, 38, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#16121C';
        ctx.beginPath();
        ctx.arc(cx + lx * 0.5, eY + ly * 0.5, 11, 0, Math.PI * 2);
        ctx.fill();
        return;
      }
      if (expr === 'smug' || expr === 'shush' || expr === 'reading' || expr === 'grumpy') {
        // Half-lidded dark solid half-moons under crisp straight top lid (matching shot-002 & shot-007!)
        const rx = 24;
        const ry = 20 * (1 - blink * 0.8);
        ctx.fillStyle = '#16121C';
        ctx.beginPath();
        ctx.arc(cx + lx * 0.5, eY + 2 + ly * 0.4, rx * 0.78, 0, Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#16121C';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(cx - rx - 6, eY + 2 + ly * 0.4);
        ctx.lineTo(cx + rx + 6, eY + 2 + ly * 0.4);
        ctx.stroke();
        return;
      }
      // Clean solid dark oval cartoon dot eyes (matching shot-008 panel 3, shot-009, shot-010 panel 3!)
      const rx = 14;
      const ry = 24 * (1 - blink * 0.85);
      ctx.fillStyle = '#16121C';
      ctx.beginPath();
      ctx.ellipse(cx + lx * 0.6, eY + ly * 0.6, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    };
    drawEye(eLX, -1);
    drawEye(eRX, 1);

    // Mustache (Lustig thin sleek mustache / Buyer brown flat mustache)
    if (this.hasMustache) {
      if (this.mustacheStyle === 'brown_flat') {
        ctx.fillStyle = '#523426';
        ctx.beginPath();
        ctx.moveTo(256 - 44, mY - 22);
        ctx.lineTo(256 + 44, mY - 22);
        ctx.lineTo(256 + 26, mY - 10);
        ctx.lineTo(256 - 26, mY - 10);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.strokeStyle = '#16121C';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(256 - 40, mY - 22);
        ctx.quadraticCurveTo(256 - 14, mY - 34, 256, mY - 22);
        ctx.quadraticCurveTo(256 + 14, mY - 34, 256 + 40, mY - 22);
        ctx.stroke();
      }
    }

    // Mouth
    ctx.strokeStyle = '#16121C';
    ctx.lineCap = 'round';
    ctx.lineWidth = 11;
    if (expr === 'smug' || expr === 'wink') {
      ctx.beginPath();
      ctx.moveTo(226, mY + 2);
      ctx.quadraticCurveTo(260, mY + 18, 290, mY - 4);
      ctx.stroke();
    } else if (expr === 'grin' || expr === 'happy_open' || expr === 'pitch') {
      // Wide cartoon smile with white top teeth + maroon mouth interior (matching shot-008!)
      ctx.fillStyle = '#6E2230';
      ctx.beginPath();
      ctx.moveTo(212, mY - 8);
      ctx.quadraticCurveTo(256, mY - 2, 300, mY - 8);
      ctx.quadraticCurveTo(294, mY + 38, 256, mY + 38);
      ctx.quadraticCurveTo(218, mY + 38, 212, mY - 8);
      ctx.closePath();
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(208, mY - 10, 96, 18);
      ctx.restore();
      ctx.lineWidth = 10;
      ctx.stroke();
    } else if (expr === 'shush') {
      // Small pursed mouth behind finger
      ctx.beginPath();
      ctx.moveTo(240, mY + 2);
      ctx.lineTo(272, mY + 2);
      ctx.stroke();
    } else if (expr === 'shock') {
      ctx.fillStyle = '#681E2B';
      ctx.beginPath();
      ctx.ellipse(256, mY + 12, 20, 26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (expr === 'grumpy') {
      ctx.beginPath();
      ctx.arc(256, mY + 28, 30, Math.PI * 1.18, Math.PI * 1.82);
      ctx.stroke();
    } else if (expr === 'sweat_embarrassed' || expr === 'blush_shrug' || expr === 'cheek_rub') {
      // Exact wavy anxious mouth!
      ctx.beginPath();
      ctx.moveTo(216, mY + 10);
      ctx.quadraticCurveTo(230, mY - 4, 244, mY + 10);
      ctx.quadraticCurveTo(258, mY + 22, 272, mY + 10);
      ctx.quadraticCurveTo(286, mY - 4, 300, mY + 10);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(228, mY + 6);
      ctx.lineTo(284, mY + 6);
      ctx.stroke();
    }

    this.texture.needsUpdate = true;
  }
}

// ---------- Smooth Curved 3D Bezier Limb (Zero rigid joints, zero detached props!) ----------
function createBendyLimb(radius = 0.025, colorHex = 0x16121c, hasBall = true, ballRadius = 0.044) {
  const group = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color: colorHex });
  const p0 = new THREE.Vector3(0, 0, 0);
  const p1 = new THREE.Vector3(0, -0.22, 0.02);
  const p2 = new THREE.Vector3(0, -0.44, 0.04);
  const curve = new THREE.QuadraticBezierCurve3(p0, p1, p2);
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, radius, 8, false), mat);
  group.add(tube);

  const endGroup = new THREE.Group();
  endGroup.position.copy(p2);
  if (hasBall) {
    const ball = new THREE.Mesh(new THREE.SphereGeometry(ballRadius, 12, 10), mat);
    endGroup.add(ball);
  }
  group.add(endGroup);

  function update(start, ctrl, end) {
    p0.set(start[0], start[1], start[2]);
    p1.set(ctrl[0], ctrl[1], ctrl[2]);
    p2.set(end[0], end[1], end[2]);
    const newGeo = new THREE.TubeGeometry(curve, 12, radius, 8, false);
    tube.geometry.dispose();
    tube.geometry = newGeo;
    endGroup.position.copy(p2);
  }

  return { group, endGroup, update };
}

export function createStickman({
  coatHex = '#1C2446',
  tieHex = '#D3222A',
  hatType = 'tophat',
  hatHex = '#181824',
  hatBandHex = '#A82028',
  hasMustache = false,
  mustacheStyle = 'thin',
  pocketSq = true,
  scale = 1.0,
} = {}) {
  const root = new THREE.Group();
  root.scale.setScalar(scale);

  // Soft ground contact shadow (always anchored at y=0.01)
  const shadGeo = new THREE.CircleGeometry(0.32, 24);
  shadGeo.rotateX(-Math.PI / 2);
  const shadMat = new THREE.MeshBasicMaterial({
    color: 0x0b0a12,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
  });
  const shadow = new THREE.Mesh(shadGeo, shadMat);
  shadow.position.y = 0.012;
  root.add(shadow);

  const body = new THREE.Group();
  root.add(body);

  // Smooth Curved Bendy Legs (hip at y = 0.56 -> foot touches y = 0.0!)
  const legL = createBendyLimb(0.026, 0x16121c, true, 0.036);
  const legR = createBendyLimb(0.026, 0x16121c, true, 0.036);
  body.add(legL.group, legR.group);

  // Pill Torso (y = 0.52 to 1.24)
  const torsoGroup = new THREE.Group();
  torsoGroup.position.set(0, 0.88, 0);
  body.add(torsoGroup);

  const suitTex = makeSuitTexture(coatHex, tieHex, pocketSq, true);
  const torsoGeo = new THREE.CapsuleGeometry(0.225, 0.34, 10, 22);
  torsoGeo.rotateY(-Math.PI / 2);
  const torsoMat = makeCelMat(0xffffff, suitTex, 0.0);
  const torsoMesh = new THREE.Mesh(torsoGeo, torsoMat);
  torsoMesh.castShadow = true;
  torsoMesh.receiveShadow = true;
  addOutline(torsoMesh, 1.078, 1.048, 1.078);
  torsoGroup.add(torsoMesh);

  // Smooth Curved Bendy Arms attached to torsoGroup (shoulders at +-0.21, +0.20, +0.02)!
  const armL = createBendyLimb(0.024, 0x16121c, true, 0.044);
  const armR = createBendyLimb(0.024, 0x16121c, true, 0.044);
  torsoGroup.add(armL.group, armR.group);

  // Spherical Bright-Cream Head (y = 1.52 -> relative to torsoGroup y = +0.63)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.63, 0);
  torsoGroup.add(headGroup);

  const headGeo = new THREE.SphereGeometry(0.29, 26, 20);
  // Bright warm cream (#FFF5DF) with gentle cel ramp — ZERO dark muddy grey!
  const headMat = makeCelMat(0xFFF5DF, null, 0.32);
  const headMesh = new THREE.Mesh(headGeo, headMat);
  headMesh.castShadow = true;
  headMesh.receiveShadow = true;
  addOutline(headMesh, 1.072);
  headGroup.add(headMesh);

  // Curved Front FaceSheet (EP003 rule: phi = PI*0.5 points along +Z, zero Z-fighting!)
  const face = new FaceSheet(hasMustache, mustacheStyle);
  const faceGeo = new THREE.SphereGeometry(0.296, 24, 18, Math.PI * 0.5 - 0.78, 1.56, Math.PI * 0.16, Math.PI * 0.66);
  const faceMat = new THREE.MeshBasicMaterial({
    map: face.texture,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
  });
  headGroup.add(new THREE.Mesh(faceGeo, faceMat));

  // Glossy Cyan Sweat Drop (for embarrassed police/deed beats)
  const sweat = new THREE.Group();
  const sDrop = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.095, 12), new THREE.MeshBasicMaterial({ color: 0x5CC8FF }));
  sDrop.position.y = 0.028;
  const sBall = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), new THREE.MeshBasicMaterial({ color: 0x5CC8FF }));
  addOutline(sBall, 1.24);
  addOutline(sDrop, 1.24);
  sweat.add(sDrop, sBall);
  sweat.position.set(0.26, 0.15, 0.14);
  sweat.visible = false;
  headGroup.add(sweat);

  // Modular Hat
  const hatGroup = new THREE.Group();
  hatGroup.position.set(0, 0.21, 0);
  headGroup.add(hatGroup);
  const hMat = makeCelMat(hatHex, null, 0.08);
  const bMat = makeCelMat(hatBandHex, null, 0.12);

  if (hatType === 'tophat') {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.045, 22), hMat);
    addOutline(brim, 1.07, 1.28, 1.07);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.235, 0.235, 0.082, 22), bMat);
    band.position.y = 0.062;
    addOutline(band, 1.07, 1.05, 1.07);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.255, 0.228, 0.35, 22), hMat);
    crown.position.y = 0.25;
    crown.castShadow = true;
    addOutline(crown, 1.07, 1.04, 1.07);
    hatGroup.add(brim, band, crown);
  } else if (hatType === 'bowler') {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.33, 0.042, 22), hMat);
    addOutline(brim, 1.07, 1.28, 1.07);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.245, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56), hMat);
    dome.position.y = 0.01;
    dome.castShadow = true;
    addOutline(dome, 1.07);
    hatGroup.add(brim, dome);
  } else if (hatType === 'flatcap') {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.26, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.45), hMat);
    cap.scale.set(1.05, 0.65, 1.15);
    addOutline(cap, 1.07);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.035, 0.22), hMat);
    visor.position.set(0, 0.01, 0.22);
    addOutline(visor, 1.08, 1.3, 1.08);
    hatGroup.add(cap, visor);
  }

  // Exact IK Pose Controller (every arm & leg is a smooth Bezier curve connecting shoulder->elbow->hand!)
  function setPose(p = {}) {
    body.position.set(p.bx || 0, p.by || 0, p.bz || 0);
    torsoGroup.rotation.set(p.tx || 0, p.ty || 0, p.tz || 0);
    headGroup.rotation.set(p.hx || 0, p.hy || 0, p.hz || 0);
    hatGroup.rotation.set(p.hatX || 0, 0, p.hatZ || 0);

    // Default relaxed curved arms (L is character's right = -X on screen-left; R is character's left = +X on screen-right)
    const shL = [-0.21, 0.18, 0.02];
    const shR = [0.21, 0.18, 0.02];
    const armLCtrl = p.armL ? p.armL[0] : [-0.34, -0.02, 0.04];
    const armLEnd  = p.armL ? p.armL[1] : [-0.28, -0.28, 0.05];
    const armRCtrl = p.armR ? p.armR[0] : [0.34, -0.02, 0.04];
    const armREnd  = p.armR ? p.armR[1] : [0.28, -0.28, 0.05];
    armL.update(shL, armLCtrl, armLEnd);
    armR.update(shR, armRCtrl, armREnd);

    // Default standing legs grounded at y = 0.02
    const hipL = [-0.11, 0.56, 0.0];
    const hipR = [0.11, 0.56, 0.0];
    const legLCtrl = p.legL ? p.legL[0] : [-0.12, 0.28, 0.02];
    const legLEnd  = p.legL ? p.legL[1] : [-0.11, 0.03, 0.02];
    const legRCtrl = p.legR ? p.legR[0] : [0.12, 0.28, 0.02];
    const legREnd  = p.legR ? p.legR[1] : [0.11, 0.03, 0.02];
    legL.update(hipL, legLCtrl, legLEnd);
    legR.update(hipR, legRCtrl, legREnd);

    sweat.visible = !!p.sweat;
    if (p.sweat && p.sweatBob !== undefined) {
      sweat.position.y = 0.15 - p.sweatBob * 0.05;
    }
    if (p.face) face.draw(p.face);
  }

  return { root, body, torsoGroup, headGroup, hatGroup, armL, armR, legL, legR, sweat, face, setPose };
}
