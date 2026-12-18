/**
 * motion_fx.js — High-Craft 2D Kinetic Motion Graphics & Diegetic VFX Overlay
 * Fused directly over Direct Hardware MSAA WebGL2 3D render on 1080x1920 stageCtx.
 * 100% deterministic (ZERO Math.random), ZERO spoiler banners, strict UI safe zones.
 */

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (e0, e1, x) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const easeOutBack = (t) => {
  const x = clamp01(t);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

// Deterministic pseudo-random helper
function hash(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

// ---------- 1. FLOATING GOLDEN SUNSET DUST MOTES ----------
function drawGoldenDustMotes(ctx, W, H, t, alpha = 1.0) {
  if (alpha <= 0.01) return;
  ctx.save();
  for (let i = 0; i < 28; i++) {
    const seedX = hash(i * 3.1 + 1.0);
    const seedY = hash(i * 5.7 + 2.0);
    const speed = 18 + hash(i * 7.3) * 28;
    const rad = 2.4 + hash(i * 11.1) * 5.2;
    const x = ((seedX * W + Math.sin(t * (0.6 + hash(i) * 0.7) + i * 2.1) * 44 + t * 14) % (W + 80)) - 40;
    const y = ((seedY * H - t * speed) % (H + 120) + (H + 120)) % (H + 120) - 60;
    const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * (2.2 + hash(i * 2.3) * 2.4) + i));
    const a = alpha * twinkle * (0.28 + 0.32 * hash(i * 4.9));

    const gr = ctx.createRadialGradient(x, y, 0, x, y, rad * 2.6);
    gr.addColorStop(0.0, `rgba(255, 240, 185, ${a.toFixed(3)})`);
    gr.addColorStop(0.45, `rgba(255, 212, 120, ${(a * 0.55).toFixed(3)})`);
    gr.addColorStop(1.0, 'rgba(255, 195, 95, 0)');
    ctx.fillStyle = gr;
    ctx.beginPath();
    ctx.arc(x, y, rad * 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// ---------- 2. IMPACT SHOCKWAVE RING + RADIAL SPARK BURST ----------
function drawImpactBurst(ctx, cx, cy, dt, hitAt, dur = 0.42, color = '#FFF5D6', accent = '#FF6B4A', maxR = 260) {
  if (dt < hitAt || dt > hitAt + dur) return;
  const u = clamp01((dt - hitAt) / dur);
  const eu = easeOutCubic(u);
  const alpha = (1 - u) * (1 - u);

  ctx.save();
  // Primary expanding shockwave ring
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha * 0.85;
  ctx.lineWidth = lerp(14, 2, eu);
  ctx.beginPath();
  ctx.arc(cx, cy, lerp(28, maxR, eu), 0, Math.PI * 2);
  ctx.stroke();

  // Secondary accent ring
  ctx.strokeStyle = accent;
  ctx.globalAlpha = alpha * 0.55;
  ctx.lineWidth = lerp(8, 1.5, eu);
  ctx.beginPath();
  ctx.arc(cx, cy, lerp(16, maxR * 0.72, eu), 0, Math.PI * 2);
  ctx.stroke();

  // 10 crisp radial impact speed-sparks
  ctx.lineCap = 'round';
  for (let i = 0; i < 10; i++) {
    const ang = (i / 10) * Math.PI * 2 + 0.28 + hash(i + hitAt) * 0.25;
    const r0 = lerp(34, maxR * 0.68, eu);
    const r1 = lerp(82, maxR * 1.18, eu);
    ctx.strokeStyle = i % 2 === 0 ? color : accent;
    ctx.globalAlpha = alpha * 0.85;
    ctx.lineWidth = lerp(7, 2, eu);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
    ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
    ctx.stroke();
  }
  ctx.restore();
}

// ---------- 3. RADIAL ANIME/CINEMA DRAMATIC SPEED-LINES (PERIMETER SAFE) ----------
function drawRadialSpeedLines(ctx, W, H, t, intensity = 0.35, tint = '#141824') {
  if (intensity <= 0.01) return;
  const cx = W * 0.5;
  const cy = H * 0.45;
  const maxR = Math.hypot(W, H) * 0.65;
  ctx.save();
  ctx.fillStyle = tint;
  const count = 46;
  for (let i = 0; i < count; i++) {
    const ang = (i / count) * Math.PI * 2 + Math.sin(t * 9.0 + i) * 0.012;
    const innerR = 390 + hash(i * 4.3 + Math.floor(t * 15)) * 185;
    const halfSpread = 0.006 + hash(i * 9.1) * 0.013;
    ctx.globalAlpha = intensity * (0.35 + 0.65 * hash(i * 2.7));
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * innerR, cy + Math.sin(ang) * innerR);
    ctx.lineTo(cx + Math.cos(ang - halfSpread) * maxR, cy + Math.sin(ang - halfSpread) * maxR);
    ctx.lineTo(cx + Math.cos(ang + halfSpread) * maxR, cy + Math.sin(ang + halfSpread) * maxR);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

// ---------- 4. SMALL PERSON SILHOUETTE ICON FOR SHOT 05 EQUATION ----------
function drawPersonIcon(ctx, cx, cy, scale, color, glowAlpha = 0) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  if (glowAlpha > 0.02) {
    ctx.shadowColor = color;
    ctx.shadowBlur = 18 * glowAlpha;
  }
  ctx.fillStyle = color;
  // Head
  ctx.beginPath();
  ctx.arc(0, -14, 9.5, 0, Math.PI * 2);
  ctx.fill();
  // Rounded shoulders/body
  ctx.beginPath();
  ctx.roundRect(-13, -2, 26, 20, [11, 11, 5, 5]);
  ctx.fill();
  ctx.restore();
}

// ---------- 5. SHOT 05: KINETIC MOTION GRAPHICS EXPLAINER OVER CHALKBOARD ----------
// Safely positioned y = 700..1310 (100% INSIDE the 3D chalkboard & BELOW upper captions y = 240..360!)
function drawShot05KineticChalkboard(ctx, W, H, dt, t) {
  // Subtle floating chalk dust motes over the green board
  ctx.save();
  for (let i = 0; i < 16; i++) {
    const x = 100 + hash(i * 2.3) * 880 + Math.sin(t * 1.1 + i) * 18;
    const y = 690 + ((hash(i * 6.7) * 580 - t * 14) % 580 + 580) % 580;
    ctx.fillStyle = `rgba(255, 252, 240, ${(0.08 + 0.14 * hash(i)).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(x, y, 2.2 + hash(i * 3.9) * 3.0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // EXACT AUDIO-LOCKED TIMELINE synced to c07_narator (Shot 05 start = 40.10s in timeline.json):
  //   dt=0.18..4.50s: "Di sekolah, ada satu hitungan yang sering dilupakan." -> subtle board header
  //   dt=4.65..6.43s: "Satu orang mengejek."  -> Row 1 + 1 crimson icon
  //   dt=6.48..8.12s: "Sepuluh orang diam."   -> Row 2 + 10 cascading blue icons
  //   dt=8.15..8.80s: "Hasilnya,"             -> Glowing chalk sweep divider
  //   dt=8.85..11.35s:"sebelas orang ikut melukai." -> Row 3 "=11" + 11 gold-crimson merge + highlighter on "MELUKAI"!
  const hdrIn = smoothstep(0.45, 1.05, dt);
  const hdrOut = smoothstep(4.25, 4.70, dt);
  const r1U = easeOutBack(clamp01((dt - 4.65) / 0.48));
  const r2U = easeOutBack(clamp01((dt - 6.48) / 0.48));
  const divU = easeOutCubic(clamp01((dt - 8.15) / 0.52));
  const r3U = easeOutBack(clamp01((dt - 8.85) / 0.52));
  const hiU = easeOutCubic(clamp01((dt - 9.55) / 0.58));
  const mergeU = smoothstep(8.90, 9.65, dt);

  ctx.save();
  ctx.textBaseline = 'middle';

  // ---- INTRO HEADER ON CHALKBOARD WHILE NARRATOR SETS UP ("Di sekolah, ada satu hitungan...") ----
  if (hdrIn * (1 - hdrOut) > 0.01) {
    ctx.save();
    ctx.globalAlpha = hdrIn * (1 - hdrOut);
    ctx.textAlign = 'center';
    ctx.font = '800 44px "Trebuchet MS", "Segoe UI", sans-serif';
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fillText('HITUNGAN YANG SERING DILUPAKAN', W * 0.5 + 3, 994);
    ctx.fillStyle = '#FFF8E0';
    ctx.fillText('HITUNGAN YANG SERING DILUPAKAN', W * 0.5, 990);
    const barW = 540 * easeOutCubic(clamp01((dt - 0.70) / 0.85));
    ctx.fillStyle = '#FFD43B';
    ctx.beginPath();
    ctx.roundRect(W * 0.5 - barW * 0.5, 1034, barW, 6, 3);
    ctx.fill();
    ctx.restore();
  }

  // ---- ROW 1: [ 1 ]  ORANG MENGEJEK (pops EXACTLY on "Satu orang mengejek." @ dt=4.65s!) ----
  if (dt >= 4.60) {
    const y1 = 795;
    const slideX = lerp(-40, 0, clamp01((dt - 4.65) / 0.38));
    const a1 = clamp01((dt - 4.60) / 0.22);
    ctx.save();
    ctx.globalAlpha = a1;
    ctx.translate(W * 0.5 + slideX, y1);
    const sc1 = lerp(0.75, 1.0, r1U);
    ctx.scale(sc1, sc1);

    const badgeColor = mergeU > 0.1 ? '#FF5E6C' : '#E64958';
    ctx.fillStyle = badgeColor;
    ctx.shadowColor = 'rgba(230, 73, 88, 0.55)';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.roundRect(-340, -40, 96, 80, 20);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 54px "Arial Black", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('1', -292, 2);

    ctx.textAlign = 'left';
    ctx.font = '800 52px "Trebuchet MS", "Segoe UI", sans-serif';
    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    ctx.fillText('ORANG MENGEJEK', -222, 6);
    ctx.fillStyle = '#FFF9E8';
    ctx.fillText('ORANG MENGEJEK', -225, 2);
    ctx.restore();
  }

  // ---- ROW 2: [ + 10 ]  ORANG DIAM (pops EXACTLY on "Sepuluh orang diam." @ dt=6.48s!) ----
  if (dt >= 6.44) {
    const y2 = 925;
    const a2 = clamp01((dt - 6.44) / 0.22);
    const count10 = Math.min(10, Math.max(1, Math.round(lerp(1, 10, easeOutCubic(clamp01((dt - 6.48) / 0.85))))));
    ctx.save();
    ctx.globalAlpha = a2;
    ctx.translate(W * 0.5, y2);
    const sc2 = lerp(0.75, 1.0, r2U);
    ctx.scale(sc2, sc2);

    ctx.fillStyle = mergeU > 0.5 ? '#E87E38' : '#3A9CE8';
    ctx.shadowColor = mergeU > 0.5 ? 'rgba(255, 180, 60, 0.55)' : 'rgba(82, 178, 255, 0.50)';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.roundRect(-340, -40, 152, 80, 20);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 50px "Arial Black", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`+${count10}`, -264, 2);

    ctx.textAlign = 'left';
    ctx.font = '800 52px "Trebuchet MS", "Segoe UI", sans-serif';
    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    ctx.fillText('ORANG DIAM', -164, 6);
    ctx.fillStyle = mergeU > 0.5 ? '#FFE5A8' : '#B8E4FF';
    ctx.fillText('ORANG DIAM', -167, 2);
    ctx.restore();
  }

  // ---- VISUAL ICON ROW: 1 CRIMSON (@4.90s) + 10 CASCADE BLUE (@6.55..7.65s) -> ALL 11 MERGE (@8.90s)! ----
  if (dt >= 4.88) {
    const iconY = 1025;
    const totalIcons = 11;
    const spacing = 68;
    const startX = W * 0.5 - ((totalIcons - 1) * spacing) / 2;
    for (let i = 0; i < totalIcons; i++) {
      const popAt = i === 0 ? 4.88 : (6.55 + (i - 1) * 0.11);
      if (dt < popAt) continue;
      const iu = easeOutBack(clamp01((dt - popAt) / 0.28));
      const pulse = mergeU > 0.1 ? (1 + Math.sin(t * 7.0 - i * 0.45) * 0.09 * mergeU) : 1.0;
      const col = mergeU > 0.35
        ? (i === 0 ? '#FF5E6C' : '#FFD43B')
        : (i === 0 ? '#FF5E6C' : '#6CC4FF');
      drawPersonIcon(ctx, startX + i * spacing, iconY, iu * 1.12 * pulse, col, mergeU);
    }
  }

  // ---- GLOWING CHALK SWEEP DIVIDER LINE (sweeps on "Hasilnya," @ dt=8.15s!) ----
  if (divU > 0.01) {
    const x0 = 155;
    const x1 = lerp(155, 925, divU);
    const dy = 1094;
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 250, 232, 0.88)';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.shadowColor = 'rgba(255, 236, 175, 0.65)';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.moveTo(x0, dy);
    ctx.lineTo(x1, dy);
    ctx.stroke();

    if (divU < 0.98) {
      ctx.fillStyle = '#FFF9D6';
      ctx.beginPath();
      ctx.arc(x1, dy, 10, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // ---- ROW 3: [ = 11 ]  ORANG MELUKAI (pops EXACTLY on "sebelas orang ikut melukai." @ dt=8.85s!) ----
  if (dt >= 8.82) {
    const y3 = 1196;
    const a3 = clamp01((dt - 8.82) / 0.20);
    const count11 = Math.min(11, Math.max(1, Math.round(lerp(1, 11, easeOutCubic(clamp01((dt - 8.85) / 0.42))))));
    const breathe = 1 + Math.sin(t * 4.2) * 0.018 * clamp01((dt - 9.5) / 0.5);

    ctx.save();
    ctx.globalAlpha = a3;
    ctx.translate(W * 0.5, y3);
    const sc3 = lerp(0.70, 1.0, r3U) * breathe;
    ctx.scale(sc3, sc3);

    if (hiU > 0.01) {
      ctx.fillStyle = 'rgba(232, 65, 80, 0.84)';
      ctx.beginPath();
      ctx.roundRect(44, -38, 295 * hiU, 76, 16);
      ctx.fill();
    }

    ctx.fillStyle = '#FFD43B';
    ctx.shadowColor = 'rgba(255, 212, 59, 0.65)';
    ctx.shadowBlur = 22;
    ctx.beginPath();
    ctx.roundRect(-360, -44, 176, 88, 22);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#18141E';
    ctx.font = '900 54px "Arial Black", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`=${count11}`, -272, 3);

    ctx.textAlign = 'left';
    ctx.font = '900 54px "Trebuchet MS", "Arial Black", sans-serif';
    ctx.fillStyle = 'rgba(0,0,0,0.36)';
    ctx.fillText('ORANG MELUKAI', -160, 7);
    ctx.fillStyle = '#FFD43B';
    ctx.fillText('ORANG ', -163, 3);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('MELUKAI', 54, 3);

    if (hiU > 0.2) {
      const uu = clamp01((hiU - 0.2) / 0.8);
      ctx.strokeStyle = '#FFD43B';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(52, 46);
      ctx.lineTo(52 + 278 * uu, 44);
      ctx.stroke();
    }
    ctx.restore();

    drawImpactBurst(ctx, W * 0.5, y3, dt, 8.88, 0.45, '#FFD43B', '#FF5E6C', 240);
  }
  ctx.restore();
}

// ---------- 6. SHOT 07: ANIMATED LIQUID-GLASS "GRUP KELAS" NOTIFICATION STACK ----------
// Positioned safely in y = 260..760 (100% ABOVE Nadia's head & ZERO bottom subtitle overlap!)
function drawShot07GlassChatUI(ctx, W, H, dt, t) {
  const showIn = smoothstep(0.90, 1.35, dt);
  const fadeOut = 1 - smoothstep(5.90, 6.45, dt);
  const masterA = showIn * fadeOut;
  if (masterA <= 0.01) return;

  // Ping pulse helper for 3 exact SFX notification timestamps (1.30s, 2.40s, 3.60s)
  let pingPulse = 0;
  for (const pt of [1.30, 2.40, 3.60]) {
    if (dt >= pt && dt <= pt + 0.42) {
      pingPulse = Math.max(pingPulse, Math.sin(((dt - pt) / 0.42) * Math.PI));
    }
  }

  const cardW = 860;
  const cardH = 445;
  const cardX = (W - cardW) * 0.5;
  const cardY = 278 + (1 - showIn) * 28 - pingPulse * 4;

  ctx.save();
  ctx.globalAlpha = masterA;

  // Outer soft ambient indigo/cyan glass glow
  ctx.shadowColor = `rgba(110, 175, 255, ${(0.22 + pingPulse * 0.35).toFixed(3)})`;
  ctx.shadowBlur = 32 + pingPulse * 24;

  // Frosted liquid-glass card body
  const grad = ctx.createLinearGradient(cardX, cardY, cardX, cardY + cardH);
  grad.addColorStop(0.0, 'rgba(20, 30, 56, 0.90)');
  grad.addColorStop(1.0, 'rgba(12, 18, 36, 0.93)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 34);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Specular liquid-glass rim border
  ctx.strokeStyle = `rgba(155, 205, 255, ${(0.42 + pingPulse * 0.40).toFixed(3)})`;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 34);
  ctx.stroke();

  // Header strip
  ctx.fillStyle = 'rgba(42, 62, 104, 0.55)';
  ctx.beginPath();
  ctx.roundRect(cardX + 10, cardY + 10, cardW - 20, 74, [26, 26, 12, 12]);
  ctx.fill();

  // Group avatar circle
  ctx.fillStyle = '#4B72B8';
  ctx.beginPath();
  ctx.arc(cardX + 58, cardY + 47, 23, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 22px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('XII', cardX + 58, cardY + 48);

  // Header title
  ctx.textAlign = 'left';
  ctx.fillStyle = '#EAF2FF';
  ctx.font = '800 30px "Segoe UI", Arial, sans-serif';
  ctx.fillText('Grup Kelas XII', cardX + 98, cardY + 40);
  ctx.fillStyle = '#8FB2E6';
  ctx.font = '600 20px "Segoe UI", Arial, sans-serif';
  ctx.fillText('29 anggota • aktif sekarang', cardX + 98, cardY + 67);

  // Live bouncing red unread badge (1 -> 2 -> 3)
  const unread = dt >= 3.60 ? 3 : (dt >= 2.40 ? 2 : 1);
  const badgeScale = 1.0 + pingPulse * 0.22;
  ctx.save();
  ctx.translate(cardX + cardW - 58, cardY + 47);
  ctx.scale(badgeScale, badgeScale);
  ctx.fillStyle = '#E84355';
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 24px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(String(unread), 0, 1);
  ctx.restore();

  // ---- MESSAGE BUBBLE 1 (pops at dt = 1.30s) ----
  if (dt >= 1.25) {
    const b1U = easeOutBack(clamp01((dt - 1.25) / 0.42));
    ctx.save();
    ctx.globalAlpha = masterA * clamp01((dt - 1.25) / 0.18);
    ctx.translate(cardX + 36, cardY + 110 + (1 - b1U) * 26);
    ctx.fillStyle = 'rgba(46, 66, 108, 0.92)';
    ctx.beginPath();
    ctx.roundRect(0, 0, 742, 104, [8, 26, 26, 26]);
    ctx.fill();
    ctx.strokeStyle = 'rgba(140, 185, 248, 0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#99C2FF';
    ctx.font = '700 21px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Tania', 24, 28);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 32px "Segoe UI", Arial, sans-serif';
    ctx.fillText('Besok gak usah masuk sekalian', 24, 68);
    ctx.fillStyle = '#8AA6D4';
    ctx.font = '600 19px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('21:14', 718, 28);
    ctx.restore();
  }

  // ---- TYPING INDICATOR (dt = 1.82s .. 2.38s) ----
  if (dt >= 1.82 && dt < 2.40) {
    ctx.save();
    ctx.translate(cardX + 36, cardY + 236);
    ctx.fillStyle = 'rgba(40, 56, 92, 0.85)';
    ctx.beginPath();
    ctx.roundRect(0, 0, 146, 62, 24);
    ctx.fill();
    for (let d = 0; d < 3; d++) {
      const bounce = Math.sin(t * 11.0 - d * 1.1) * 6;
      ctx.fillStyle = '#A8C8FF';
      ctx.beginPath();
      ctx.arc(42 + d * 30, 31 + bounce, 7.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // ---- MESSAGE BUBBLE 2 (pops at dt = 2.40s) ----
  if (dt >= 2.38) {
    const b2U = easeOutBack(clamp01((dt - 2.38) / 0.42));
    ctx.save();
    ctx.globalAlpha = masterA * clamp01((dt - 2.38) / 0.18);
    ctx.translate(cardX + 36, cardY + 234 + (1 - b2U) * 26);
    ctx.fillStyle = 'rgba(46, 66, 108, 0.92)';
    ctx.beginPath();
    ctx.roundRect(0, 0, 742, 104, [8, 26, 26, 26]);
    ctx.fill();
    ctx.strokeStyle = 'rgba(140, 185, 248, 0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#B8CEFF';
    ctx.font = '700 21px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Teman Sekelas', 24, 28);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 32px "Segoe UI", Arial, sans-serif';
    ctx.fillText('Satu kelas gak ada yang peduli', 24, 68);
    ctx.fillStyle = '#8AA6D4';
    ctx.font = '600 19px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('21:15', 718, 28);
    ctx.restore();
  }

  // ---- COLD READ-RECEIPT BAR (fades in at 3rd ping dt = 3.60s) ----
  if (dt >= 3.55) {
    const rA = clamp01((dt - 3.55) / 0.35);
    ctx.save();
    ctx.globalAlpha = masterA * rA;
    ctx.fillStyle = '#7FB6FF';
    ctx.font = '700 23px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('✓✓ Dibaca oleh 28 orang — Tidak ada yang membalas', cardX + cardW - 42, cardY + 388);
    ctx.restore();
  }

  ctx.restore();
}

// ---------- 7. MINIMALIST KINETIC CALLOUT PILL (WITH OPTIONAL STRIKETHROUGH) ----------
function drawEditorialPill(ctx, cx, cy, text, enterU, exitU, strikeU = 0, accent = '#FFD43B') {
  const alpha = enterU * (1 - exitU);
  if (alpha <= 0.01) return;

  ctx.save();
  ctx.globalAlpha = alpha;
  const sc = lerp(0.84, 1.0, easeOutBack(enterU));
  ctx.translate(cx, cy + (1 - enterU) * 20);
  ctx.scale(sc, sc);

  ctx.font = '900 42px "Arial Black", "Segoe UI", sans-serif';
  const tw = ctx.measureText(text).width;
  const pw = tw + 86;
  const ph = 84;

  // Frosted dark pill
  ctx.fillStyle = 'rgba(18, 20, 30, 0.78)';
  ctx.beginPath();
  ctx.roundRect(-pw * 0.5, -ph * 0.5, pw, ph, 24);
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Crisp text
  ctx.fillStyle = '#FFFDF7';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, 2);

  // Animated crimson slash strikethrough (when rejecting excuses in Shot 11!)
  if (strikeU > 0.01) {
    const sx0 = -tw * 0.54;
    const sx1 = lerp(sx0, tw * 0.54, easeOutCubic(strikeU));
    ctx.strokeStyle = '#FF4D5E';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.shadowColor = 'rgba(255, 77, 94, 0.65)';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.moveTo(sx0, 4);
    ctx.lineTo(sx1, -2);
    ctx.stroke();
  }
  ctx.restore();
}

// ---------- MASTER PER-FRAME MOTION FX DISPATCHER ----------
export function drawMotionFX(ctx, W, H, idx, dt, t) {
  if (idx === 0) {
    // SHOT 01: Golden dust motes + clean minimal non-spoiler editorial tag ("POJOK KELAS")
    drawGoldenDustMotes(ctx, W, H, t, 0.95);
    const inU = smoothstep(0.35, 0.85, dt);
    const outU = smoothstep(3.40, 4.10, dt);
    if (inU * (1 - outU) > 0.01) {
      ctx.save();
      ctx.globalAlpha = inU * (1 - outU);
      const y = 338 + (1 - inU) * 18;
      ctx.font = '900 44px "Arial Black", "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(20, 14, 10, 0.55)';
      ctx.fillText('KURSI POJOK', W * 0.5 + 3, y + 4);
      ctx.fillStyle = '#FFF7E0';
      ctx.fillText('KURSI POJOK', W * 0.5, y);
      // Thin sweeping golden editorial rule
      const barW = 240 * easeOutCubic(clamp01((dt - 0.50) / 0.65));
      ctx.fillStyle = '#FFD43B';
      ctx.beginPath();
      ctx.roundRect(W * 0.5 - barW * 0.5, y + 36, barW, 6, 3);
      ctx.fill();
      ctx.restore();
    }

  } else if (idx === 1) {
    // SHOT 02: Desk Slam impact burst!
    drawImpactBurst(ctx, 515, 1140, dt, 3.25, 0.42, '#FFF5D6', '#FF784F', 260);
    if (dt >= 3.25 && dt <= 3.55) {
      const f = (1 - (dt - 3.25) / 0.30);
      drawRadialSpeedLines(ctx, W, H, t, f * 0.24, '#241814');
    }

  } else if (idx === 2) {
    // SHOT 03: Bag Kick shockwave & dust puff!
    drawImpactBurst(ctx, 455, 1340, dt, 2.85, 0.42, '#FFF8E0', '#FFD43B', 250);

  } else if (idx === 3) {
    // SHOT 04: Desk-Edge Slam Intimidation impact burst!
    drawImpactBurst(ctx, 490, 1210, dt, 5.65, 0.42, '#FFE8E8', '#FF4D5E', 245);
    if (dt >= 5.65 && dt <= 6.05) {
      const f = 1 - (dt - 5.65) / 0.40;
      drawRadialSpeedLines(ctx, W, H, t, f * 0.24, '#241016');
    }

  } else if (idx === 4) {
    // SHOT 05: KINETIC MOTION GRAPHICS CHALKBOARD EXPLAINER ("1 + 10 = 11")!
    drawShot05KineticChalkboard(ctx, W, H, dt, t);

  } else if (idx === 5) {
    // SHOT 06: 3 Paper-ball comic spark impacts + minimalist Time-Lapse indicator
    drawImpactBurst(ctx, 430, 1160, dt, 2.55, 0.30, '#FFFFFF', '#A5D8FF', 145);
    drawImpactBurst(ctx, 640, 1100, dt, 4.10, 0.30, '#FFFFFF', '#A5D8FF', 145);
    drawImpactBurst(ctx, 470, 1020, dt, 5.55, 0.32, '#FFFFFF', '#FFD43B', 165);

    const tlIn = smoothstep(0.45, 0.90, dt);
    const tlOut = smoothstep(3.80, 4.40, dt);
    if (tlIn * (1 - tlOut) > 0.01) {
      const dayNum = Math.min(14, Math.max(1, Math.round(lerp(1, 14, clamp01((dt - 0.50) / 3.20)))));
      drawEditorialPill(ctx, W * 0.5, 315, `HARI KE-${dayNum}`, tlIn, tlOut, 0, '#9BB2CC');
    }

  } else if (idx === 6) {
    // SHOT 07: Animated Liquid-Glass "Grup Kelas" Notification UI!
    drawShot07GlassChatUI(ctx, W, H, dt, t);

  } else if (idx === 8) {
    // SHOT 09: Dimas Angry Confrontation radial dramatic focus lines!
    if (dt >= 6.55) {
      const buildU = smoothstep(6.55, 7.05, dt) * (1 - smoothstep(10.8, 12.1, dt));
      drawRadialSpeedLines(ctx, W, H, t, buildU * 0.26, '#141720');
      drawImpactBurst(ctx, W * 0.5, H * 0.44, dt, 6.72, 0.40, '#FFFFFF', '#FF5E6C', 320);
    }

  } else if (idx === 9) {
    // SHOT 10: Tania Karma Shock — Impact Frame Flash + Double Shockwave + Radial Speed-Lines!
    if (dt >= 0.50 && dt <= 0.62) {
      const flashA = Math.sin(((dt - 0.50) / 0.12) * Math.PI) * 0.42;
      ctx.save();
      ctx.fillStyle = `rgba(255, 255, 255, ${flashA.toFixed(3)})`;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
    drawImpactBurst(ctx, W * 0.52, H * 0.42, dt, 0.52, 0.52, '#FFFFFF', '#FF4D5E', 380);
    if (dt >= 0.52 && dt <= 3.10) {
      const spA = (1 - smoothstep(1.10, 3.10, dt)) * 0.34;
      drawRadialSpeedLines(ctx, W, H, t, spA, '#121520');
    }

  } else if (idx === 10) {
    // SHOT 11: Golden Sunset Dust Motes + Audio-Locked Editorial Excuse-Rejection Motion Pills!
    drawGoldenDustMotes(ctx, W, H, t, 0.90);
    // Pill 1: "CUMA BERCANDA" (synced to 95.41..96.57 -> dt = 1.69..2.85s!)
    const p1In = smoothstep(1.35, 1.72, dt);
    const p1Out = smoothstep(2.90, 3.30, dt);
    const p1Strike = clamp01((dt - 2.15) / 0.42);
    drawEditorialPill(ctx, W * 0.5, 340, '"CUMA BERCANDA"', p1In, p1Out, p1Strike, '#FFD43B');

    // Pill 2: "BUKAN URUSANKU" (synced to 98.22..99.87 -> dt = 4.50..6.15s!)
    const p2In = smoothstep(4.20, 4.58, dt);
    const p2Out = smoothstep(6.05, 6.45, dt);
    const p2Strike = clamp01((dt - 5.10) / 0.42);
    drawEditorialPill(ctx, W * 0.5, 340, '"BUKAN URUSANKU"', p2In, p2Out, p2Strike, '#8FC7FF');

  } else if (idx === 11) {
    // SHOT 12: Golden Sunset Mirror Finale — Drifting Sunset Dust Motes!
    drawGoldenDustMotes(ctx, W, H, t, 1.0);
  }
}
