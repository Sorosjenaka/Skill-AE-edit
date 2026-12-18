/**
 * conformal_face_and_glasses.js — Reusable Drop-In Reference Module
 * From MUSENG EP018 V3 Zero-Defect Standard (museng-3d-cinema-motion-v3-fx)
 *
 * Solves 2 fatal 3D cartoon bugs permanently:
 *  1. Detached mouth floating onto white collar when character looks down
 *     -> Solved by buildConformalFacePatch() raycasting +3mm directly onto real head mesh.
 *  2. Missing eye behind transparent glasses lens at 3/4 angles
 *     -> Solved by depthWrite: false + renderOrder = 5 on lenses vs renderOrder = 2 on eyeMesh.
 */

export function buildConformalFacePatch(THREE, fig, yMin, yMax, thetaHalf, uSegs, vSegs, normalOffset = 0.0030) {
  const headMesh = fig.meshes.find((m) => m.name === 'head');
  const tempHead = new THREE.Mesh(headMesh.geometry, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
  tempHead.updateMatrixWorld(true);
  const raycaster = new THREE.Raycaster();
  const origin = new THREE.Vector3();
  const dir = new THREE.Vector3();
  const lerp = (a, b, t) => a + (b - a) * t;

  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  for (let iv = 0; iv <= vSegs; iv++) {
    const v = iv / vSegs;
    const y = lerp(yMin, yMax, v);
    for (let iu = 0; iu <= uSegs; iu++) {
      const u = iu / uSegs;
      const theta = lerp(-thetaHalf, thetaHalf, u);
      const sx = Math.sin(theta);
      const sz = Math.cos(theta);
      origin.set(sx * 0.45, y, sz * 0.45);
      dir.set(-sx, 0, -sz).normalize();
      raycaster.set(origin, dir);
      const hits = raycaster.intersectObject(tempHead, false);
      if (hits.length > 0) {
        const hit = hits[0];
        const fn = hit.face ? hit.face.normal.clone() : new THREE.Vector3(sx, 0, sz);
        const outN = fn.multiplyScalar(0.65).add(new THREE.Vector3(sx, 0, sz).multiplyScalar(0.35)).normalize();
        const pt = hit.point.clone().addScaledVector(outN, normalOffset);
        positions.push(pt.x, pt.y, pt.z);
        normals.push(outN.x, outN.y, outN.z);
      } else {
        positions.push(sx * 0.175, y, sz * 0.175);
        normals.push(sx, 0, sz);
      }
      uvs.push(u, v);
    }
  }

  const stride = uSegs + 1;
  for (let iv = 0; iv < vSegs; iv++) {
    for (let iu = 0; iu < uSegs; iu++) {
      const a = iv * stride + iu;
      const b = a + 1;
      const c = a + stride + 1;
      const d = a + stride;
      indices.push(a, b, c, a, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  return geom;
}

/**
 * Recommended attach parameters (for Moodreel _base_rig.py head: nose y=1.288, chin y=1.135):
 *   eyeMesh   = buildConformalFacePatch(THREE, fig, 1.276, 1.404, 0.66, 28, 12, 0.0034); eyeMesh.renderOrder = 2;
 *   mouthMesh = buildConformalFacePatch(THREE, fig, 1.194, 1.268, 0.50, 24, 10, 0.0032); mouthMesh.renderOrder = 2;
 *   fig.attach(eyeMesh, 'head', [0, 0, 0]);
 *   fig.attach(mouthMesh, 'head', [0, 0, 0]);
 */

export function buildZeroOcclusionGlasses(THREE, makeRamp) {
  const g = new THREE.Group();
  const mat = makeRamp({ lit: '#363C4A', mid: '#1E222C', shade: '#0D1016' });
  const lRing = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.007, 8, 20), mat);
  lRing.position.set(-0.056, 0, 0);
  const rRing = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.007, 8, 20), mat);
  rRing.position.set(0.056, 0, 0);
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.010, 0.010), mat);

  // CRITICAL: depthWrite: false + renderOrder = 5 guarantees lenses NEVER erase eyeMesh behind them!
  const lensMat = new THREE.MeshBasicMaterial({
    color: '#DDEEFF',
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const lLens = new THREE.Mesh(new THREE.CircleGeometry(0.040, 16), lensMat);
  lLens.position.set(-0.056, 0, -0.001);
  lLens.renderOrder = 5;
  const rLens = new THREE.Mesh(new THREE.CircleGeometry(0.040, 16), lensMat);
  rLens.position.set(0.056, 0, -0.001);
  rLens.renderOrder = 5;

  g.add(lRing, rRing, bridge, lLens, rLens);
  return g;
}
