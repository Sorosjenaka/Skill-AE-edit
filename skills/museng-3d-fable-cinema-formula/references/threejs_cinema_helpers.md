# Three.js / Moodreel SDF Cinema Helpers (`fb_video_6.mp4` Fusion Kit)

Helper deterministik (`f(t)` murni, nol state tersembunyi, 100% kompatibel dengan **Direct Hardware MSAA WebGL2** & **`HOLD = 1` 30fps**) untuk mengimplementasikan teknik sinema `fb_video_6.mp4` di pipeline `Museng`.

---

## 1. Per-Shot Emotional Mood Grading (`applyMoodGrade`)

Gunakan di dalam fungsi `render(t)` pada `web3d/main.js` untuk mengubah atmosfer visual secara instan antar babak (tanpa `post3d` burik):

```js
export const MOODS = {
  daylight:   { skyTop: '#5EA3E8', skyBot: '#CDE4FA', fog: '#C8DFF5', sunColor: '#FFF3D6', sunInt: 1.35, hemiSky: '#A8D4FF', hemiGnd: '#7B6D5A', sat: 1.00, filter: '' },
  bleakReset: { skyTop: '#B8BBC0', skyBot: '#D5D6D8', fog: '#C6C8CC', sunColor: '#E2E4E8', sunInt: 0.95, hemiSky: '#C4C6CA', hemiGnd: '#7A7976', sat: 0.28, filter: 'saturate(0.28) contrast(0.96)' },
  nightFire:  { skyTop: '#0E1733', skyBot: '#1F2F5C', fog: '#162246', sunColor: '#6C84C9', sunInt: 0.35, hemiSky: '#243463', hemiGnd: '#1A1822', sat: 1.05, filter: 'contrast(1.06)' },
  growthCoop: { skyTop: '#78A878', skyBot: '#E6CFA0', fog: '#C8A674', sunColor: '#FFD86E', sunInt: 1.45, hemiSky: '#FFE5A8', hemiGnd: '#6D4321', sat: 1.05, filter: '' },
  comfort:    { skyTop: '#6FA9DF', skyBot: '#F2DCBC', fog: '#E6D6C2', sunColor: '#FFE5B4', sunInt: 1.25, hemiSky: '#B8D8F8', hemiGnd: '#9E7448', sat: 0.95, filter: '' },
  sunsetLoop: { skyTop: '#7E6496', skyBot: '#F5C07A', fog: '#E89C98', sunColor: '#FFBA75', sunInt: 1.40, hemiSky: '#E89C98', hemiGnd: '#755449', sat: 1.08, filter: 'contrast(1.04)' },
};

export function applyMoodGrade(scene, sunLight, hemiLight, canvasEl, moodKey) {
  const m = MOODS[moodKey] || MOODS.daylight;
  scene.fog.color.set(m.fog);
  sunLight.color.set(m.sunColor);
  sunLight.intensity = m.sunInt;
  hemiLight.color.set(m.hemiSky);
  hemiLight.groundColor.set(m.hemiGnd);
  // Crisp CSS color grade on the WebGL canvas keeps Hardware MSAA 100% sharp!
  if (canvasEl) canvasEl.style.filter = m.filter || 'none';
}
```

> **Kenapa `canvasEl.style.filter` lebih baik daripada `post3d`?**
> Pada AMD Radeon 610M, `canvasEl.style.filter = 'saturate(0.28)'` (dan `blur(...)` sesaat saat whip-pan) berjalan di kompositor Chromium **tanpa mematikan WebGL2 Hardware MSAA**, sehingga karakter SDF tetap tajam 100% bebas burik!

---

## 2. In-Camera 3D Whip-Pan (`whipPanCamera`)

Transisi `0.26–0.32s` antar 2 lokasi di 1 dunia 3D utuh:

```js
function easeInOutExpo(x) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  return x < 0.5 ? Math.pow(2, 20 * x - 10) / 2 : (2 - Math.pow(2, -20 * x + 10)) / 2;
}

export function whipPanCamera(camera, targetVec, fromPos, toPos, fromTgt, toTgt, rawU, canvasEl, baseFilter = '') {
  const u = Math.max(0, Math.min(1, rawU));
  const e = easeInOutExpo(u);
  camera.position.lerpVectors(fromPos, toPos, e);
  targetVec.lerpVectors(fromTgt, toTgt, e);
  camera.lookAt(targetVec);

  // Peak velocity streak sensation in mid-whip (0.25..0.75)
  const vel = Math.sin(u * Math.PI); // 0 -> 1 -> 0
  if (canvasEl) {
    const blurPx = vel > 0.35 ? ((vel - 0.35) * 14).toFixed(1) : 0;
    canvasEl.style.filter = blurPx > 0 ? `${baseFilter} blur(${blurPx}px)`.trim() : (baseFilter || 'none');
  }
}
```

---

## 3. Physical Sun-Rotation Time-Lapse (`runSunTimeLapse`)

Ganti kartu teks `"3 Hari Kemudian"` dengan sapuan bayangan matahari `1.0s`:

```js
export function runSunTimeLapse(sunLight, rawU, radius = 14) {
  const u = Math.max(0, Math.min(1, rawU));
  // Sweep sun azimuth across 120 degrees -> long shadows rotate dramatically across floor
  const angle = -0.9 + u * 2.1;
  const elev = 4.5 + Math.sin(u * Math.PI) * 7.5;
  sunLight.position.set(Math.cos(angle) * radius, elev, Math.sin(angle) * radius);
}

export function easeOutBack(x) {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}
```

---

## 4. Mid-Video 3D Chalkboard Write-On (`createChalkboardWriteOn`)

Papan tulis 3D dengan teks kapur tertulis progresif (`progress 0..1`):

```js
export function drawChalkboardCanvas(ctx, W, H, lines, progress) {
  // Deep matte blackboard + wooden border
  ctx.fillStyle = '#22382B';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#9C6B3B';
  ctx.lineWidth = 22;
  ctx.strokeRect(11, 11, W - 22, H - 22);

  ctx.font = 'bold 64px "Comic Sans MS", "Fredoka", sans-serif';
  ctx.textBaseline = 'middle';
  const totalChars = lines.reduce((s, l) => s + l.text.length, 0);
  let budget = Math.floor(progress * totalChars);

  lines.forEach((line, idx) => {
    const shown = line.text.slice(0, Math.max(0, budget));
    budget -= line.text.length;
    ctx.fillStyle = line.color || '#F7F7F2';
    ctx.fillText(shown, 68, 120 + idx * 125);
  });
}
```

---

## 5. Diagonal Volumetric Sunbeams (Zero Heavy Post-Process)

```js
export function makeSunbeamPlane(THREE, width = 2.6, height = 6.5) {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.0, 'rgba(255, 224, 130, 0.34)');
  grad.addColorStop(0.6, 'rgba(255, 216, 110, 0.14)');
  grad.addColorStop(1.0, 'rgba(255, 216, 110, 0.00)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 256);
  const tex = new THREE.CanvasTexture(c);
  const mat = new THREE.MeshBasicMaterial({
    map: tex, transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, side: THREE.DoubleSide
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
  mesh.rotation.z = -0.42; // Diagonal beam from upper-left
  return mesh;
}
```

---

## 6. Dynamic Collision-Avoidance Subtitle Position (`ASS` / Canvas)

Di `build_master_audio.py` (saat membangun `.ass`), dukung `caption_pos: "lower" | "upper"` per klip di `clips_plan.json`:
- `lower` (default): `Alignment=2`, `MarginV=520` (`~73%` tinggi pada `1080×1920`, aman di atas UI Shorts/TikTok).
- `upper` (saat ada papan tulis / layar HP / aksi bawah-tengah): `Alignment=8`, `MarginV=240` (`~13%` dari atas, tepat di bawah notch/status bar).
- Gaya font: `Montserrat ExtraBold` / `Arial Black`, putih solid `#FFFFFF`, outline hitam tebal `Outline=6`, `Shadow=2`, **maksimal 1–3 kata per chunk**.
