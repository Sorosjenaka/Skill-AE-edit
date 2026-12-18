import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface SignalStudio3DProps {
  mode: "peanut_hero" | "rlnc_mesh" | "chrome_ribbon";
  localFrame: number;
  width?: number;
  height?: number;
}

/**
 * Deterministic Three.js WebGL Studio Stage
 * Applies light-photorealistic-threejs-sets + animate-chrome-wordmarks lighting discipline:
 * - ACESFilmicToneMapping @ exposure 1.02 (ZERO blown-out highlight clipping)
 * - Soft overhead studio softbox + subtle cobalt rim + grounded architectural floor
 * - Procedural studio envMap built via PMREMGenerator so brushed titanium/chrome reflects realistic dark horizon between bright studio bands
 */
export const SignalStudio3D: React.FC<SignalStudio3DProps> = ({
  mode,
  localFrame,
  width = 1920,
  height = 1080,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    group: THREE.Group;
    pulses: { mesh: THREE.Mesh; start: THREE.Vector3; end: THREE.Vector3; speed: number; offset: number }[];
    rings: THREE.Mesh[];
    rimLight: THREE.PointLight;
  } | null>(null);

  // Build procedural studio HDR-like environment texture (dark horizon between two bright studio softboxes!)
  const createStudioEnv = (renderer: THREE.WebGLRenderer) => {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x0b0f18);

    // Overhead broad softbox (cool studio white — controlled luminance, NOT blinding)
    const topBox = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 8),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 1.5, 1.75), side: THREE.DoubleSide })
    );
    topBox.position.set(0, 7, 1);
    topBox.rotation.x = Math.PI / 2;
    envScene.add(topBox);

    // Dark metallic horizon band (MengTo chrome rule: dark band between bright reflections!)
    const leftStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 2.2),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0.55, 0.78, 1.45), side: THREE.DoubleSide })
    );
    leftStrip.position.set(-8, 1.5, -2);
    leftStrip.rotation.y = Math.PI / 2;
    envScene.add(leftStrip);

    const rightStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 1.8),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0.95, 1.0, 1.12), side: THREE.DoubleSide })
    );
    rightStrip.position.set(8, 2.5, 2);
    rightStrip.rotation.y = -Math.PI / 2;
    envScene.add(rightStrip);

    // Subtle cool lower bounce strip
    const floorStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 16),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0.18, 0.24, 0.38), side: THREE.DoubleSide })
    );
    floorStrip.position.set(0, -5, 0);
    floorStrip.rotation.x = -Math.PI / 2;
    envScene.add(floorStrip);

    const envRT = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return envRT.texture;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
    });
    renderer.setPixelRatio(1);
    renderer.setSize(width, height, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const envMap = createStudioEnv(renderer);
    scene.environment = envMap;

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.45, 7.6);
    camera.lookAt(0, 0, 0);

    // Controlled 3-point studio lighting (zero overexposure!)
    const keyLight = new THREE.DirectionalLight(0xeef4ff, 1.45);
    keyLight.position.set(-3.5, 6.0, 5.5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x4b7bff, 4.5, 18, 1.8);
    rimLight.position.set(4.5, 1.8, -2.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x64748b, 0.55);
    fillLight.position.set(4.0, -2.0, 3.0);
    scene.add(fillLight);

    const group = new THREE.Group();
    scene.add(group);

    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xd8e2f2,
      metalness: 0.92,
      roughness: 0.24,
      envMapIntensity: 1.05,
    });

    const obsidianMetalMat = new THREE.MeshStandardMaterial({
      color: 0x161d2c,
      metalness: 0.82,
      roughness: 0.28,
      envMapIntensity: 1.0,
    });

    const cobaltGlowMat = new THREE.MeshStandardMaterial({
      color: 0x4b7bff,
      emissive: 0x2554e8,
      emissiveIntensity: 0.95,
      metalness: 0.3,
      roughness: 0.25,
    });

    const emeraldGlowMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.95,
      metalness: 0.25,
      roughness: 0.25,
    });

    const pulses: { mesh: THREE.Mesh; start: THREE.Vector3; end: THREE.Vector3; speed: number; offset: number }[] = [];
    const rings: THREE.Mesh[] = [];

    if (mode === "peanut_hero") {
      // Seamless single-surface organic Liquid-Chrome Optimum Peanut via smooth C2 LatheGeometry (ZERO cylinder seam!)
      const lathePts: THREE.Vector2[] = [];
      const steps = 96;
      for (let i = 0; i <= steps; i++) {
        const u = (i / steps) * Math.PI; // 0..PI from left pole to right pole
        const y = -Math.cos(u) * 1.82; // longitudinal axis
        const sinU = Math.sin(u);
        // True sculpted concave Optimum peanut waist (seamless C2 brushed satin chrome!)
        const r = Math.max(0.001, sinU * (1.16 - 0.58 * Math.pow(sinU, 3.2)));
        lathePts.push(new THREE.Vector2(r, y));
      }
      const peanutGeo = new THREE.LatheGeometry(lathePts, 72);
      peanutGeo.computeVertexNormals();
      const peanutMesh = new THREE.Mesh(peanutGeo, chromeMat);
      peanutMesh.rotation.z = Math.PI / 2;
      peanutMesh.scale.set(0.86, 0.86, 0.86);
      peanutMesh.position.set(0, -0.16, 0);
      group.add(peanutMesh);

      // Precision orbital titanium calibration ring
      const ringGeo = new THREE.TorusGeometry(2.22, 0.015, 20, 128);
      const ring = new THREE.Mesh(ringGeo, obsidianMetalMat);
      ring.rotation.x = Math.PI * 0.42;
      ring.position.y = -0.16;
      group.add(ring);
      rings.push(ring);

      const accentRingGeo = new THREE.TorusGeometry(2.52, 0.007, 16, 128);
      const accentRing = new THREE.Mesh(accentRingGeo, cobaltGlowMat);
      accentRing.rotation.x = Math.PI * 0.48;
      accentRing.rotation.y = 0.22;
      accentRing.position.y = -0.16;
      group.add(accentRing);
      rings.push(accentRing);

      // Grounded matte architectural studio floor
      const floor = new THREE.Mesh(
        new THREE.CircleGeometry(9, 64),
        new THREE.MeshStandardMaterial({
          color: 0x0d121d,
          metalness: 0.45,
          roughness: 0.62,
        })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = -1.75;
      scene.add(floor);
    } else if (mode === "rlnc_mesh") {
      // Volumetric 3D RLNC Multi-Path Relay Node Constellation centered cleanly in middle void (zero HUD overlap!)
      const nodes: THREE.Vector3[] = [
        new THREE.Vector3(-2.35, 0.12, 0.18),  // 0: Tokyo Primary
        new THREE.Vector3(-1.12, 0.92, -0.45), // 1: Relay N1
        new THREE.Vector3(-0.98, -0.82, 0.52), // 2: Relay S1
        new THREE.Vector3(0.0, 0.0, 0.0),      // 3: RLNC Core Hub
        new THREE.Vector3(1.12, 0.82, 0.45),   // 4: Relay N2
        new THREE.Vector3(1.05, -0.88, -0.38), // 5: Relay S2
        new THREE.Vector3(2.35, 0.08, 0.14),   // 6: US Endpoint
        new THREE.Vector3(0.08, 1.08, 0.32),   // 7: Top Verifier
        new THREE.Vector3(-0.12, -1.12, -0.22),// 8: Bottom Verifier
      ];

      // Core node & edge relays
      nodes.forEach((pos, idx) => {
        const isPrimary = idx === 0 || idx === 3 || idx === 6;
        const r = idx === 3 ? 0.34 : isPrimary ? 0.24 : 0.13;
        const sphere = new THREE.Mesh(
          new THREE.SphereGeometry(r, 32, 32),
          idx === 3 ? chromeMat : isPrimary ? obsidianMetalMat : chromeMat
        );
        sphere.position.copy(pos);
        group.add(sphere);

        if (isPrimary) {
          const halo = new THREE.Mesh(
            new THREE.TorusGeometry(r + 0.14, 0.014, 16, 48),
            idx === 0 ? emeraldGlowMat : cobaltGlowMat
          );
          halo.position.copy(pos);
          halo.rotation.x = Math.PI * 0.35;
          group.add(halo);
          rings.push(halo);
        }
      });

      // Multi-path fiber connections
      const edges: [number, number][] = [
        [0, 1], [0, 2], [0, 3],
        [1, 3], [2, 3], [1, 7], [2, 8],
        [3, 4], [3, 5], [7, 4], [8, 5],
        [4, 6], [5, 6], [3, 6],
        [1, 4], [2, 5],
      ];

      const linePoints: THREE.Vector3[] = [];
      edges.forEach(([a, b], eIdx) => {
        linePoints.push(nodes[a], nodes[b]);
        // Animated RLNC coded packet traveling each edge
        const pMesh = new THREE.Mesh(
          new THREE.SphereGeometry(0.055, 16, 16),
          eIdx % 3 === 0 ? emeraldGlowMat : cobaltGlowMat
        );
        group.add(pMesh);
        pulses.push({
          mesh: pMesh,
          start: nodes[a],
          end: nodes[b],
          speed: 0.045 + (eIdx % 4) * 0.012,
          offset: (eIdx * 0.19) % 1,
        });
      });

      const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0x6088ff,
        transparent: true,
        opacity: 0.32,
      });
      group.add(new THREE.LineSegments(lineGeo, lineMat));

      // Subtle wireframe geodesic containment sphere behind constellation
      const cage = new THREE.Mesh(
        new THREE.IcosahedronGeometry(3.45, 2),
        new THREE.MeshBasicMaterial({
          color: 0x3b66ff,
          wireframe: true,
          transparent: true,
          opacity: 0.055,
        })
      );
      group.add(cage);
    } else {
      // chrome_ribbon finale backdrop: 3 precision tilted brushed-titanium rings with controlled rim reflection
      [2.65, 3.35, 4.15].forEach((radius, idx) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(radius, idx === 0 ? 0.022 : 0.012, 24, 140),
          idx === 1 ? cobaltGlowMat : chromeMat
        );
        ring.rotation.x = Math.PI * (0.38 + idx * 0.09);
        ring.rotation.y = (idx - 1) * 0.35;
        group.add(ring);
        rings.push(ring);
      });
    }

    stateRef.current = { renderer, scene, camera, group, pulses, rings, rimLight };

    return () => {
      envMap.dispose();
      renderer.dispose();
      stateRef.current = null;
    };
  }, [mode, width, height]);

  useEffect(() => {
    const st = stateRef.current;
    if (!st) return;
    const t = localFrame / 30;

    if (mode === "peanut_hero") {
      // Smooth studio turntable + subtle dolly-in breathing
      st.group.rotation.y = -0.35 + t * 0.55;
      st.group.rotation.x = Math.sin(t * 1.1) * 0.08;
      st.group.position.y = Math.sin(t * 1.6) * 0.06;
      st.camera.position.z = 7.4 - t * 0.35;
      st.rimLight.position.x = Math.cos(t * 1.4) * 4.5;
      st.rings.forEach((r, idx) => {
        r.rotation.z = t * (idx === 0 ? 0.4 : -0.65);
      });
    } else if (mode === "rlnc_mesh") {
      st.group.rotation.y = -0.22 + t * 0.32;
      st.group.rotation.x = 0.1 + Math.sin(t * 0.9) * 0.06;
      st.camera.position.z = 7.2 - t * 0.25;
      st.pulses.forEach((p) => {
        const frac = (p.offset + localFrame * p.speed) % 1;
        p.mesh.position.lerpVectors(p.start, p.end, frac);
      });
      st.rings.forEach((r, idx) => {
        r.rotation.z = t * (0.9 + idx * 0.25);
      });
    } else {
      st.group.rotation.y = t * 0.28;
      st.rings.forEach((r, idx) => {
        r.rotation.z = t * (idx % 2 === 0 ? 0.45 : -0.35);
      });
    }

    st.renderer.render(st.scene, st.camera);
  }, [localFrame, mode]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
};
