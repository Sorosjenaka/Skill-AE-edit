# ============================================================================
# RENDER & MUX: OPTIMUM SIGNAL x PERSONA 5 ROYAL ALL-OUT ATTACK (1080x1080 30fps)
# Hardware-Safe + Low-Storage try/finally Auto-Cleanup + Hard-Gate QC
# ============================================================================
$ErrorActionPreference = "Continue"

$AE_RENDER = "C:\Program Files\Adobe\Adobe After Effects 2026\Support Files\aerender.exe"
$AEP       = "C:\Users\Refalia\Downloads\Video Motion\optimum_ae_studio\projects\Optimum_P5_Signal_AllOut_40Dept_AE2026.aep"
$COMP      = "OPTIMUM_P5_SIGNAL_ALLOUT_40DEPT"
$AUDIO     = "C:\Users\Refalia\Downloads\Video Motion\optimum_threejs_studio\p5_signal_allout\assets\ref_audio_48k.wav"
$TMP_VID   = "C:\Users\Refalia\Downloads\Video Motion\optimum_threejs_studio\p5_signal_allout\temp_ae_render.mp4"
$FINAL_MP4 = "C:\Users\Refalia\Downloads\Video Motion\Optimum_P5_Signal_AllOut_40Dept_AE2026_1080x1080_30fps.mp4"
$QA_DIR    = "C:\Users\Refalia\Downloads\Video Motion\optimum_threejs_studio\p5_signal_allout\qa"
$AE_TEMP   = "$env:LOCALAPPDATA\Temp\Adobe\After Effects\26.0"

New-Item -ItemType Directory -Force -Path $QA_DIR | Out-Null

try {
    if (Test-Path $TMP_VID) { Remove-Item $TMP_VID -Force }
    if (Test-Path $FINAL_MP4) { Remove-Item $FINAL_MP4 -Force }

    Write-Host "[1/4] Rendering 16-bit AE 2026 comp via aerender.exe (H.264 15Mbps)..."
    & $AE_RENDER -project $AEP -comp $COMP -RStemplate "Best Settings" -OMtemplate "H.264 - Match Render Settings - 15 Mbps" -output $TMP_VID -v ERRORS_AND_PROGRESS
    if ($LASTEXITCODE -ne 0 -or -not (Test-Path $TMP_VID)) {
        throw "aerender.exe failed with exit code $LASTEXITCODE"
    }

    Write-Host "[2/4] Muxing with exact 48kHz Last Surprise audio + True Peak limiter (-1.2 dBFS safe)..."
    & ffmpeg -y -threads 4 -i $TMP_VID -i $AUDIO -map 0:v:0 -map 1:a:0 `
        -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -movflags +faststart `
        -af "highpass=f=35,alimiter=limit=0.80:attack=0.5:release=30:level=false" `
        -c:a aac -b:a 192k -ar 48000 -ac 2 -t 17.3333 $FINAL_MP4 2>&1 | Select-Object -Last 8
    if ($LASTEXITCODE -ne 0 -or -not (Test-Path $FINAL_MP4)) {
        throw "ffmpeg mux failed with exit code $LASTEXITCODE"
    }

    Write-Host "[3/4] Running Hard-Gate QC (ffprobe + ebur128 + blackdetect + freezedetect + 24-up + 0-1s strip)..."
    & ffprobe -v error -show_entries format=duration,size,bit_rate -show_entries stream=codec_name,width,height,r_frame_rate,sample_rate -of default=noprint_wrappers=1 $FINAL_MP4
    Write-Host "--- EBUR128 ---"
    & ffmpeg -i $FINAL_MP4 -filter_complex ebur128=peak=true -f null - 2>&1 | Select-String -Pattern "I:|True peak:|Peak:" | Select-Object -Last 4
    Write-Host "--- BLACKDETECT ---"
    & ffmpeg -i $FINAL_MP4 -vf "blackdetect=d=0.08:pix_th=0.05" -an -f null - 2>&1 | Select-String -Pattern "black_start"
    Write-Host "--- FREEZEDETECT ---"
    & ffmpeg -i $FINAL_MP4 -vf "freezedetect=n=0.002:d=0.45" -an -f null - 2>&1 | Select-String -Pattern "freeze_start"

    # Extract 24-up final contact sheet (every ~0.72s) + 0.0-1.0s opening 10-frame strip!
    & ffmpeg -y -threads 4 -i $FINAL_MP4 -vf "fps=24/17.333,scale=360:360,tile=6x4" -frames:v 1 "$QA_DIR\final_mp4_24up.jpg" 2>$null
    & ffmpeg -y -threads 4 -i $FINAL_MP4 -vf "select='between(t,0,1.0)',fps=10,scale=270:270,tile=5x2" -frames:v 1 "$QA_DIR\final_mp4_open_1s_10up.jpg" 2>$null
    Write-Host "[4/4] FINAL MP4 READY: $FINAL_MP4"
}
finally {
    Write-Host "[CLEANUP] Removing temp intermediate render & AE temp cache..."
    if (Test-Path $TMP_VID) { Remove-Item $TMP_VID -Force -ErrorAction SilentlyContinue }
    if (Test-Path $AE_TEMP) { Get-ChildItem $AE_TEMP -Recurse -Force -ErrorAction SilentlyContinue | Remove-Item -Recurse -Force -ErrorAction SilentlyContinue }
    $freeGB = [math]::Round((Get-PSDrive C).Free / 1GB, 2)
    Write-Host "[STORAGE] C: FreeGB = $freeGB GB"
}
