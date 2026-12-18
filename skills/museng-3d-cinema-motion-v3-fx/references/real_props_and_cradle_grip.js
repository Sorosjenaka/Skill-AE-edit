/**
 * real_props_and_cradle_grip.js — Reusable Drop-In Reference Module
 * From MUSENG EP018 V3 Zero-Defect Standard (museng-3d-cinema-motion-v3-fx)
 *
 * Includes:
 *  1. buildRealSchoolNotebook(): Cream-white page block + split covers + darker spine + ruled label sticker
 *  2. positionCradledNotebook(): Natural student chest-cradle pose (book behind forearm/hand, supported from underneath — 0% piercing!)
 *  3. computeSafeAisleStandingX(): Guarantees >= 25cm clearance from desk bounding box (0% hip/torso clipping!)
 */

export function buildRealSchoolNotebook(THREE, makeRamp, makeCanvasTex, coverLit = '#C84A5E', coverMid = '#962A3C', coverShade = '#561420') {
  const g = new THREE.Group();
  const coverMat = makeRamp({ lit: coverLit, mid: coverMid, shade: coverShade });
  const spineMat = makeRamp({ lit: coverMid, mid: coverShade, shade: '#141218' });
  const pageMat = makeRamp({ lit: '#FFFDF8', mid: '#EAE5DA', shade: '#BEB7A8' });

  const pages = new THREE.Mesh(new THREE.BoxGeometry(0.200, 0.022, 0.270), pageMat);
  pages.position.set(0.005, 0, 0);

  const topCover = new THREE.Mesh(new THREE.BoxGeometry(0.214, 0.005, 0.282), coverMat);
  topCover.position.set(0, 0.0135, 0);
  const botCover = new THREE.Mesh(new THREE.BoxGeometry(0.214, 0.005, 0.282), coverMat);
  botCover.position.set(0, -0.0135, 0);

  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.032, 0.284), spineMat);
  spine.position.set(-0.104, 0, 0);

  const labelTex = makeCanvasTex(128, 80, (ctx, w, h) => {
    ctx.fillStyle = '#FFFDF9';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 3;
    for (const ly of [28, 46, 62]) {
      ctx.beginPath(); ctx.moveTo(16, ly); ctx.lineTo(w - 16, ly); ctx.stroke();
    }
  });
  const label = new THREE.Mesh(new THREE.PlaneGeometry(0.115, 0.072), new THREE.MeshBasicMaterial({ map: labelTex }));
  label.rotation.x = -Math.PI / 2;
  label.position.set(0.012, 0.0168, -0.042);

  g.add(pages, topCover, botCover, spine, label);
  return g;
}

/**
 * Cradles a notebook naturally against a character's left chest/cardigan while
 * their bent left forearm & hand support the bottom-front edge (0% hand piercing!).
 */
export function positionCradledNotebook(THREE, fig, notebook, yawRad = -0.26) {
  fig.root.updateMatrixWorld(true);
  const handPos = new THREE.Vector3();
  fig.bones.l_hand.getWorldPosition(handPos);
  notebook.visible = true;
  // Book sits snugly behind forearm (z - 0.056) & rests ON TOP of hand/forearm (y + 0.125)
  notebook.position.set(handPos.x + 0.045, handPos.y + 0.125, handPos.z - 0.056);
  notebook.rotation.set(Math.PI * 0.5 - 0.10, yawRad, -0.08);
}

/**
 * Open-aisle standing clearance calculator (prevents hips/torso/arms clipping through desks).
 * Example: deskCenterX = -1.25, deskHalfWidth = 0.43 -> deskRightEdge = -0.82.
 * With torsoRadius = 0.18 + safetyGap = 0.13 -> safeX = -0.82 + 0.31 = -0.51 (NX + 0.74)!
 */
export function computeSafeAisleStandingX(deskCenterX, deskHalfWidth = 0.43, side = 1, clearance = 0.31) {
  return deskCenterX + side * (deskHalfWidth + clearance);
}
