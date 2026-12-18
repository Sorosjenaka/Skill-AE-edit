import * as THREE from './node_modules/three/build/three.module.js';

// Shared procedural texture generators (cached once per worker)
const _texCache = {};

export function makeNoiseTexture(key, baseHex, speckHex, size = 256, repeat = 1) {
  if (_texCache[key]) return _texCache[key];
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  let seed = 1337;
  for (let i = 0; i < key.length; i++) seed = (seed * 31 + key.charCodeAt(i)) >>> 0;
  const rand = () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let i = 0; i < 2400; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.6 + rand() * 2.4;
    ctx.globalAlpha = 0.04 + rand() * 0.12;
    ctx.fillStyle = speckHex;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1.0;

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.colorSpace = THREE.SRGBColorSpace;
  _texCache[key] = tex;
  return tex;
}

const OUTLINE_MAT_CACHE = {};
export function getOutlineMaterial(colorHex = 0x0b0c10) {
  if (!OUTLINE_MAT_CACHE[colorHex]) {
    OUTLINE_MAT_CACHE[colorHex] = new THREE.MeshBasicMaterial({
      color: colorHex,
      side: THREE.BackSide,
    });
  }
  return OUTLINE_MAT_CACHE[colorHex];
}

export function addOutline(mesh, scaleX = 1.055, scaleY = null, scaleZ = null, colorHex = 0x0b0c10) {
  const sy = scaleY !== null ? scaleY : scaleX;
  const sz = scaleZ !== null ? scaleZ : scaleX;
  const ol = new THREE.Mesh(mesh.geometry, getOutlineMaterial(colorHex));
  ol.scale.set(scaleX, sy, sz);
  ol.castShadow = false;
  ol.receiveShadow = false;
  mesh.add(ol);
  return ol;
}

class FaceSheet {
  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = 512;
    this.canvas.height = 512;
    this.ctx = this.canvas.getContext('2d');
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.lastKey = '';
    this.draw({ expr: 'calm', blink: 0, mouth: 'closed', lookX: 0, lookY: 0, glasses: false });
  }

  draw({ expr = 'calm', blink = 0, mouth = 'closed', lookX = 0, lookY = 0, glasses = false }) {
    const qBlink = Math.round(blink * 10);
    const qLx = Math.round(lookX * 10);
    const qLy = Math.round(lookY * 10);
    const key = `${expr}|${qBlink}|${mouth}|${qLx}|${qLy}|${glasses ? 1 : 0}`;
    if (key === this.lastKey) return;
    this.lastKey = key;

    const ctx = this.ctx;
    ctx.clearRect(0, 0, 512, 512);

    const lx = lookX * 12;
    const ly = lookY * 10;
    const eyeY = 232;
    const eyeLX = 186;
    const eyeRX = 326;
    const mouthY = 330;

    // Eyebrows
    ctx.strokeStyle = '#111319';
    ctx.lineCap = 'round';
    ctx.lineWidth = expr === 'angry' || expr === 'skeptic' ? 14 : 11;

    const drawBrow = (cx, side) => {
      ctx.beginPath();
      let y1 = eyeY - 56;
      let y2 = eyeY - 58;
      if (expr === 'angry') {
        y1 = side < 0 ? eyeY - 66 : eyeY - 40;
        y2 = side < 0 ? eyeY - 40 : eyeY - 66;
      } else if (expr === 'skeptic') {
        if (side < 0) { y1 = eyeY - 52; y2 = eyeY - 44; }
        else { y1 = eyeY - 76; y2 = eyeY - 72; }
      } else if (expr === 'shock' || expr === 'panic') {
        y1 = eyeY - 78;
        y2 = eyeY - 82;
      } else if (expr === 'smug') {
        y1 = side < 0 ? eyeY - 64 : eyeY - 54;
        y2 = side < 0 ? eyeY - 54 : eyeY - 72;
      } else if (expr === 'explain') {
        y1 = eyeY - 64;
        y2 = eyeY - 66;
      }
      ctx.moveTo(cx - 32, y1);
      ctx.quadraticCurveTo(cx, Math.min(y1, y2) - 8, cx + 32, y2);
      ctx.stroke();
    };
    drawBrow(eyeLX, -1);
    drawBrow(eyeRX, 1);

    // Eyes
    const drawEye = (cx) => {
      const openScale = Math.max(0.06, 1 - blink);
      if (openScale < 0.2) {
        ctx.strokeStyle = '#111319';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(cx - 28, eyeY + 4);
        ctx.quadraticCurveTo(cx, eyeY + 12, cx + 28, eyeY + 4);
        ctx.stroke();
        return;
      }

      const rx = expr === 'panic' || expr === 'shock' ? 36 : 30;
      const ry = (expr === 'panic' || expr === 'shock' ? 42 : 34) * openScale;

      // Sclera
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#111319';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.ellipse(cx, eyeY, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Pupil
      const pr = expr === 'panic' ? 11 : expr === 'shock' ? 14 : 17;
      ctx.fillStyle = '#0e1118';
      ctx.beginPath();
      ctx.ellipse(cx + lx, eyeY + ly, pr, pr * openScale, 0, 0, Math.PI * 2);
      ctx.fill();

      // Specular gleam
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(cx + lx - pr * 0.32, eyeY + ly - pr * 0.34, pr * 0.34, 0, Math.PI * 2);
      ctx.fill();

      // Panic crimson bloodshot veins
      if (expr === 'panic') {
        ctx.strokeStyle = 'rgba(215, 38, 56, 0.72)';
        ctx.lineWidth = 2.6;
        for (const a of [-0.4, 0.3, 2.7, -2.5]) {
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * rx * 0.9, eyeY + Math.sin(a) * ry * 0.9);
          ctx.lineTo(cx + Math.cos(a + 0.15) * rx * 0.56, eyeY + Math.sin(a + 0.15) * ry * 0.56);
          ctx.stroke();
        }
      }

      // Upper lid cut for smug / calm
      if (expr === 'smug' || expr === 'skeptic') {
        ctx.fillStyle = '#f6f7fa';
        ctx.beginPath();
        ctx.rect(cx - rx - 5, eyeY - ry - 8, rx * 2 + 10, ry * 0.7);
        ctx.fill();
        ctx.strokeStyle = '#111319';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx - rx, eyeY - ry * 0.32);
        ctx.lineTo(cx + rx, eyeY - ry * 0.32);
        ctx.stroke();
      }
    };
    drawEye(eyeLX);
    drawEye(eyeRX);

    // Subtle cheek blush or stress hatch
    if (expr === 'panic') {
      ctx.strokeStyle = 'rgba(20, 28, 48, 0.55)';
      ctx.lineWidth = 4;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(92 + i * 11, 210);
        ctx.lineTo(86 + i * 11, 250);
        ctx.stroke();
      }
    }

    // Mouth (5 lip-sync states + expression flavor)
    ctx.strokeStyle = '#111319';
    ctx.fillStyle = '#250b12';
    ctx.lineWidth = 8.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (mouth === 'closed') {
      ctx.beginPath();
      if (expr === 'smug' || expr === 'proud') {
        ctx.moveTo(212, mouthY + 4);
        ctx.quadraticCurveTo(256, mouthY + 26, 304, mouthY - 6);
      } else if (expr === 'angry' || expr === 'skeptic') {
        ctx.moveTo(212, mouthY + 12);
        ctx.quadraticCurveTo(256, mouthY - 8, 300, mouthY + 14);
      } else if (expr === 'panic') {
        ctx.moveTo(214, mouthY + 10);
        ctx.bezierCurveTo(234, mouthY - 8, 254, mouthY + 20, 274, mouthY);
        ctx.bezierCurveTo(286, mouthY - 8, 296, mouthY + 14, 304, mouthY + 4);
      } else {
        ctx.moveTo(216, mouthY);
        ctx.quadraticCurveTo(256, mouthY + 18, 296, mouthY + 2);
      }
      ctx.stroke();
    } else if (mouth === 'small') {
      ctx.beginPath();
      ctx.ellipse(256, mouthY + 6, 26, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (mouth === 'wide') {
      ctx.beginPath();
      ctx.moveTo(210, mouthY - 6);
      ctx.quadraticCurveTo(256, mouthY - 10, 302, mouthY - 6);
      ctx.quadraticCurveTo(298, mouthY + 34, 256, mouthY + 34);
      ctx.quadraticCurveTo(214, mouthY + 34, 210, mouthY - 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Tongue hint
      ctx.fillStyle = '#e06678';
      ctx.beginPath();
      ctx.ellipse(256, mouthY + 22, 24, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (mouth === 'o') {
      ctx.beginPath();
      ctx.ellipse(256, mouthY + 10, 22, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (mouth === 'grit') {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(212, mouthY - 12, 88, 30, 12);
      ctx.fill();
      ctx.stroke();
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(214, mouthY + 3);
      ctx.lineTo(298, mouthY + 3);
      ctx.stroke();
    }

    this.texture.needsUpdate = true;
  }
}

export function createPillStickman(role = 'scientist') {
  const root = new THREE.Group();
  const isSci = role === 'scientist';

  const bodyAnchor = new THREE.Group();
  bodyAnchor.position.y = 0.66; // hip pivot at y = 0.66
  root.add(bodyAnchor);

  // Materials
  const headMat = new THREE.MeshStandardMaterial({
    color: 0xf6f7fa,
    roughness: 0.42,
    metalness: 0.04,
  });
  const limbMat = new THREE.MeshStandardMaterial({
    color: 0x161920,
    roughness: 0.55,
    metalness: 0.08,
  });

  const fabricTex = makeNoiseTexture(
    isSci ? 'coat_tex' : 'tunic_tex',
    isSci ? '#f2f4f8' : '#4e5d38',
    isSci ? '#d5dbe6' : '#333e22',
    256,
    2
  );
  const torsoMat = new THREE.MeshStandardMaterial({
    map: fabricTex,
    roughness: 0.68,
    metalness: 0.04,
  });

  // Torso capsule
  const torsoGeo = new THREE.CapsuleGeometry(0.19, 0.34, 12, 24);
  const torso = new THREE.Mesh(torsoGeo, torsoMat);
  torso.position.y = 0.28; // center around world y = 0.94
  torso.castShadow = true;
  torso.receiveShadow = true;
  if (!isSci) torso.scale.set(1.12, 0.98, 1.08);
  addOutline(torso, 1.055);
  bodyAnchor.add(torso);

  // Role-specific torso props
  if (isSci) {
    // Open coat lapel / dark shirt strip + red tie + pocket
    const shirtGeo = new THREE.BoxGeometry(0.08, 0.34, 0.04);
    const shirt = new THREE.Mesh(shirtGeo, new THREE.MeshStandardMaterial({ color: 0x1f2a3d, roughness: 0.6 }));
    shirt.position.set(0, 0.35, 0.18);
    bodyAnchor.add(shirt);

    const tie = new THREE.Mesh(
      new THREE.ConeGeometry(0.032, 0.22, 4),
      new THREE.MeshStandardMaterial({ color: 0xc62828, roughness: 0.45 })
    );
    tie.rotation.z = Math.PI;
    tie.rotation.y = Math.PI * 0.25;
    tie.position.set(0, 0.31, 0.205);
    bodyAnchor.add(tie);

    const pocket = new THREE.Mesh(
      new THREE.BoxGeometry(0.085, 0.08, 0.02),
      new THREE.MeshStandardMaterial({ color: 0xdce3ee, roughness: 0.7 })
    );
    pocket.position.set(0.095, 0.36, 0.185);
    bodyAnchor.add(pocket);

    const pen = new THREE.Mesh(
      new THREE.CylinderGeometry(0.008, 0.008, 0.06, 8),
      new THREE.MeshStandardMaterial({ color: 0x1d6fe8, roughness: 0.3 })
    );
    pen.position.set(0.085, 0.41, 0.19);
    bodyAnchor.add(pen);
  } else {
    // General belt + brass buckle + chest medals + gold epaulets
    const belt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.215, 0.218, 0.065, 24),
      new THREE.MeshStandardMaterial({ color: 0x2b1d12, roughness: 0.5 })
    );
    belt.scale.set(1.06, 1, 1.04);
    belt.position.set(0, 0.14, 0);
    bodyAnchor.add(belt);

    const buckle = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.072, 0.04),
      new THREE.MeshStandardMaterial({ color: 0xe2b33c, roughness: 0.25, metalness: 0.85 })
    );
    buckle.position.set(0, 0.14, 0.21);
    bodyAnchor.add(buckle);

    const medalColors = [0xd62828, 0xf7b801, 0x1e6091];
    medalColors.forEach((mc, idx) => {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(0.036, 0.028, 0.02),
        new THREE.MeshStandardMaterial({ color: mc, roughness: 0.4 })
      );
      m.position.set(0.06 + idx * 0.04, 0.38, 0.205);
      bodyAnchor.add(m);
    });
  }

  // Head assembly
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.86, 0); // center world y = 1.52
  bodyAnchor.add(headGroup);

  const headSphere = new THREE.Mesh(new THREE.SphereGeometry(0.25, 28, 22), headMat);
  headSphere.castShadow = true;
  headSphere.receiveShadow = true;
  addOutline(headSphere, 1.055);
  headGroup.add(headSphere);

  // Curved 2D Face Plate centered at +Z (phi = pi/2)
  const faceSheet = new FaceSheet();
  const faceMat = new THREE.MeshBasicMaterial({
    map: faceSheet.texture,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
  });
  const faceGeo = new THREE.SphereGeometry(
    0.252,
    24,
    18,
    Math.PI * 0.5 - 0.62,
    1.24,
    Math.PI * 0.24,
    Math.PI * 0.52
  );
  const faceMesh = new THREE.Mesh(faceGeo, faceMat);
  headGroup.add(faceMesh);

  let sweatMesh = null;
  if (isSci) {
    // Swept scientist hair tuft & cap
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x202532, roughness: 0.65 });
    const hairCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.256, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.42),
      hairMat
    );
    hairCap.rotation.x = -0.35;
    hairCap.position.y = 0.02;
    addOutline(hairCap, 1.045);
    headGroup.add(hairCap);

    // 3D Round wire glasses
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x1e222b, metalness: 0.8, roughness: 0.25 });
    const lensRingGeo = new THREE.TorusGeometry(0.068, 0.0085, 8, 24);
    const lensL = new THREE.Mesh(lensRingGeo, glassMat);
    lensL.position.set(-0.088, 0.02, 0.245);
    lensL.rotation.y = -0.22;
    headGroup.add(lensL);

    const lensR = new THREE.Mesh(lensRingGeo, glassMat);
    lensR.position.set(0.088, 0.02, 0.245);
    lensR.rotation.y = 0.22;
    headGroup.add(lensR);

    const bridge = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.055, 8), glassMat);
    bridge.rotation.z = Math.PI * 0.5;
    bridge.position.set(0, 0.025, 0.255);
    headGroup.add(bridge);
  } else {
    // Army steel helmet
    const helmTex = makeNoiseTexture('helm_tex', '#3d4930', '#2b3320', 256, 1);
    const helmMat = new THREE.MeshStandardMaterial({ map: helmTex, roughness: 0.45, metalness: 0.28 });
    const helmDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.282, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.54),
      helmMat
    );
    helmDome.position.y = 0.04;
    helmDome.rotation.x = -0.14;
    helmDome.castShadow = true;
    addOutline(helmDome, 1.045);
    headGroup.add(helmDome);

    // Helmet front star badge
    const star = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.036, 0),
      new THREE.MeshStandardMaterial({ color: 0xf4c430, metalness: 0.85, roughness: 0.2 })
    );
    star.scale.set(1, 1, 0.45);
    star.position.set(0, 0.165, 0.265);
    headGroup.add(star);

    // Handlebar mustache
    const stacheMat = new THREE.MeshStandardMaterial({ color: 0x261a12, roughness: 0.7 });
    for (const side of [-1, 1]) {
      const s = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.075, 6, 10), stacheMat);
      s.rotation.z = side * 1.24;
      s.rotation.y = side * -0.25;
      s.position.set(side * 0.05, -0.055, 0.246);
      headGroup.add(s);
    }

    // 3D Sweat drop (hidden unless panic)
    const sweatMat = new THREE.MeshStandardMaterial({
      color: 0x4cc9f0,
      emissive: 0x168aad,
      emissiveIntensity: 0.35,
      roughness: 0.15,
      transparent: true,
      opacity: 0.92,
    });
    sweatMesh = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.09, 10), sweatMat);
    sweatMesh.position.set(0.255, 0.11, 0.14);
    sweatMesh.visible = false;
    headGroup.add(sweatMesh);
  }

  // Articulated Cylindrical Arms
  function buildArm(side) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * (isSci ? 0.20 : 0.225), 0.50, 0);
    bodyAnchor.add(shoulder);

    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.032, 0.27, 12), limbMat);
    upper.position.y = -0.135;
    upper.castShadow = true;
    addOutline(upper, 1.32, 1.02, 1.32);
    shoulder.add(upper);

    const elbow = new THREE.Group();
    elbow.position.y = -0.27;
    shoulder.add(elbow);

    const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.028, 0.25, 12), limbMat);
    fore.position.y = -0.125;
    fore.castShadow = true;
    addOutline(fore, 1.32, 1.02, 1.32);
    elbow.add(fore);

    const handMat = new THREE.MeshStandardMaterial({
      color: isSci ? 0xf3f5f8 : 0x22262e,
      roughness: 0.5,
    });
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 10), handMat);
    hand.position.y = -0.26;
    hand.scale.set(0.95, 1.15, 0.85);
    addOutline(hand, 1.16);
    elbow.add(hand);

    return { shoulder, elbow, hand };
  }

  // Articulated Cylindrical Legs
  function buildLeg(side) {
    const hip = new THREE.Group();
    hip.position.set(side * 0.095, 0.03, 0);
    bodyAnchor.add(hip);

    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.037, 0.30, 12), limbMat);
    thigh.position.y = -0.15;
    thigh.castShadow = true;
    addOutline(thigh, 1.28, 1.02, 1.28);
    hip.add(thigh);

    const knee = new THREE.Group();
    knee.position.y = -0.30;
    hip.add(knee);

    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.032, 0.30, 12), limbMat);
    shin.position.y = -0.15;
    shin.castShadow = true;
    addOutline(shin, 1.28, 1.02, 1.28);
    knee.add(shin);

    const boot = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.046, 0.075, 6, 12),
      new THREE.MeshStandardMaterial({ color: 0x16181f, roughness: 0.45 })
    );
    boot.rotation.x = Math.PI * 0.5;
    boot.position.set(0, -0.32, 0.038);
    boot.castShadow = true;
    addOutline(boot, 1.14);
    knee.add(boot);

    return { hip, knee };
  }

  const armL = buildArm(-1);
  const armR = buildArm(1);
  const legL = buildLeg(-1);
  const legR = buildLeg(1);

  return {
    root,
    bodyAnchor,
    headGroup,
    armL,
    armR,
    legL,
    legR,
    faceSheet,
    sweatMesh,
    isSci,
  };
}

export function applyStickmanPose(char, p) {
  char.root.position.set(p.x ?? 0, p.y ?? 0, p.z ?? 0);
  char.root.rotation.y = p.rotY ?? 0;

  char.bodyAnchor.rotation.set(p.leanX ?? 0, p.twistY ?? 0, p.leanZ ?? 0);
  char.headGroup.rotation.set(p.headPitch ?? 0, p.headYaw ?? 0, p.headRoll ?? 0);

  const al = p.armL || [0.1, 0, 0.14, -0.35];
  char.armL.shoulder.rotation.set(al[0], al[1], al[2]);
  char.armL.elbow.rotation.x = al[3] ?? -0.35;

  const ar = p.armR || [0.1, 0, -0.14, -0.35];
  char.armR.shoulder.rotation.set(ar[0], ar[1], ar[2]);
  char.armR.elbow.rotation.x = ar[3] ?? -0.35;

  const ll = p.legL || [0, 0];
  char.legL.hip.rotation.x = ll[0] ?? 0;
  char.legL.knee.rotation.x = ll[1] ?? 0;

  const lr = p.legR || [0, 0];
  char.legR.hip.rotation.x = lr[0] ?? 0;
  char.legR.knee.rotation.x = lr[1] ?? 0;

  if (char.sweatMesh) {
    char.sweatMesh.visible = Boolean(p.sweat);
    if (p.sweat) {
      char.sweatMesh.position.y = 0.11 - ((p.sweatPhase ?? 0) % 1) * 0.08;
    }
  }

  char.faceSheet.draw({
    expr: p.expr ?? 'calm',
    blink: p.blink ?? 0,
    mouth: p.mouth ?? 'closed',
    lookX: p.lookX ?? 0,
    lookY: p.lookY ?? 0,
    glasses: char.isSci,
  });
}
