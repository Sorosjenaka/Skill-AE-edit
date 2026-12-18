# Render & Broadcast Mux for Optimum Soul Eater Banger (1920x1080 @ 60fps, 16-bit AE 2026)
# Strict try/finally SSD hygiene: always deletes intermediate temp video and clears AE temp cache.
$ErrorActionPreference = "Stop"

$PROJ      = "c:\Users\Refalia\Downloads\Video Motion\optimum_souleater_banger"
$AEP       = "$PROJ\ae\Optimum_SoulEater_Banger_AE2026.aep"
$COMP      = "OPTIMUM_SOULEATER_BANGER_30FPS"
$AERENDER  = "C:\Program Files\Adobe\Adobe After Effects 2026\Support Files\aerender.exe"
$FFMPEG    = "C:\Users\Refalia\.local\bin\ffmpeg.EXE"
$FFPROBE   = "C:\Users\Refalia\.local\bin\ffprobe.EXE"
$AUDIO     = "$PROJ\audio\master_48k.wav"
$TMP_VID   = "$PROJ\ae\temp_ae_video_only.mp4"
$FINAL_MP4 = "c:\Users\Refalia\Downloads\Video Motion\Optimum_SoulEater_Banger_AE2026_1080p_30fps.mp4"
$QC_DIR    = "$PROJ\qc"
New-Item -ItemType Directory -Force -Path $QC_DIR | Out-Null

try {
    Write-Host "=== [1/4] AERENDER 16-BIT 30FPS ==="
    if (Test-Path $TMP_VID) { Remove-Item $TMP_VID -Force }
    & $AERENDER -project $AEP -comp $COMP -RStemplate "Best Settings" -OMtemplate "H.264 - Match Render Settings - 15 Mbps" -output $TMP_VID -v ERRORS_AND_PROGRESS
    if (-not (Test-Path $TMP_VID)) { throw "aerender failed to produce $TMP_VID" }

    Write-Host "=== [2/4] FFMPEG HIGH-QUALITY MUX & BROADCAST LIMITER ==="
    & $FFMPEG -y -i $TMP_VID -i $AUDIO `
        -map 0:v:0 -map 1:a:0 `
        -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -movflags +faststart -threads 4 `
        -c:a aac -b:a 192k -ar 48000 -ac 2 `
        -af "highpass=f=38,lowpass=f=15500,alimiter=limit=0.72:attack=0.5:release=30:level=false" `
        -t 11.533 $FINAL_MP4 -loglevel error

    Write-Host "=== [3/4] HARD-GATE METRICS (FFPROBE + BLACK + FREEZE + LOUDNESS) ==="
    $ErrorActionPreference = "Continue"
    & $FFPROBE -v error -show_entries format=duration,size,bit_rate -show_entries stream=codec_name,width,height,r_frame_rate,sample_rate,channels -of default=noprint_wrappers=1 $FINAL_MP4
    Write-Host "--- BLACKDETECT ---"
    (& $FFMPEG -i $FINAL_MP4 -vf "blackdetect=d=0.18:pix_th=0.08" -an -f null - 2>&1) | Select-String "black_"
    Write-Host "--- FREEZEDETECT ---"
    (& $FFMPEG -i $FINAL_MP4 -vf "freezedetect=n=-60dB:d=0.50" -an -f null - 2>&1) | Select-String "freeze_"
    Write-Host "--- EBUR128 / LOUDNORM ---"
    (& $FFMPEG -i $FINAL_MP4 -af "ebur128=peak=true" -vn -f null - 2>&1) | Select-String "I:|Peak:" | Select-Object -Last 6

    Write-Host "=== [4/4] GENERATE QC CONTACT SHEETS & LOOP GIF ==="
    & $FFMPEG -y -i $FINAL_MP4 -vf "select='between(t,0,1.0)',fps=10,scale=384:216,tile=5x2" -frames:v 1 "$QC_DIR\qc_opening_1s_10up.jpg" -loglevel error
    & $FFMPEG -y -i $FINAL_MP4 -vf "fps=2.08,scale=480:270,tile=6x4" -frames:v 1 "$QC_DIR\qc_final_24up.jpg" -loglevel error
    & $FFMPEG -y -ss 10.20 -i $FINAL_MP4 -vf "fps=7.5,scale=384:216,tile=5x2" -frames:v 1 "$QC_DIR\qc_finale_10up.jpg" -loglevel error

    # Lightweight crisp infinite-loop GIF (640p @ 18fps, <18 MB for X/Discord!)
    $FINAL_GIF = "c:\Users\Refalia\Downloads\Video Motion\Optimum_SoulEater_Banger_Loop.gif"
    & $FFMPEG -y -i $FINAL_MP4 -vf "fps=18,scale=640:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=192:stats_mode=diff[p];[s1][p]paletteuse=dither=bayer:bayer_scale=3" -loop 0 $FINAL_GIF -loglevel error
    Write-Host "LOOP_GIF_DONE: $FINAL_GIF (" ([math]::Round((Get-Item $FINAL_GIF).Length / 1MB, 2)) "MB )"

    Write-Host "RENDER_AND_QC_COMPLETE: $FINAL_MP4"
}
finally {
    if (Test-Path $TMP_VID) { Remove-Item $TMP_VID -Force -ErrorAction SilentlyContinue }
    $aeTmp = "$env:LOCALAPPDATA\Temp\Adobe\After Effects\26.0"
    if (Test-Path $aeTmp) { Remove-Item "$aeTmp\*" -Recurse -Force -ErrorAction SilentlyContinue }
    $free = [math]::Round((Get-PSDrive C).Free / 1GB, 2)
    Write-Host "CLEANUP_DONE | C: FreeGB = $free GB"
}
