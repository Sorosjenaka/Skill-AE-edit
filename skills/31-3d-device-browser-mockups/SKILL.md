---
name: 31-3d-device-browser-mockups
description: >-
  Department 31 of the AE Studio 40-Department Architecture (Division E — UI Mockups, Node Flows, Talking-Head & Data;
  DNA: Bart_VFX, STUDIO.X). Builds sleek 3D Dark Browser Windows (vector macOS traffic-light dots + URL pill +
  alpha viewport matte + diagonal glass glare sweep + vertical scroll) and 3D Titanium iPhone Bezel Mockups
  with Dynamic Island, inner rounded alpha screen matte, and smooth scroll choreography.
---

# Department 31 — 3D Device & Dark Browser Mockups (`scripts/device_browser_mockups.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** untuk menampilkan **aplikasi web SaaS, landing page, dashboard browser, atau mobile app iPhone** di dalam ruang 3D tanpa stok PNG burik.
- Pakai `create3DDarkBrowserMockup()` untuk bingkai browser dark-mode 100% vektor tajam (3 titik macOS `#FF5F56/#FFBD2E/#27C93F` vektor murni, URL bar, alpha screen matte, `CC Light Sweep` glare kaca, dan scroll vertikal mulus).
- Pakai `create3DiPhoneBezelMockup()` untuk iPhone titanium bezel 3D + Dynamic Island + rounded alpha screen matte + scroll feed.

### KAPAN DILARANG
- **DILARANG** memakai emoji lingkaran warna `🔴🟡🟢` untuk tombol window browser (selalu pakai 3 vector ellipse presisi seperti di modul ini!).
- **DILARANG** menempelkan rekaman layar tanpa Alpha Screen Matte (pinggiran persegi konten akan bocor keluar sudut membulat bezel!).

---

## Parameter & Fungsi `.jsx` (`scripts/device_browser_mockups.jsx`)

| Fungsi | Parameter Kunci | Komponen 3D | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.DeviceMockups.create3DDarkBrowserMockup(comp, contentLyr, opts)` | `{ width: 1280, height: 760, url, scrollDistanceY: 420, tiltY: -18, tiltX: 8 }` | Chassis + 3 Vector Dots + URL Pill + Alpha Viewport Matte + Glare Sweep | `STUDIO.X` (`b3DKPJ8WlM4`) |
| `AEStudio.DeviceMockups.create3DiPhoneBezelMockup(comp, contentLyr, opts)` | `{ width: 430, height: 880, scrollDistanceY: 520 }` | Titanium Bezel + Alpha Rounded Screen Matte + Dynamic Island (`Z:-4`) | `Bart_VFX` (`BVfJAGPIvG0`, `gr-znnBnhpk`) |

```javascript
AEStudio.loadDept("31");

var browser = AEStudio.DeviceMockups.create3DDarkBrowserMockup(comp, webAppCaptureLayer, {
    url: "app.optimum.xyz/dashboard", scrollDistanceY: 460, tiltY: -16, tiltX: 8
});
var iphone = AEStudio.DeviceMockups.create3DiPhoneBezelMockup(comp, mobileFeedLayer, {
    x: 1380, y: 540, scrollDistanceY: 380
});
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **Bart_VFX** | *How to Animate iPhone Calendar* (`https://www.youtube.com/watch?v=BVfJAGPIvG0`) | `00:03`, `00:42` | Rounded mobile bezel framing, inner screen matte, clean iOS typography | [BVfJAGPIvG0_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/31-3d-device-browser-mockups/references/BVfJAGPIvG0_ref1_3s.png), [BVfJAGPIvG0_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/31-3d-device-browser-mockups/references/BVfJAGPIvG0_ref2_11s.png) |
| **STUDIO.X** | *Create High-End SaaS Animations from scratch* (`https://www.youtube.com/watch?v=b3DKPJ8WlM4`) | `00:03`, `00:11` | Dark-mode SaaS browser mockup, tilted 3D perspective, screen glare & scroll | [b3DKPJ8WlM4_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/31-3d-device-browser-mockups/references/b3DKPJ8WlM4_ref1_3s.png), [b3DKPJ8WlM4_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/31-3d-device-browser-mockups/references/b3DKPJ8WlM4_ref2_11s.png) |
| **Bart_VFX** | *iMessage Text Bubble Animation in AE* (`https://www.youtube.com/watch?v=gr-znnBnhpk`) | `00:03`, `00:11` | Mobile viewport clipping matte + vertical feed scroll rhythm | [gr-znnBnhpk_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/31-3d-device-browser-mockups/references/gr-znnBnhpk_ref1_3s.png), [gr-znnBnhpk_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/31-3d-device-browser-mockups/references/gr-znnBnhpk_ref2_11s.png) |
