import fs from "node:fs";
import path from "node:path";

/**
 * Reusable ElevenLabs multi-speaker narration generator (`eleven_v4` @ 1.0x).
 *
 * Usage:
 *   node generate_voices_template.mjs --plan clips.json --out-dir ./assets/audio/clips [--env ./.env.local]
 *
 * `clips.json` supports either an array of `{ id, speaker, text }` objects
 * or `{ model_id, language_code, voices: { key: voiceId }, clips: [...] }`.
 */

const DEFAULT_VOICES = {
  nar: "cjVigY5qzO86Huf0OWal", // Eric - warm conversational storyteller
  gen: "nPczCjzI2devNBz1zQrb", // Brian - deep authoritative antagonist / skeptic
  sci: "onwK4e9ZLuTAKqWW03F9", // Daniel - calm crisp expert
};

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    if (argv[i].startsWith("--") && i + 1 < argv.length) {
      args[argv[i].slice(2)] = argv[i + 1];
      i++;
    }
  }
  return args;
}

function loadApiKey(envPath) {
  if (process.env.ELEVENLABS_API_KEY) return process.env.ELEVENLABS_API_KEY.trim();
  const candidates = envPath ? [envPath] : [".env.local", "../.env.local"];
  for (const p of candidates) {
    const resolved = path.resolve(p);
    if (!fs.existsSync(resolved)) continue;
    const lines = fs.readFileSync(resolved, "utf-8").split(/\r?\n/);
    for (const line of lines) {
      const m = line.match(/^\s*ELEVENLABS_API_KEY\s*=\s*(.+?)\s*$/);
      if (m) return m[1].replace(/^['"]|['"]$/g, "").trim();
    }
  }
  return "";
}

async function generateClip(clip, cfg, apiKey, outDir) {
  const speaker = clip.speaker || "nar";
  const voiceId = cfg.voices[speaker] || cfg.voices.nar;
  const outMp3 = path.join(outDir, `${clip.id}.mp3`);
  const resp = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=mp3_44100_128`, {
    method: "POST",
    headers: {
      "xi-api-key": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text: clip.text,
      model_id: cfg.model_id,
      language_code: cfg.language_code,
      voice_settings: {
        stability: speaker === "nar" ? 0.42 : 0.35,
        similarity_boost: 0.78,
        style: 0.35,
        use_speaker_boost: true,
        speed: 1.0,
      },
    }),
  });

  if (!resp.ok) {
    const body = await resp.text();
    throw new Error(`HTTP ${resp.status} for ${clip.id}: ${body}`);
  }
  const buf = Buffer.from(await resp.arrayBuffer());
  fs.writeFileSync(outMp3, buf);
  return { id: clip.id, bytes: buf.length, path: outMp3 };
}

async function main() {
  const args = parseArgs(process.argv);
  if (!args.plan || !args["out-dir"]) {
    console.error("Usage: node generate_voices_template.mjs --plan clips.json --out-dir <dir> [--env .env.local]");
    process.exit(1);
  }

  const apiKey = loadApiKey(args.env);
  if (!apiKey) {
    console.error("Missing ELEVENLABS_API_KEY in environment or .env.local");
    process.exit(1);
  }

  const rawPlan = JSON.parse(fs.readFileSync(path.resolve(args.plan), "utf-8"));
  const cfg = Array.isArray(rawPlan)
    ? { model_id: "eleven_v4", language_code: "id", voices: DEFAULT_VOICES, clips: rawPlan }
    : {
        model_id: rawPlan.model_id || "eleven_v4",
        language_code: rawPlan.language_code || "id",
        voices: { ...DEFAULT_VOICES, ...(rawPlan.voices || {}) },
        clips: rawPlan.clips || [],
      };

  const outDir = path.resolve(args["out-dir"]);
  fs.mkdirSync(outDir, { recursive: true });

  const manifest = [];
  for (const clip of cfg.clips) {
    const res = await generateClip(clip, cfg, apiKey, outDir);
    manifest.push({ ...clip, ...res });
    console.log(`VO_OK ${res.id} bytes=${res.bytes}`);
  }
  fs.writeFileSync(path.join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2), "utf-8");
  console.log(`ALL_${cfg.clips.length}_CLIPS_OK`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
