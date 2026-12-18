import fs from "node:fs";
import path from "node:path";

function loadApiKey() {
  if (process.env.ELEVENLABS_API_KEY) return process.env.ELEVENLABS_API_KEY.trim();
  const envPath = "D:/Video Experiment/.env.local";
  if (fs.existsSync(envPath)) {
    for (const line of fs.readFileSync(envPath, "utf-8").split(/\r?\n/)) {
      const m = line.match(/^\s*ELEVENLABS_API_KEY\s*=\s*(.+?)\s*$/);
      if (m) return m[1].replace(/^['"]|['"]$/g, "").trim();
    }
  }
  return "";
}

async function synth(clip, cfg, apiKey, outDir) {
  const voiceId = cfg.voices[clip.speaker || "nar"] || cfg.voices.nar;
  const outMp3 = path.join(outDir, `${clip.id}.mp3`);
  const modelsToTry = [cfg.model_id || "eleven_multilingual_v2", "eleven_v4"];

  for (const modelId of modelsToTry) {
    const body = {
      text: clip.text,
      model_id: modelId,
      voice_settings: {
        stability: clip.speaker === "whisp" ? 0.38 : 0.48,
        similarity_boost: 0.78,
        style: clip.speaker === "whisp" ? 0.25 : 0.12,
        use_speaker_boost: true,
        speed: cfg.speed || 1.08,
      },
    };
    if (modelId !== "eleven_multilingual_v2" && cfg.language_code) {
      body.language_code = cfg.language_code;
    }
    const resp = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=mp3_44100_128`,
      {
        method: "POST",
        headers: { "xi-api-key": apiKey, "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }
    );
    if (resp.ok) {
      const buf = Buffer.from(await resp.arrayBuffer());
      fs.writeFileSync(outMp3, buf);
      return { id: clip.id, model: modelId, bytes: buf.length, path: outMp3 };
    }
    const errText = await resp.text();
    console.warn(`Model ${modelId} failed for ${clip.id}: HTTP ${resp.status} ${errText.slice(0, 140)}`);
  }
  throw new Error(`All models failed for ${clip.id}`);
}

async function main() {
  const apiKey = loadApiKey();
  if (!apiKey) throw new Error("Missing ELEVENLABS_API_KEY");
  const planPath = "D:/Video Experiment/VIDEO ANIMASI/sample_eiffel_30s/assets/audio/clips_plan.json";
  const outDir = "D:/Video Experiment/VIDEO ANIMASI/sample_eiffel_30s/assets/audio/clips";
  fs.mkdirSync(outDir, { recursive: true });
  const cfg = JSON.parse(fs.readFileSync(planPath, "utf-8"));
  const results = [];
  for (const clip of cfg.clips) {
    const r = await synth(clip, cfg, apiKey, outDir);
    results.push({ ...clip, ...r });
    console.log(`VO_OK ${r.id} model=${r.model} bytes=${r.bytes}`);
  }
  fs.writeFileSync(path.join(outDir, "manifest.json"), JSON.stringify(results, null, 2));
  console.log(`ALL_${results.length}_CLIPS_READY`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
