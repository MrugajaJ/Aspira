param(
    [Parameter(Mandatory=$true)]
    [string]$SessionId
)

$apiUrl = "http://127.0.0.1:8000/history/conversation/$SessionId"
try {
    $resp = Invoke-RestMethod -Uri $apiUrl -Method Get -ContentType "application/json" -TimeoutSec 30
    $resp | ConvertTo-Json -Depth 5
} catch {
    Write-Host "Failed to fetch conversation via API: $_"
    Write-Host "Make sure backend is running and reachable at http://127.0.0.1:8000"
}
