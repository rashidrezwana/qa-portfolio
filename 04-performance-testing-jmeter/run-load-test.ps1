# Starts the local shop API, runs the JMeter plan in non-GUI mode and builds the HTML dashboard.
# Usage: .\run-load-test.ps1 -Users 20 -Duration 60
# Needs Node.js and JMeter 5.6+ (set JMETER_HOME, or have jmeter on PATH).
param(
  [int]$Users = 10,
  [int]$RampUp = 10,
  [int]$Duration = 60,
  [int]$Port = 3080
)
$ErrorActionPreference = 'Stop'
$here = $PSScriptRoot
$jmeter = if ($env:JMETER_HOME) { Join-Path $env:JMETER_HOME 'bin\jmeter.bat' } else { 'jmeter' }
$name = "$Users-users"
$results = Join-Path $here "results\$name.jtl"
$report = Join-Path $here "report\$name"
New-Item -ItemType Directory -Force (Join-Path $here 'results'), (Join-Path $here 'report') | Out-Null
if (Test-Path $results) { Remove-Item -LiteralPath $results }
if (Test-Path $report) { Remove-Item -LiteralPath $report -Recurse }

$env:PORT = $Port
$server = Start-Process node -ArgumentList (Join-Path $here 'app\server.js') -PassThru -WindowStyle Hidden
try {
  # Wait until the API answers
  $ready = $false
  for ($i = 0; $i -lt 20 -and -not $ready; $i++) {
    try { Invoke-RestMethod "http://localhost:$Port/health" -TimeoutSec 2 | Out-Null; $ready = $true } catch { Start-Sleep -Milliseconds 500 }
  }
  if (-not $ready) { throw "Shop API did not start on port $Port" }

  # JMeter writes Java warnings to stderr; they are not test failures
  $ErrorActionPreference = 'Continue'

  & $jmeter -n -t (Join-Path $here 'jmeter\shop-load-test.jmx') `
    "-Jusers=$Users" "-Jrampup=$RampUp" "-Jduration=$Duration" "-Jport=$Port" `
    -l $results -e -o $report -j (Join-Path $here "results\$name-jmeter.log")
  Write-Host "Dashboard: $report\index.html"
}
finally {
  Stop-Process -Id $server.Id -Force
}
