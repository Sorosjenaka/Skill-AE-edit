$ErrorActionPreference = "Stop"

$AE_RENDER = "C:\Program Files\Adobe\Adobe After Effects 2026\Support Files\aerender.exe"
$ROOT      = "C:\Users\Refalia\Downloads\Video Motion\wakaf_editorial_studio"
$PROJ      = "$ROOT\Wakaf_Produktif_Editorial_V4_9x16_AE2026.aep"
$COMP      = "Wakaf_Produktif_V4_9x16_AE2026"
$AUDIO     = "$ROOT\audio_v3\wakaf_v3_master_48k.wav"
$TMP_AE    = "$ROOT\_tmp_wakaf_v4_ae_render.mp4"
$OUT_MP4   = "C:\Users\Refalia\Downloads\Video Motion\Wakaf_Produktif_Editorial_V4_AE2026_9x16_1080x1920_30fps.mp4"

try {
    Remove-Item $TMP_AE -Force -ErrorAction SilentlyContinue
    Remove-Item $OUT_MP4 -Force -ErrorAction SilentlyContinue

    Write-Host "[1/2] Rendering AE 2026 16-bit 9:16 Master V4 (MFR ON + H.264 15 Mbps low-storage temp)..."
    & $AE_RENDER -project $PROJ -comp $COMP -mfr ON 100 -OMtemplate "H.264 - Match Render Settings - 15 Mbps" -output $TMP_AE -mem_usage 40 65
    if ($LASTEXITCODE -ne 0 -or !(Test-Path $TMP_AE)) {
        throw "aerender.exe failed with exit code $LASTEXITCODE"
    }

    Write-Host "[2/2] Muxing AE 2026 9:16 Video V4 + Indonesian VO & earshot SFX Master (CRF 19 + Subtle Grain + Post-AAC Limiter)..."
    & ffmpeg -y -threads 4 `
        -i $TMP_AE `
        -i $AUDIO `
        -map 0:v:0 -map 1:a:0 `
        -vf "unsharp=3:3:0.30:3:3:0.0,noise=alls=2:allf=t" `
        -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -movflags +faststart `
        -c:a aac -b:a 192k -ar 48000 -ac 2 `
        -af "highpass=f=38,lowpass=f=15500,alimiter=limit=0.72:attack=0.5:release=30:level=false" `
        $OUT_MP4

    if ($LASTEXITCODE -ne 0 -or !(Test-Path $OUT_MP4)) {
        throw "FFmpeg mux failed with exit code $LASTEXITCODE"
    }

    $mb = [math]::Round((Get-Item $OUT_MP4).Length / 1MB, 2)
    Write-Host "WAKAF_V4_AE2026_DONE: $OUT_MP4 ($mb MB)"
}
finally {
    Write-Host "[CLEANUP] Auto-wiping AE temp render & AE 2026 cache..."
    Remove-Item $TMP_AE -Force -ErrorAction SilentlyContinue
    $aeTemp = "$env:LOCALAPPDATA\Temp\Adobe\After Effects\26.0"
    if (Test-Path $aeTemp) {
        Get-ChildItem $aeTemp -Force -ErrorAction SilentlyContinue | Remove-Item -Recurse -Force -ErrorAction SilentlyContinue
    }
    $freeGB = [math]::Round((Get-PSDrive C).Free / 1GB, 2)
    Write-Host "C_DRIVE_FREE_GB: $freeGB GB"
}
