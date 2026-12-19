# ============================================================================
# OPTIMUM P30 24S — HEADLESS AERENDER + FFMPEG MUX (TRY/FINALLY)
# ============================================================================
$ErrorActionPreference = "Stop"

$projDir   = "c:\Users\Refalia\Downloads\Video Motion\optimum_p30_24s"
$aepPath   = "$projDir\ae\Optimum_P30_24s_AE2026.aep"
$audioPath = "$projDir\audio\orig_audio_48k.wav"
$tmpVideo  = "$projDir\ae\_tmp_opt_p30.mp4"
$finalMp4  = "$projDir\Optimum_P30_Relay_24s_v4_ANIME_FINAL.mp4"
$aerender  = "C:\Program Files\Adobe\Adobe After Effects 2026\Support Files\aerender.exe"
$ffmpeg    = "C:\Users\Refalia\.local\bin\ffmpeg.EXE"
if (-not (Test-Path $ffmpeg)) { $ffmpeg = "ffmpeg" }

if (Test-Path $tmpVideo) { Remove-Item -Force $tmpVideo }
if (Test-Path $finalMp4) { Remove-Item -Force $finalMp4 }

try {
    Write-Host "=== [1/2] AERENDER 1920x1080 @ 30fps (16-bit) ==="
    & $aerender -project $aepPath -comp "OPTIMUM_P30_24S_MASTER" `
        -OMtemplate "H.264 - Match Render Settings - 15 Mbps" `
        -output $tmpVideo -v ERRORS_AND_PROGRESS
    if ($LASTEXITCODE -ne 0 -or -not (Test-Path $tmpVideo)) {
        throw "aerender failed with exit code $LASTEXITCODE"
    }

    Write-Host "=== [2/2] FFMPEG FINAL ENCODE + 48kHz ORIGINAL AUDIO MUX ==="
    & $ffmpeg -y -threads 4 -i $tmpVideo -i $audioPath `
        -map 0:v:0 -map 1:a:0 `
        -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -r 30 -movflags +faststart `
        -af "highpass=f=30,alimiter=limit=0.72:attack=0.5:release=30:level=false" `
        -c:a aac -b:a 192k -ar 48000 -ac 2 `
        -shortest $finalMp4
    if ($LASTEXITCODE -ne 0 -or -not (Test-Path $finalMp4)) {
        throw "ffmpeg mux failed with exit code $LASTEXITCODE"
    }
    Write-Host "=== [OK] FINAL MP4 READY: $finalMp4 ==="
}
finally {
    if (Test-Path $tmpVideo) { Remove-Item -Force $tmpVideo -ErrorAction SilentlyContinue }
    $aeTemp = "$env:LOCALAPPDATA\Temp\Adobe\After Effects\26.0"
    if (Test-Path $aeTemp) { Remove-Item -Recurse -Force "$aeTemp\*" -ErrorAction SilentlyContinue }
}
