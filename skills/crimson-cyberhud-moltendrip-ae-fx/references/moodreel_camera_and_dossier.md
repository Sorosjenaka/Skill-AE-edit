# Moodreel Empirical Measurements (document_6116264803687211757.mp4)

## Sync
C:\Users\Refalia\.gemini\antigravity\brain\a26bbedd-66df-4043-ac9b-0bb631529cf0\.user_uploaded\media_1797084882382_a1df345a.mp4: 70 cuts at 60 fps, 128.813 BPM

## Camera Windows
```
  window     t0     t1 | reference: travel x    y  push%  roll  turn  tilt  shape
     0.0   0.00   3.63 |              -1  -209  -56.9  -0.0  +0.0  -7.2  slows down
     3.6   3.63   7.50 |              +2   -78  -64.9  +0.4  -0.1  -2.7  in and out
     7.5   7.50   8.70 |              +1    -3   +5.9  +0.3  -0.0  -0.1  in and out
     8.7   8.70   9.70 |             +44   +33  +44.6  +0.1  -1.5  +1.1  speeds up 
     9.7   9.70  18.50 |            -132   +56 +234.2 +11.4  +4.5  +1.9  one pace  
    18.5  18.50  21.27 |            -174   +32  -66.1  -6.9  +6.0  +1.1  slows down

```
## Shot Dossier
# Shot dossier: media_1797084882382_a1df345a.mp4

Each shot as its code would have to be written: motion, linework, finish, colour, and what to build.

## 0_0 (0.0-3.633 s)

![keys](0_0-keys.jpg)
![flow](0_0-flow.jpg)
![track: pan x blue, pan y green, zoom orange, roll red](0_0-track.png)

- motion: speed 216.2 px/s, pan [0.5, -96.0], zoom -18.0 %/s, roll -0.1 deg/s, spin 0.4 deg/s, surges 2.28, perspective 0.071
- linework: 0.0171 of the frame, 4.0283 px wide, hatched 0.0203, 3.6433 bits of orientation, frequency 0.1108, 11,828 px of line
- finish: glow 0.328, fringe 0.0683 px, grain 0.6833; colour: luma 20.7, highlights 0.0007, saturated 0.0499

  - a camera moving through a scene (a perspective fit explains 7% more of the moving lines than a flat one): build it in 3D (kit/three.js, or a ray-marched kit/gl.js pass), not as 2D layers
  - pull out at 18.0 %/s (-56.3% over the shot)
  - pan +0.5 x, -96.0 y px/s (travel -1, -209 px)
  - bright light blooms (0.33 of the highlight's level 6-24 px around it): colour past 1 and a bloom pass, not a canvas shadow

## 3_6 (3.633-7.5 s)

![keys](3_6-keys.jpg)
![flow](3_6-flow.jpg)
![track: pan x blue, pan y green, zoom orange, roll red](3_6-track.png)

- motion: speed 161.6 px/s, pan [0.1, -5.3], zoom -23.2 %/s, roll -0.0 deg/s, spin 0.1 deg/s, surges 2.77, perspective 0.08
- linework: 0.0194 of the frame, 4.2367 px wide, hatched 0.0141, 3.8367 bits of orientation, frequency 0.1147, 13,433 px of line
- finish: glow 0.5028, fringe 0.04 px, grain 0.626; colour: luma 45.7, highlights 0.0066, saturated 0.0982

  - a camera moving through a scene (a perspective fit explains 8% more of the moving lines than a flat one): build it in 3D (kit/three.js, or a ray-marched kit/gl.js pass), not as 2D layers
  - pull out at 23.2 %/s (-64.3% over the shot)
  - motion comes in surges (peaks 2.77x the median): moves start and land on events, hold between
  - bright light blooms (0.50 of the highlight's level 6-24 px around it): colour past 1 and a bloom pass, not a canvas shadow

## 7_5 (7.5-8.7 s)

![keys](7_5-keys.jpg)
![flow](7_5-flow.jpg)
![track: pan x blue, pan y green, zoom orange, roll red](7_5-track.png)

- motion: speed 358.4 px/s, pan [1.5, -1.0], zoom 0.3 %/s, roll 0.2 deg/s, spin 1.7 deg/s, surges 2.02, perspective 0.021
- linework: 0.0311 of the frame, 7.0383 px wide, hatched 0.0497, 3.5767 bits of orientation, frequency 0.1108, 21,479 px of line
- finish: glow 0.5463, fringe -0.0067 px, grain 2.125; colour: luma 136.2, highlights 0.2624, saturated 0.1082

  - bright light blooms (0.55 of the highlight's level 6-24 px around it): colour past 1 and a bloom pass, not a canvas shadow

## 8_7 (8.7-9.7 s)

![keys](8_7-keys.jpg)
![flow](8_7-flow.jpg)
![track: pan x blue, pan y green, zoom orange, roll red](8_7-track.png)

- motion: speed 429.4 px/s, pan [-0.4, 2.9], zoom 25.9 %/s, roll 0.3 deg/s, spin 2.4 deg/s, surges 4.5, perspective 0.015
- linework: 0.0845 of the frame, 5.73 px wide, hatched 0.1652, 3.895 bits of orientation, frequency 0.1078, 58,415 px of line
- finish: glow 0.566, fringe -0.0067 px, grain 3.7833; colour: luma 140.5333, highlights 0.1707, saturated 0.1872

  - hatching: 17% of the frame is dense parallel lines: engraving, line width carrying the shade (kit/gl.js hatch, engrave), the lines following the surface where they curve
  - push in at 25.9 %/s (+46.2% over the shot)
  - motion comes in surges (peaks 4.5x the median): moves start and land on events, hold between
  - bright light blooms (0.57 of the highlight's level 6-24 px around it): colour past 1 and a bloom pass, not a canvas shadow

## 9_7 (9.7-18.5 s)

![keys](9_7-keys.jpg)
![flow](9_7-flow.jpg)
![track: pan x blue, pan y green, zoom orange, roll red](9_7-track.png)

- motion: speed 181.3 px/s, pan [-2.4, 0.5], zoom -0.5 %/s, roll -0.2 deg/s, spin 1.4 deg/s, surges 2.0, perspective 0.098
- linework: 0.0079 of the frame, 3.76 px wide, hatched 0.0082, 3.1717 bits of orientation, frequency 0.0967, 5,425 px of line
- finish: glow 0.1277, fringe 0.012 px, grain 0.6167; colour: luma 14.85, highlights 0.0004, saturated 0.0319

  - a camera moving through a scene (a perspective fit explains 10% more of the moving lines than a flat one): build it in 3D (kit/three.js, or a ray-marched kit/gl.js pass), not as 2D layers

## 18_5 (18.5-21.269 s)

![keys](18_5-keys.jpg)
![flow](18_5-flow.jpg)
![track: pan x blue, pan y green, zoom orange, roll red](18_5-track.png)

- motion: speed 168.6 px/s, pan [-11.9, 1.6], zoom -4.1 %/s, roll -0.4 deg/s, spin 0.1 deg/s, surges 2.22, perspective 0.106
- linework: 0.0026 of the frame, 4.2983 px wide, hatched 0.0017, 3.12 bits of orientation, frequency 0.0903, 1,835 px of line
- finish: glow 0.2997, fringe -0.08 px, grain 0.3917; colour: luma 8.25, highlights 0.0007, saturated 0.0054

  - a camera moving through a scene (a perspective fit explains 11% more of the moving lines than a flat one): build it in 3D (kit/three.js, or a ray-marched kit/gl.js pass), not as 2D layers
  - pull out at 4.1 %/s (-64.3% over the shot)
  - bright light blooms (0.30 of the highlight's level 6-24 px around it): colour past 1 and a bloom pass, not a canvas shadow


