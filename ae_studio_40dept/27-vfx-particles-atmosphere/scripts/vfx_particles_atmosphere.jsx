// ============================================================================
// AE_STUDIO_40DEPT — Department 27: Native 3D Particles & Atmospheric Bokeh
// DNA: jayd3nfx (cX3Mnao6JJY), SonduckFilm (3qtxzm-INHI, kNXOtMNYcM4)
//
// 100% PLUGIN-FREE (ZERO Trapcode Particular required!):
//   Uses native After Effects `CC Particle World` (camera-aware true 3D!)
//   and GPU-safe feathered bokeh shapes to produce:
//   - create3DAmbientDustField(): Floating 3D studio dust motes responding
//     automatically to your comp's 3D Camera Rig!
//   - createRisingEmbersField(): Glowing warm amber/crimson embers rising
//     with gentle turbulence (negative gravity + velocity drift + ADD Glow).
//   - create3DBokehOrbsLayer(): Soft depth-blurred foreground & background
//     bokeh light orbs adding instant optical luxury to dark obsidian scenes.
// ============================================================================

(function (S) {
    S.Particles3D = {};

    function _configureParticleWorld(layer, cfg) {
        var pw = S.addEffect(layer, "CC Particle World", cfg.fxName || "Studio_3D_Particles");
        // Disable ugly debug floor grid / axis / horizon overlays!
        S.safeSet(pw, "CC Particle World-0002", 0, "gridOff");
        S.safeSet(pw, "CC Particle World-0003", 0, "horizonOff");
        S.safeSet(pw, "CC Particle World-0004", 0, "axisBoxOff");
        S.safeSet(pw, "CC Particle World-0005", 0, "motionPathOff");

        S.safeSet(pw, "CC Particle World-0008", cfg.birthRate, "birthRate");
        S.safeSet(pw, "CC Particle World-0009", cfg.longevity, "longevity");

        // Producer Volume (wide 3D box surrounding the scene)
        S.safeSet(pw, "CC Particle World-0011", cfg.posX || 0, "prodPosX");
        S.safeSet(pw, "CC Particle World-0012", cfg.posY || 0, "prodPosY");
        S.safeSet(pw, "CC Particle World-0013", cfg.posZ || 0, "prodPosZ");
        S.safeSet(pw, "CC Particle World-0014", cfg.radX || 1.25, "radX");
        S.safeSet(pw, "CC Particle World-0015", cfg.radY || 0.75, "radY");
        S.safeSet(pw, "CC Particle World-0016", cfg.radZ || 1.15, "radZ");

        // Physics (Animation Type 3 = Twirl / 5 = Fire / 7 = Jet / 1 = Explosive)
        S.safeSet(pw, "CC Particle World-0019", cfg.animType || 3, "animType");
        S.safeSet(pw, "CC Particle World-0020", cfg.velocity || 0.14, "velocity");
        S.safeSet(pw, "CC Particle World-0022", cfg.gravity || 0.0, "gravity");
        S.safeSet(pw, "CC Particle World-0023", cfg.resistance || 0.35, "resistance");

        // Particle Shape (4 = Faded Sphere — soft cinema dust/bokeh!)
        S.safeSet(pw, "CC Particle World-0032", cfg.particleType || 4, "fadedSphere");
        S.safeSet(pw, "CC Particle World-0034", cfg.birthSize || 0.018, "birthSize");
        S.safeSet(pw, "CC Particle World-0035", cfg.deathSize || 0.012, "deathSize");
        S.safeSet(pw, "CC Particle World-0036", 65, "sizeVariation");
        S.safeSet(pw, "CC Particle World-0037", cfg.maxOpacity || 58, "maxOpacity");
        S.safeSet(pw, "CC Particle World-0041", S.safeColor(cfg.birthColor || "offWhite"), "birthCol");
        S.safeSet(pw, "CC Particle World-0042", S.safeColor(cfg.deathColor || S.tokens.palette.defaultSceneAccent), "deathCol");
        return pw;
    }

    // 1. Camera-Aware 3D Ambient Dust Field (CC Particle World — pre-rolled -3s so Frame 0 is ALREADY populated!)
    S.Particles3D.create3DAmbientDustField = function (comp, opts) {
        var o = opts || {};
        var dust = comp.layers.addSolid(S.safeColor("obsidianDeep"), o.name || "VFX_3D_AMBIENT_DUST", comp.width, comp.height, 1.0, comp.duration + 4.0);
        // Pre-roll startTime by -3.5s so particles are already floating naturally at Frame 0!
        dust.startTime = -3.5;
        dust.inPoint = (o.inPoint !== undefined) ? o.inPoint : 0;
        dust.outPoint = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        dust.blendingMode = BlendingMode.SCREEN;
        dust.transform.opacity.setValue(o.opacity || 65);

        _configureParticleWorld(dust, {
            fxName: "3D_Dust_Motes",
            birthRate: o.birthRate || 1.6,
            longevity: 5.5,
            radX: 1.35,
            radY: 0.85,
            radZ: 1.4,
            animType: 3, // Twirl drift
            velocity: 0.08,
            gravity: -0.012,
            resistance: 0.5,
            particleType: 4, // Faded Sphere
            birthSize: o.birthSize || 0.016,
            deathSize: 0.008,
            maxOpacity: 54,
            birthColor: "offWhite",
            deathColor: o.accentColor || S.tokens.palette.defaultSceneAccent
        });

        S.log("[Dept27-Particles3D] Created camera-aware 3D Ambient Dust Field (pre-rolled -3.5s)");
        return dust;
    };

    // 2. Rising Glowing Embers / Sparks Field (CC Particle World + 16-bit Glow)
    S.Particles3D.createRisingEmbersField = function (comp, opts) {
        var o = opts || {};
        var emb = comp.layers.addSolid(S.safeColor("obsidianDeep"), o.name || "VFX_3D_RISING_EMBERS", comp.width, comp.height, 1.0, comp.duration + 4.0);
        emb.startTime = -3.0;
        emb.inPoint = (o.inPoint !== undefined) ? o.inPoint : 0;
        emb.outPoint = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        emb.blendingMode = BlendingMode.ADD;
        emb.transform.opacity.setValue(o.opacity || 84);

        _configureParticleWorld(emb, {
            fxName: "3D_Rising_Embers",
            birthRate: o.birthRate || 2.8,
            longevity: 3.4,
            posY: 0.55,
            radX: 1.2,
            radY: 0.25,
            radZ: 0.9,
            animType: 5, // Fire upward curl
            velocity: 0.28,
            gravity: -0.18,
            resistance: 0.25,
            particleType: 4,
            birthSize: 0.022,
            deathSize: 0.004,
            maxOpacity: 88,
            birthColor: o.birthColor || "amber",
            deathColor: o.deathColor || "crimson"
        });

        S.applyStudioGlow(emb);
        S.log("[Dept27-Particles3D] Created 3D Rising Embers Field");
        return emb;
    };

    // 3. Soft 3D Bokeh Light Orbs (Foreground & Background Depth Atmosphere)
    S.Particles3D.create3DBokehOrbsLayer = function (comp, opts) {
        var o = opts || {};
        var bokeh = comp.layers.addSolid(S.safeColor("obsidianDeep"), o.name || "VFX_3D_BOKEH_ORBS", comp.width, comp.height, 1.0, comp.duration + 4.0);
        bokeh.startTime = -3.5;
        bokeh.inPoint = (o.inPoint !== undefined) ? o.inPoint : 0;
        bokeh.outPoint = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        bokeh.blendingMode = BlendingMode.SCREEN;
        bokeh.transform.opacity.setValue(o.opacity || 36);

        _configureParticleWorld(bokeh, {
            fxName: "3D_Bokeh_Orbs",
            birthRate: o.birthRate || 0.45,
            longevity: 6.5,
            radX: 1.4,
            radY: 0.85,
            radZ: 1.2,
            animType: 3,
            velocity: 0.05,
            gravity: -0.008,
            resistance: 0.6,
            particleType: 4,
            birthSize: o.birthSize || 0.14,
            deathSize: o.deathSize || 0.18,
            maxOpacity: 32,
            birthColor: o.accentColor || S.tokens.palette.defaultSceneAccent,
            deathColor: "offWhite"
        });

        var gb = S.addEffect(bokeh, "ADBE Gaussian Blur 2", "Bokeh_Optical_Softness");
        S.safeSet(gb, "ADBE Gaussian Blur 2-0001", o.blurPx || 24, "blur");

        S.log("[Dept27-Particles3D] Created 3D Soft Bokeh Orbs layer");
        return bokeh;
    };

})(AEStudio);
