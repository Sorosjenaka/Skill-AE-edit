[CmdletBinding(SupportsShouldProcess)]
param(
    [ValidateSet("Editor", "Studio", "Full")][string]$Profile = "Editor",
    [string]$WorkspaceDir = (Join-Path $env:USERPROFILE "Downloads\Video Motion"),
    [string]$UserRoot = $env:USERPROFILE,
    [switch]$SkipClaude,
    [switch]$SkipCodex,
    [switch]$SkipGemini,
    [switch]$IncludeRules,
    [switch]$IncludeAssets
)
$ErrorActionPreference = "Stop"
$targets = @()
if (-not $SkipCodex) { $targets += Join-Path $UserRoot ".agents\skills" }
if (-not $SkipClaude) { $targets += Join-Path $UserRoot ".claude\skills" }
# Antigravity also discovers .agents\skills. Refresh existing Gemini-specific
# copies so an old skill in the higher-priority directory cannot mask an update.
$gemini = Join-Path $UserRoot ".gemini\config\skills"
if (-not $SkipGemini -and ($SkipCodex -or (Test-Path -LiteralPath $gemini))) {
    $targets += $gemini
}

function Copy-StudioPackage([string]$Source, [string]$Destination) {
    if (-not (Test-Path -LiteralPath $Source -PathType Container)) { throw "Missing $Source" }
    if ($PSCmdlet.ShouldProcess($Destination, "Copy $Source and update matching files")) {
        $PSNativeCommandUseErrorActionPreference = $false
        robocopy.exe $Source $Destination /E /R:2 /W:1 /XJ /XD __pycache__ node_modules .venv .git _training_cache /XF *.pyc /NFL /NDL /NJH /NJS /NP | Out-Null
        if ($LASTEXITCODE -ge 8) { throw "Copy failed ($LASTEXITCODE): $Destination" }
    }
}

$selected = @(Get-ChildItem -LiteralPath (Join-Path $PSScriptRoot "skills") -Directory | Where-Object {
    $_.Name -eq "human-video-edit" -or $Profile -eq "Full" -or
    ($Profile -eq "Studio" -and $_.Name -match '^\d{2}-')
})
if (-not $selected.Count) { throw "No skills found." }
foreach ($target in $targets) {
    Write-Host "$Profile ($($selected.Count) skills) -> $target"
    foreach ($skill in $selected) {
        Copy-StudioPackage $skill.FullName (Join-Path $target $skill.Name)
    }
}
if ($Profile -ne "Editor") {
    Copy-StudioPackage (Join-Path $PSScriptRoot "ae_studio_40dept") (Join-Path $WorkspaceDir "ae_studio_40dept")
}
if ($IncludeAssets) {
    Copy-StudioPackage (Join-Path $PSScriptRoot "assets") (Join-Path $WorkspaceDir "optimum_assets")
}
if ($IncludeRules -and -not $SkipGemini) {
    Copy-StudioPackage (Join-Path $PSScriptRoot "rules") (Join-Path $UserRoot ".gemini\config\rules")
}
Write-Host "Finished. No destination files were deleted."
