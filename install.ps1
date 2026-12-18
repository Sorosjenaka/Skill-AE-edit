param(
    [string]$WorkspaceDir = "$env:USERPROFILE\Downloads\Video Motion",
    [switch]$SkipClaude
)

$ErrorActionPreference = "Stop"
$RepoRoot = Split-Path -Parent $MyInvocation.MyCommand.Path

$GeminiSkills = "$env:USERPROFILE\.gemini\config\skills"
$GeminiRules  = "$env:USERPROFILE\.gemini\config\rules"
$ClaudeSkills = "$env:USERPROFILE\.claude\skills"
$AeStudioDest = Join-Path $WorkspaceDir "ae_studio_40dept"

Write-Host "=== Syncing Skill-AE-edit to this device ===" -ForegroundColor Cyan

New-Item -ItemType Directory -Force -Path $GeminiSkills, $GeminiRules, $AeStudioDest | Out-Null

Write-Host "[1/4] Syncing skills -> $GeminiSkills"
robocopy "$RepoRoot\skills" $GeminiSkills /E /XD __pycache__ node_modules .venv .git /NFL /NDL /NJH /NJS /nc /ns /np | Out-Null

if (-not $SkipClaude) {
    New-Item -ItemType Directory -Force -Path $ClaudeSkills | Out-Null
    Write-Host "[2/4] Syncing skills -> $ClaudeSkills"
    robocopy "$RepoRoot\skills" $ClaudeSkills /E /XD __pycache__ node_modules .venv .git /NFL /NDL /NJH /NJS /nc /ns /np | Out-Null
} else {
    Write-Host "[2/4] Skipped Claude skills sync (-SkipClaude)"
}

Write-Host "[3/4] Syncing rules  -> $GeminiRules"
robocopy "$RepoRoot\rules" $GeminiRules /E /XD __pycache__ .git /NFL /NDL /NJH /NJS /nc /ns /np | Out-Null

Write-Host "[4/4] Syncing AE Studio 40-Dept SDK -> $AeStudioDest"
robocopy "$RepoRoot\ae_studio_40dept" $AeStudioDest /E /XD __pycache__ node_modules .venv .git /NFL /NDL /NJH /NJS /nc /ns /np | Out-Null

Write-Host ""
Write-Host "DONE! Semua skill AE, rules, dan AE Studio 40-Dept SDK sudah terpasang di device ini." -ForegroundColor Green
Write-Host "  - Skills Gemini : $((Get-ChildItem $GeminiSkills -Directory).Count) folder"
if (-not $SkipClaude) {
    Write-Host "  - Skills Claude : $((Get-ChildItem $ClaudeSkills -Directory).Count) folder"
}
Write-Host "  - Rules         : $((Get-ChildItem $GeminiRules -File).Count) file"
Write-Host "  - AE Studio SDK : $AeStudioDest"
exit 0
