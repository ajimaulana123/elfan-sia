# Test Parent Auth API
$body = @{
    nim = "25.15.00225"
    accessToken = "15082005"
} | ConvertTo-Json

Write-Host "Testing Parent Auth API..." -ForegroundColor Cyan
Write-Host "Request body: $body" -ForegroundColor Yellow

try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/api/parent/auth" `
        -Method POST `
        -ContentType "application/json" `
        -Body $body `
        -UseBasicParsing

    Write-Host "`nSuccess! Status: $($response.StatusCode)" -ForegroundColor Green
    Write-Host "Response:" -ForegroundColor Green
    $response.Content | ConvertFrom-Json | ConvertTo-Json -Depth 10
} catch {
    Write-Host "`nError! Status: $($_.Exception.Response.StatusCode.value__)" -ForegroundColor Red
    Write-Host "Response:" -ForegroundColor Red
    $_.Exception.Response
}
