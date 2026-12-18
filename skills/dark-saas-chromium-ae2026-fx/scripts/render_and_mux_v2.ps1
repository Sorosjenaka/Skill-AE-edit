$ErrorActionPreference = "Stop"
$ROOT = "c:\Users\Refalia\Downloads\Video Motion"
$AEP = "$ROOT\pvium_ae_studio\projects\Pvium_P2ID_KOL_V2_DarkAE2026.aep"
$MOV = "$ROOT\pvium_ae_studio\kol_dark_v2\render_prores.mov"
$WAV = "$ROOT\pvium_ae_studio\kol_dark_v2\gemini_human_master.wav"
$OUT = "$ROOT\Pvium_P2ID_KOL_V2_DarkSaaS_AE2026_1080p_30fps.mp4"
$AERENDER = "C:\Program Files\Adobe\Adobe After Effects 2026\Support Files\aerender.exe"

Remove-Item $MOV -ErrorAction SilentlyContinue

Write-Output "=== STEP 1: AE 2026 CPU-SAFE RENDER (Crimson Rite ProRes 422, 103.87s @ 30fps) ==="
& $AERENDER -project $AEP -comp "PVIUM_P2ID_KOL_DARK_V2" -RStemplate "Best Settings" -OMtemplate "High Quality" -mem_usage 40 65 -output $MOV
if ($LASTEXITCODE -ne 0 -or !(Test-Path $MOV)) { throw "aerender failed with exit $LASTEXITCODE" }

Write-Output "=== STEP 2: FFMPEG CPU-SAFE H.264 CRF 18 + CLEAN AUDIO MUX ==="
$ErrorActionPreference = "Continue"
& ffmpeg -y -threads 4 -i $MOV -i $WAV -map 0:v:0 -map 1:a:0 -dn -map_metadata -1 `
  -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -movflags +faststart `
  -af "highpass=f=38,lowpass=f=15500,alimiter=limit=0.72:attack=0.5:release=30:level=false" `
  -c:a aac -b:a 192k -ar 48000 -shortest $OUT
if ($LASTEXITCODE -ne 0 -or !(Test-Path $OUT)) { throw "ffmpeg mux failed with exit $LASTEXITCODE" }

Remove-Item $MOV -ErrorAction SilentlyContinue

Write-Output "=== STEP 3: FFPROBE + EBUR128 + CONTACT SHEETS + AUDIT CLIPS ==="
& ffprobe -v error -show_entries format=duration,size:stream=index,codec_type,codec_name,width,height,r_frame_rate,sample_rate -of compact $OUT
(& ffmpeg -hide_banner -threads 4 -i $OUT -af "ebur128=peak=true" -f null - 2>&1) | Select-String -Pattern "Integrated loudness|I:|True peak|Peak:" | Select-Object -Last 6
(& ffmpeg -hide_banner -threads 4 -i $OUT -vf "blackdetect=d=0.6:pix_th=0.05" -f null - 2>&1) | Select-String -Pattern "black_start"

& ffmpeg -y -v error -threads 4 -i $OUT -vf "fps=36/103.8,scale=480:270,drawtext=text='%{pts\:hms}':x=8:y=8:fontsize=18:fontcolor=white:box=1:boxcolor=black@0.75,tile=6x6" -frames:v 1 "$ROOT\pvium_ae_studio\kol_dark_v2\final_qc_rite_36up.jpg"
& ffmpeg -y -v error -threads 4 -ss 0 -t 18 -i $OUT -c copy "$ROOT\pvium_ae_studio\kol_dark_v2\audit_rite_1_open.mp4"
& ffmpeg -y -v error -threads 4 -ss 45 -t 20 -i $OUT -c copy "$ROOT\pvium_ae_studio\kol_dark_v2\audit_rite_2_escrow.mp4"
& ffmpeg -y -v error -threads 4 -ss 88 -t 16 -i $OUT -c copy "$ROOT\pvium_ae_studio\kol_dark_v2\audit_rite_3_finale.mp4"

Write-Output "=== ALL DONE ==="
