---
name: 38-viral-hooks-cta-endscreens
description: >-
  Department 38 of the AE Studio 40-Department Architecture (Division G — Multi-Format, Hooks & Autopsy Cloner;
  DNA: Bart_VFX). Builds 0.0s–2.4s Pattern-Interrupt Cold Hooks (zero blank Frame 0, radial flash + 132%->100%
  zoom-blur headline slam + glowing underline), frosted Glass `@username` Social Badges with vector checkmarks
  (zero emojis), and Interactive CTA End-Screens with tactile click-pulse buttons.
---

# Department 38 — Viral Hooks, Social Badges & CTA End-Screens (`scripts/viral_hooks_cta.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** pada **0.0s–2.4s pertama** di semua video Reels/Shorts/YouTube retention-driven — pakai `buildPatternInterruptColdHook()` untuk memastikan **Frame 0 langsung berisi visual penuh & impact** (menghentikan scroll dalam `<120ms`).
- Pakai `createGlassSocialHandleBadge()` untuk menempatkan `@username` bergaya Apple Glass + centang verifikasi vektor murni di zona aman.
- Pakai `buildInteractiveCTAEndScreen()` pada `3.0–3.5s` penutup video ketika user meminta Call-to-Action (Follow / Subscribe / Link in Bio).

### KAPAN DILARANG
- **DILARANG** memulai video viral dengan fade-in dari layar kosong/hitam selama 0.5 detik (membunuh retensi 3 detik pertama!).
- **DILARANG** menambahkan teks harga/promo/CTA yang tidak diminta user pada penutup video brand/edukasi (patuhi Aturan DKV #5!).
- **DILARANG** memakai emoji centang `✅` atau api `🔥` — gunakan centang vektor presisi bawaan `createGlassSocialHandleBadge()`.

---

## Parameter & Fungsi `.jsx` (`scripts/viral_hooks_cta.jsx`)

| Fungsi | Parameter Kunci | Strategi Retensi | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.ViralHooks.buildPatternInterruptColdHook(comp, headline, eyebrow, opts)` | `{ startTime: 0, duration: 2.2, accentColor, fontSize }` | Frame-0 Radial Flash + `132%->100%` + `CC Radial Fast Blur` + Trim Underline | `Bart_VFX` (`mxWgO1tg54w`, `levu6s1YWS4`) |
| `AEStudio.ViralHooks.createGlassSocialHandleBadge(comp, handle, tStart, opts)` | `{ x, y, accentColor: "cobalt", fontSize: 28 }` | `sourceRectAtTime` glass pill + vector verified check + bounce | `Bart_VFX` (`tHhk8QhImQA`) |
| `AEStudio.ViralHooks.buildInteractiveCTAEndScreen(comp, headline, btnLabel, tStart, opts)` | `{ duration: 3.2, accentColor }` | Staggered CTA button + `91%->104%->100%` click pulse | `Bart_VFX` (`mxWgO1tg54w`) |

```javascript
AEStudio.loadDept("38");

AEStudio.ViralHooks.buildPatternInterruptColdHook(comp, "STOP DOING THIS", "MOTION DESIGN LAW", { accentColor: "iceCyan" });
AEStudio.ViralHooks.createGlassSocialHandleBadge(comp, "@optimum", 0.4, { accentColor: "cobalt" });
AEStudio.ViralHooks.buildInteractiveCTAEndScreen(comp, "WATCH THE FULL BREAKDOWN", "LINK IN BIO", 18.0, { accentColor: "amber" });
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **Bart_VFX** | *How to Create a Viral Hook for Instagram Reels* (`https://www.youtube.com/watch?v=mxWgO1tg54w`) | `00:03`, `00:11` | `CC Radial Fast Blur` impact decay + `Glow` (`22x` refs) + instant Frame-0 hook | [mxWgO1tg54w_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/38-viral-hooks-cta-endscreens/references/mxWgO1tg54w_ref1_3s.png), [mxWgO1tg54w_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/38-viral-hooks-cta-endscreens/references/mxWgO1tg54w_ref2_11s.png) |
| **Bart_VFX** | *How to edit a Banger Hook for Instagram* (`https://www.youtube.com/watch?v=levu6s1YWS4`) | `00:03`, `00:13` | `Trim Paths` accent strokes + `CC Light Sweep` + radial blur hook slam | [levu6s1YWS4_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/38-viral-hooks-cta-endscreens/references/levu6s1YWS4_ref1_3s.png), [levu6s1YWS4_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/38-viral-hooks-cta-endscreens/references/levu6s1YWS4_ref2_11s.png) |
| **Bart_VFX** | *3 Editing Tricks to Hook Viewers* (`https://www.youtube.com/watch?v=tHhk8QhImQA`) | `00:03`, `00:11` | Pattern-interrupt first-second motion, social handle badges, dan CTA pacing | [tHhk8QhImQA_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/38-viral-hooks-cta-endscreens/references/tHhk8QhImQA_ref1_3s.png), [tHhk8QhImQA_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/38-viral-hooks-cta-endscreens/references/tHhk8QhImQA_ref2_11s.png) |
