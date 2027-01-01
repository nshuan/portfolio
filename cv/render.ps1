param(
    [switch]$Setup,
    [switch]$Watch,
    [string]$Python
)

$ErrorActionPreference = 'Stop'
$repoRoot = Split-Path -Parent $PSScriptRoot
$dependencies = Join-Path $repoRoot '.tools/rendercv'
$bundledPython = Join-Path $env:USERPROFILE '.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe'

if (-not $Python) {
    if (Test-Path -LiteralPath $bundledPython) {
        $Python = $bundledPython
    } else {
        $Python = 'python'
    }
}

if ($Setup) {
    & $Python -m pip install --upgrade --target $dependencies -r (Join-Path $PSScriptRoot 'requirements.txt')
    if ($LASTEXITCODE -ne 0) { throw 'RenderCV installation failed.' }
    return
}

if (-not (Test-Path -LiteralPath (Join-Path $dependencies 'rendercv'))) {
    throw 'Run .\cv\render.cmd -Setup first.'
}

$previousPythonPath = $env:PYTHONPATH
$previousEncoding = $env:PYTHONIOENCODING
try {
    $env:PYTHONPATH = $dependencies + [IO.Path]::PathSeparator + $previousPythonPath
    $env:PYTHONIOENCODING = 'utf-8'
    $renderArguments = @('-m', 'rendercv', 'render', (Join-Path $PSScriptRoot 'CV.yaml'))
    if ($Watch) {
        # Windows image viewers can lock PNG previews against replacement.
        $renderArguments += @('--watch', '--dont-generate-png')
        Write-Host 'Watching CV.yaml. PDF updates on save; PNG previews are disabled in watch mode.'
    }
    & $Python @renderArguments
    if ($LASTEXITCODE -ne 0) { throw 'RenderCV rendering failed.' }
} finally {
    $env:PYTHONPATH = $previousPythonPath
    $env:PYTHONIOENCODING = $previousEncoding
}
