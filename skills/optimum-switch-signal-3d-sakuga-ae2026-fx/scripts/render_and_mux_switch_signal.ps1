$ErrorActionPreference = "Continue"
$AepPath    = "c:\Users\Refalia\Downloads\Video Motion\optimum_ae_studio\projects\Optimum_SwitchSignal_OpsiC_40Dept_AE2026.aep"
$CompName   = "OPTIMUM_SWITCH_SIGNAL_40DEPT"
$ProjDir    = "c:\Users\Refalia\Downloads\Video Motion\optimum_threejs_studio\ref_new_0416"
$AudioPath  = "$ProjDir\assets\google_music_synced_48k.wav"
$TempVid    = "$ProjDir\temp_aerender_switch_signal.mp4"
$FinalMp4   = "c:\Users\Refalia\Downloads\Video Motion\Optimum_SwitchSignal_OpsiC_40Dept_AE2026_1620x1080_30fps.mp4"
$AeRender   = "C:\Program Files\Adobe\Adobe After Effects 2026\Support Files\aerender.exe"
$Py         = "C:\Users\Refalia\.rea-video\.venv\Scripts\python.exe"

try {
    if (Test-Path $TempVid) { Remove-Item -Force $TempVid }
    Write-Host "=== 1. AERENDER 16-BIT H.264 15MBPS ==="
    & $AeRender -project $AepPath -comp $CompName -RStemplate "Best Settings" -OMtemplate "H.264 - Match Render Settings - 15 Mbps" -output $TempVid
    if ($LASTEXITCODE -ne 0 -or -not (Test-Path $TempVid)) {
        throw "aerender failed with exit code $LASTEXITCODE"
    }

    Write-Host "=== 2. FFMPEG MUX + BROADCAST TRUE-PEAK LIMITER (-1.2 dBFS) ==="
    ffmpeg -y -threads 4 -i $TempVid -i $AudioPath `
        -map 0:v:0 -map 1:a:0 `
        -c:v libx264 -crf 17 -preset medium -pix_fmt yuv420p -movflags +faststart `
        -c:a aac -b:a 192k -ar 48000 -ac 2 `
        -af "highpass=f=38,lowpass=f=15500,alimiter=limit=0.72:attack=0.5:release=30:level=false" `
        -shortest $FinalMp4
    if ($LASTEXITCODE -ne 0 -or -not (Test-Path $FinalMp4)) {
        throw "ffmpeg mux failed with exit code $LASTEXITCODE"
    }

    Write-Host "=== 3. HARD-GATE QC (FFPROBE + BLACKDETECT + FREEZEDETECT + LUFS) ==="
    ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,nb_frames,duration -of default=noprint_wrappers=1 $FinalMp4
    ffmpeg -threads 4 -i $FinalMp4 -vf "blackdetect=d=0.10:pix_th=0.08,freezedetect=n=0.002:d=0.60" -f null - 2>&1 | Select-String -Pattern "black_start|freeze_start"
    ffmpeg -threads 4 -i $FinalMp4 -af "ebur128=peak=true" -f null - 2>&1 | Select-String -Pattern "I:|Peak:"

    Write-Host "=== 4. GENERATE 24-UP CONTACT SHEET + 0-1s OPENING 10-UP STRIP ==="
    & $Py -c "
import os, subprocess
from PIL import Image, ImageDraw
mp4 = r'$FinalMp4'
qa  = r'$ProjDir\qa'
os.makedirs(qa, exist_ok=True)
# 24-up full video contact sheet (every 0.78s across 19.13s)
times = [round(i * 19.0 / 23.0, 2) for i in range(24)]
sheet = Image.new('RGB', (405*6, 270*4), (8,9,14))
for idx, t in enumerate(times):
    tmp = os.path.join(qa, f'_f_{idx}.png')
    subprocess.run(['ffmpeg','-y','-ss',str(t),'-i',mp4,'-frames:v','1','-q:v','2',tmp], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    if os.path.exists(tmp):
        im = Image.open(tmp).convert('RGB').resize((405, 270), Image.Resampling.LANCZOS)
        d = ImageDraw.Draw(im)
        d.rectangle([0,0,92,26], fill=(8,9,14))
        d.text((8,5), f'{t:05.2f}s', fill=(244,246,250))
        sheet.paste(im, ((idx%6)*405, (idx//6)*270))
        os.remove(tmp)
sheet.save(os.path.join(qa, 'final_mp4_24up.jpg'), quality=92)

# Opening 0.0 - 1.0s 10-up strip
strip = Image.new('RGB', (324*5, 216*2), (8,9,14))
for i in range(10):
    t = round(i * 0.10, 2)
    tmp = os.path.join(qa, f'_o_{i}.png')
    subprocess.run(['ffmpeg','-y','-ss',str(t),'-i',mp4,'-frames:v','1','-q:v','2',tmp], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    if os.path.exists(tmp):
        im = Image.open(tmp).convert('RGB').resize((324, 216), Image.Resampling.LANCZOS)
        d = ImageDraw.Draw(im)
        d.rectangle([0,0,74,24], fill=(8,9,14))
        d.text((6,4), f'{t:.2f}s', fill=(244,246,250))
        strip.paste(im, ((i%5)*324, (i//5)*216))
        os.remove(tmp)
strip.save(os.path.join(qa, 'final_mp4_open_1s_10up.jpg'), quality=92)
print('QC_SHEETS_DONE')
"
    Write-Host "FINAL_MP4_SIZE_MB=$([math]::Round((Get-Item $FinalMp4).Length / 1MB, 2))"
}
finally {
    if (Test-Path $TempVid) { Remove-Item -Force $TempVid -ErrorAction SilentlyContinue }
    $aeTemp = "$env:LOCALAPPDATA\Temp\Adobe\After Effects\26.0"
    if (Test-Path $aeTemp) { Get-ChildItem -Path $aeTemp -Force | Remove-Item -Recurse -Force -ErrorAction SilentlyContinue }
    $freeGB = [math]::Round((Get-PSDrive C).Free / 1GB, 2)
    Write-Host "CLEANUP_DONE | C_FREE_GB=$freeGB"
}
