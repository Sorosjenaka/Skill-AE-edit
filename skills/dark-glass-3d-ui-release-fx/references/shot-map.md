# 26-Shot Master Timeline & Pacing Architecture — `dark-glass-3d-ui-release-fx`

Measured from reference release reel (`source.mp4`, SHA256 `69976956024b0d3d4ca7f7ebe50da1528c9c1b5c4916362f3686cb6c10ebb5c4`, `1024x576` native `16:9` -> scaled to **`1920x1080 @ 30.00 fps`**, `1,816` frames, `60.533s`, `26` shots, `24.8 cuts/min`, `2.33s` avg shot length).

> **Brand Hygiene:** Reference product names, UI copy, and Bahasa Indonesia strings below are recorded only as structural slot archetypes. Replace **100%** of copy, icons, URLs, and UI mockups with your target brand (**Lumora / `@trylumora` / `trylumora.space`** in English `EN`). **Zero legacy or reference brand assets permitted.**

---

## 1. Six-Act Macro Pacing Arc (`60.533s` Canonical Structure)

| Act | Shots | Window (s) | Dur (s) | Share | Role & Energy | Signature Motion |
|---|---|---|---|---|---|---|
| **I. Anamorphic Opener** | `#01` | `0.000–3.633` | `3.63s` | `6.0%` | Void ignition + version identity hook | Point bead (`0.10s`) → exponential laser line (`0.50–0.90s`) → soft gradient mask wordmark sweep (`1.10–1.60s`) |
| **II. Proof & Catalog Tease** | `#02–#03` | `3.633–8.633` | `5.00s` | `8.3%` | Social proof stat + breadth teaser | 3D-tilted web hero dive (`#02`) + `~18°` diagonally scrolling 20-pill bokeh matrix behind `~0.20s` swapping center Hero Pill (`#03`) |
| **III. Macro UI Walkthrough** | `#04–#14` | `8.633–43.200` | `34.57s` | `57.1%` | Deep feature tour (`11` smooth macro beats) | Continuous shallow-DOF 2.5D/3D planes, dual floating smartphones (`#04`), glowing neon focus outlines, cursor clicks, H/V whip-blurs, 1-frame RGB split (`24.50s`) |
| **IV. Polish Density Stack** | `#15` | `43.200–48.300` | `5.10s` | `8.4%` | Momentum buildup before climax | Centered 7-row dark glass checklist cascading 1 row per beat + 1-frame RGB chromatic aberration split (`48.27s`) |
| **V. Staccato Recap Climax** | `#16–#24` | `48.300–51.533` | `3.23s` | `5.3%` | High-octane 9-cut recall barrage | **10–11 frames (`0.33–0.37s`) per cut**, alternating `rotateY(±10°..14°)` card yaw, `1px` bright rim edge, persistent caption anchor |
| **VI. Bokeh Plunge & CTA** | `#25–#26` | `51.533–60.533` | `9.00s` | `14.9%` | Compression + calm CTA resolution | Violent bokeh zoom-plunge (`51.90s`) → misty bloom → crisp squircle icon + callback left-to-right wordmark wipe (`52.20s`) + solid pill CTA |

---

## 2. Complete 26-Shot Eye-Verified Frame Table (`30.00 fps`)

All frame numbers `@f` are exact 0-based indices from `rea-video` `rhythm.md` cross-checked against `tiles_025s` and `0.10s` dense transition strips.

| Shot | Time (s) | Frames | Dur (s) | Act / Role | Camera & Transition Grammar | Visual Content Archetype (Brand-Neutral Slot) | Verified Key Frames (`@f`) |
|---|---|---|---|---|---|---|---|
| **`#01`** | `0.000–3.633` | `0–108` (`109f`) | `3.63s` | I · Hook | Static obsidian void; subtle breathing bottom horizon glow; zoom-out dissolve into `#02` | White star-bead (`0.10–0.40s`) → horizontal laser flare (`0.50–0.90s`, `~39%` frame width) → soft gradient mask reveal of wordmark + version badge (`1.10–1.60s`) + small `[icon] Release` pill above (`1.70s`) + 2-tier rolling caption | `@0` dark, `@15` dash, `@29` full flare, `@32` wipe start, `@45` version reveal, `@78` caption roll |
| **`#02`** | `3.633–6.400` | `109–191` (`83f`) | `2.77s` | II · Proof | Smooth 3D perspective flyover (`rotateX/Y`), rack-focus dive into metric counter; zoom-blur exit | Dark-mode hero website landing page floating in obsidian void; glowing neon outline locks onto traction/proof stat counter | `@109` entry, `@124/@139/@154` pan, `@169` stat lock, `@188–191` defocus exit |
| **`#03`** | `6.400–8.633` | `192–258` (`67f`) | `2.23s` | II · Tease | Static center focus over `~18°` diagonally scrolling bokeh matrix; zoom-blur exit | 20+ blurred feature pills (`5+` staggered rows) behind razor-sharp center Hero Glass Pill swapping **every ~6 frames (`0.20s`)** through 9 feature names (`ding` SFX @ `6.4s`) | `@192` cross-in, `@204/@209/@214/@218/@222/@233/@237/@240/@246` pill flips |
| **`#04`** | `8.633–15.933` | `259–477` (`219f`) | `7.30s` | III · Feature | Continuous macro 3D glide → smooth pullback to twin angled devices → **horizontal whip-blur** out (`15.90s`) | 8-card dark/accent dashboard grid (`8.6–12.6s`) transitioning seamlessly into **Dual Floating 3D Smartphone Mockups** (`13.2–15.9s`: input view left, overview grid right) | `@259` grid pan, `@379` grid pull, `@398` dual phones in, `@443` hold, `@477` whip-out |
| **`#05`** | `15.933–18.067` | `478–541` (`64f`) | `2.13s` | III · Feature | Horizontal glide-in across tilted workspace canvas | Multi-pane / dual-canvas desktop workspace UI (`click` SFX @ `17.7s`) | `@478` in, `@493/@508/@523` glide, `@539–541` settle |
| **`#06`** | `18.067–20.200` | `542–605` (`64f`) | `2.13s` | III · Feature | Vertical macro pan on settings drawer → **soft bloom cross-dissolve** (`20.17s`) | Layout topology picker + radio list; cursor selects mode and glowing neon focus rectangle snaps onto active card (`19.07s`, `ding` SFX @ `19.9s`) | `@542` top, `@557` cursor, `@572` neon box snap, `@605` bloom dissolve |
| **`#07`** | `20.200–22.500` | `606–674` (`69f`) | `2.30s` | III · Feature | Subtle rack-focus push-in on accent-tinted full-bleed OS clock screen | Minimalist lock/focus clock screen (`09:41`, date, avatar chip) with animated dot-input field (`••••`) | `@606` bloom in, `@621` `09:41`, `@636` dots fill, `@666` zoom push |
| **`#08`** | `22.500–24.533` | `675–735` (`61f`) | `2.03s` | III · Feature | Smooth pan right exposing side panel; **1-frame RGB cyan/red split** on caption (`24.50s`) | Key-command / quick-action 2-column grid beside `09:41` screen; **dual** glowing neon focus outlines lock simultaneously on 2 action tiles (`23.50s`) | `@675` pan right, `@690` first box, `@705` dual box lock, `@735` RGB split flash |
| **`#09`** | `24.533–26.700` | `736–800` (`65f`) | `2.17s` | III · Feature | Gentle push-in toward bottom-edge notification toast | Dark glass prompt/alert toast banner; cursor glides from top-right, hovers & depresses CTA chip (`26.03–26.60s`) | `@736` toast, `@751` cursor enters, `@781` hover, `@798` click press |
| **`#10`** | `26.700–28.867` | `801–865` (`65f`) | `2.17s` | III · Feature | Shallow-DOF tilt on confirmation modal → **horizontal whip-blur** out (`28.77s`) | Centered permission/action dialog modal; cursor clicks confirm button filling it solid accent color | `@801` modal in, `@816/@831` cursor click, `@846` filled button, `@863` whip-out |
| **`#11`** | `28.867–31.733` | `866–951` (`86f`) | `2.87s` | III · Feature | Vertical macro scroll down builder drawer → vertical whip exit (`31.70s`) | Shortcut/rule builder panel; glowing neon outline jumps from modifier chips to `"+ Create custom"` button | `@866` header, `@881/@896` chips, `@926` create button, `@951` vertical whip |
| **`#12`** | `31.733–36.067` | `952–1081` (`130f`) | `4.33s` | III · Feature | **Vertical whip-blur entry** (`31.73s`) → smooth drawer switch → **horizontal whip-blur exit** (`35.97s`) | Audio/alerts settings (`80%` animated accent slider + elongated glowing outline framing active toggle row @ `33.23–33.73s`) → preset quality selector with glowing outline (`35.23s`) | `@952` V-whip in, `@997–1012` toggle row glow, `@1057` preset lock, `@1079` H-whip out |
| **`#13`** | `36.067–37.467` | `1082–1123` (`42f`) | `1.40s` | III · Feature | Macro dive onto 3-row dropdown card → horizontal motion-blur dissolve | Fine-tuned settings dropdowns; glowing neon outline locks bottom row (`37.07s`) | `@1082` top row, `@1097` settle, `@1112` neon box lock, `@1123` H-blur |
| **`#14`** | `37.467–43.200` | `1124–1295` (`172f`) | `5.73s` | III · Feature | Angled macro glide across tile grid → **vertical whip-blur** (`40.47s`, `whoosh` @ `41.7s`) → centered static card | 22-item dark glass matrix (multi-script native titles, `37.5–40.0s`) → centered **Auto-Updater / Sync Progress Card** (`40.5–43.2s`: left-to-right glowing bar + 3 verification check lines) | `@1124` blur-in, `@1154–1199` grid glide, `@1214` V-whip, `@1266–1295` progress 100% |
| **`#15`** | `43.200–48.300` | `1296–1448` (`153f`) | `5.10s` | IV · Payoff | Centered locked frame over radial horizon glow; **1-frame RGB cyan/red split** on final frame (`48.27s`) | Header (`"Plus fixes."`) + **7 dark glass pill checklist rows** cascading down 1 per beat (`pop` @ `44.2s`), each entering with soft accent border pulse | `@1330` r1–2, `@1348` r3, `@1366` r4, `@1386` r5, `@1418` r6, `@1422` r7, `@1448` RGB split |
| **`#16`** | `48.300–48.667` | `1449–1459` (`11f`) | `0.37s` | V · Montage 1/9 | `rotateY(+10°..14°)` card, 1-frame soft scale-blur + cyan/red edge halo on entry | Recap Flash 1: 8-card dashboard grid (`pop` SFX @ `48.6s`) | `@1449` blur-in, `@1453` crisp |
| **`#17`** | `48.667–49.000` | `1460–1469` (`10f`) | `0.33s` | V · Montage 2/9 | Alternating **`rotateY(-10°..14°)`** card | Recap Flash 2: Dual-pane workspace | `@1460` cut, `@1463` hold |
| **`#18`** | `49.000–49.367` | `1470–1480` (`11f`) | `0.37s` | V · Montage 3/9 | Alternating `rotateY(+10°..14°)` card | Recap Flash 3: `09:41` lock/focus screen (`pop` SFX @ `49.2s`) | `@1470` cut, `@1474` hold |
| **`#19`** | `49.367–49.733` | `1481–1491` (`11f`) | `0.37s` | V · Montage 4/9 | Alternating `rotateY(-10°..14°)` card | Recap Flash 4: Permission / action modal | `@1481` cut, `@1484` hold |
| **`#20`** | `49.733–50.100` | `1492–1502` (`11f`) | `0.37s` | V · Montage 5/9 | Alternating `rotateY(+10°..14°)` card | Recap Flash 5: Shortcut / automation builder (`pop` SFX @ `50.0s`) | `@1492` cut, `@1496` hold |
| **`#21`** | `50.100–50.467` | `1503–1513` (`11f`) | `0.37s` | V · Montage 6/9 | Alternating `rotateY(-10°..14°)` card | Recap Flash 6: Audio / focus chime toggles | `@1503` cut, `@1506` hold |
| **`#22`** | `50.467–50.800` | `1514–1523` (`10f`) | `0.33s` | V · Montage 7/9 | Alternating `rotateY(+10°..14°)` card | Recap Flash 7: Preset / performance panel (`ding` SFX @ `50.6s`) | `@1514` cut, `@1517` hold |
| **`#23`** | `50.800–51.167` | `1524–1534` (`11f`) | `0.37s` | V · Montage 8/9 | Alternating `rotateY(-10°..14°)` card | Recap Flash 8: 22-tile matrix | `@1524` cut, `@1528` hold |
| **`#24`** | `51.167–51.533` | `1535–1545` (`11f`) | `0.37s` | V · Montage 9/9 | Alternating `rotateY(+10°)` + crisp **`1px` white right-edge rim** | Recap Flash 9: Hero website landing page (callback to `#02`) | `@1535` cut, `@1539` hold |
| **`#25`** | `51.533–52.167` | `1546–1564` (`19f`) | `0.63s` | VI · Bridge | `rotateY(-10°)` (`51.53–51.80s`) → **violent zoom-plunge bokeh defocus** (`51.90s`) → misty halo bloom (`52.00–52.13s`) | Dashboard card plunges toward lens and collapses into glowing center-left squircle app icon | `@1546` card, `@1557` bokeh smash, `@1562` icon glow |
| **`#26`** | `52.167–60.533` | `1565–1815` (`251f`) | `8.37s` | VI · CTA Outro | Locked minimalist studio frame over radial bottom horizon glow; smooth fade to pure black at `60.53s` | Crisp squircle app icon (`52.20s`) + **callback left-to-right soft mask wordmark wipe** + solid accent pill CTA + dim 2-line footnote (`ding` SFX @ `52.8s`) | `@1566` icon lock, `@1581` wordmark full, `@1591` CTA pill, `@1815` black |

---

## 3. Scaling Blueprint for Lumora Solid Glass (`90–105s`, 16:9 1080p30 EN)

When directing a `~96s` hero launch film for **Lumora (`@trylumora` · `trylumora.space`)**, preserve the exact structural rhythm while inserting meme/storytelling relief beats:

| Segment | Target Window | Source Ref #3 Grammar | Lumora Scene Concept (`EN`, Zero Optimum) |
|---|---|---|---|
| **Act I · Cold Open & Flare** | `0:00–0:06` | Shot `#01` (`0.10–1.60s` flare) | Chaos tabs/notifications freeze → snap to obsidian `#090B22` → aurora cyan-mint laser line (`#6EFFD6 → #60BEFF → #966EFF`) wipes out **Lumora** official logo mark + *"Your day, beautifully planned."* |
| **Act II · Proof & Pill Wall** | `0:06–0:15` | Shots `#02–#03` | 3D-tilted `trylumora.space` landing capture (`1920x1080`) → `18°` diagonally scrolling glass pill wall behind `0.20s` swapping hero pills (*AI Day Plan → Deep Focus → Smart Tasks → Energy Blocks → Habit Loops → Cloud Sync → Zero Clutter*) |
| **Act III-A · Meme Pain Contrast** | `0:15–0:32` | *Hybrid w/ other skills* | Playful relatability beat: sticky-note overload vs opening Lumora's calm glass command deck (optional mascot cameo here; max 2–3s per micro-beat) |
| **Act III-B · Macro Glass UI Tour** | `0:32–1:12` | Shots `#04–#14` | Dual floating 3D smartphones (`#04`, Blender EEVEE Vulkan glass), Focus Timer `09:41` (`#07`), AI Schedule Auto-Pack cursor click (`#09–#10`), Glowing Aurora focus outlines (`#06/#08/#12/#13`), Multi-mode preset grid + Sync Progress Card (`#14`) |
| **Act IV · 7-Row Value Stack** | `1:12–1:20` | Shot `#15` | `"Built for real days."` + 7 frosted `.glass` rows cascading 1 per beat (`#6EFFD6` check badges + `1f` cyan/violet RGB chromatic glitch flash on exit) |
| **Act V · 9–12 Cut Staccato Recap** | `1:20–1:25` | Shots `#16–#24` | `10–11f` (`0.33–0.37s`) alternating `rotateY(±12°)` Lumora solid-glass panels with `1px` specular aurora edge highlights under `"All inside Lumora."` |
| **Act VI · Bokeh Plunge & Lockup** | `1:25–1:36` | Shots `#25–#26` | Violent bokeh zoom-plunge → iridescent `lumora_logo_official.svg` emblem + left-to-right `Playfair Display`/`Poppins` wordmark reveal + Aurora pill CTA (`Try Lumora Free · trylumora.space · @trylumora · #Lumora`) |
