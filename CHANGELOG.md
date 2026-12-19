# AE Studio integration changelog

Base: [main 1b287a6](https://github.com/Sorosjenaka/Skill-AE-edit/commit/1b287a6b040ff375cf6c5e3ddd5fdffdba468e33). This is a local integration, not an upstream release. The [_astra_repo_audit.json](_astra_repo_audit.json) documents the pinned **pre-fix** state; historical evidence is not relabeled as current failures.

## Before and after

| Area | Before | Integrated result | Proof level |
|---|---|---|---|
| Inventory and docs | 85 numbered modules, stale routing/listings, six invalid unnumbered headers, two runtime mirror drifts | 85 retained; 45 loader entries resolve, 279 headers parse, 46 canonical JSX + 46 mirrors match; relative or clearly unbundled references in changed docs | Static |
| Cadence, safety and finish | Some routes defaulted to 60; QA could override explicit 60 and rewrite authored keyframe sides; generic finish could touch artist layers | 30 remains default; opt-in studio60 survives QA, including vertical and Dept 39 paths; HOLD/Bezier and non-owned layers preserved; mode-aware finish | Host mocks |
| Bounds and safe areas | Position correction could use the layer's own scale and push into unsafe space; projected bounds were overconfident | Parent-aware supported cases, asymmetric 9:16 margins, collision rollback, explicit unknown result for unsupported/animated/projected cases | Host mocks, not visual measurement |
| Fingerprint input | JSON text evaluated as code | Strict, dependency-free ES3 data parser, BOM and shipped config compatibility, representative Dept 39 round-trip; malformed data rejected | Isolated benign parser tests |
| Living Images | Related but fragmented parallax, exposure, expression, fake-3D, and ink tools | Added connected living-cutout controls, conservative projection, tactile cadence, matte/spin, and ink wrapper across 23/25/34/80/83 without duplicate modules | Host mocks |
| Text | Related kinetic text, fonts and 3D controls without the new reusable contracts | Mirrored 03/15/20 additions for live optical reflow, font discovery/substitution guard, editable digit reels and linked compound repeater | Host mocks |
| Authoring and research | Competing legacy SOP guidance and uneven source evidence | Additive routing, root SOP, verified creator/Adobe reference notes, no tutorial media included | Static and source evidence |

Claims intentionally not made: no native AE 2026 render, full application/plugin compatibility, Windows verification, end-to-end production media test, fresh-machine Collect Files test, or comprehensive rewrite of all 85 modules. Match-name candidates still require native inspection. Layer geometry that cannot be safely measured is reported, not silently auto-fixed. Only the 85 numbered modules received complete source inventory; other skills received header checks.

## Reproduce the checks

From the checkout root, run `node tests/run-ae-studio-checks.cjs` with Node 24 and `python3` plus PyYAML already available. The runner invokes all four suites below and stops on the first failure. Check the diff separately:

    git diff --check BASE HEAD
    node tests/ae-studio-audit-static.cjs .
    node --test tests/ae-studio-phase1.test.cjs tests/ae-studio-json.test.cjs
    node ae_studio_40dept/_tools/test_living_images.cjs
    node --expose-internals ae_studio_40dept/_tools/test_text_mastery.cjs

Replace BASE with the pinned revision above. The JavaScript fixtures use isolated host mocks, not the Adobe application. See [source evidence](docs/ae-studio/reference-evidence.md) for creator segments, Adobe references, and what is demonstrated versus inferred. No packages installed or remote operations used by these verification commands.
