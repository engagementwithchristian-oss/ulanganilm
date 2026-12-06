param([int]$Port = 8766)
$port = $Port
$root = if ($PSScriptRoot) { $PSScriptRoot } else { (Get-Location).Path }

$listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Any, $port)
$listener.Start()

Write-Host "=========================================================="
Write-Host "Nutcracker Lab Quest Co-op Server AKTIF (0.0.0.0:$port)"
Write-Host "  Lokal (komputer ini) : http://localhost:$port/"
try {
  $ips = [System.Net.Dns]::GetHostAddresses([System.Net.Dns]::GetHostName()) |
    Where-Object { $_.AddressFamily -eq [System.Net.Sockets.AddressFamily]::InterNetwork -and $_.IPAddressToString -ne '127.0.0.1' } |
    Select-Object -ExpandProperty IPAddressToString -Unique
  foreach ($ip in $ips) {
    Write-Host "  Jaringan / Wi-Fi / VPN: http://$ip`:$port/"
  }
} catch {}
Write-Host "=========================================================="

$mimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".png"  = "image/png"
  ".svg"  = "image/svg+xml"
  ".ico"  = "image/x-icon"
}

$coopRooms = @{}

function Send-HttpResponse($stream, [int]$statusCode, [string]$statusText, [string]$contentType, [byte[]]$bodyBytes, [string]$extraHeaders = "") {
  $headerStr = "HTTP/1.1 $statusCode $statusText`r`n" +
    "Content-Type: $contentType`r`n" +
    "Content-Length: $($bodyBytes.Length)`r`n" +
    "Access-Control-Allow-Origin: *`r`n" +
    "Access-Control-Allow-Methods: GET, POST, OPTIONS`r`n" +
    "Access-Control-Allow-Headers: Content-Type`r`n" +
    "Cache-Control: no-store`r`n" +
    $extraHeaders +
    "Connection: close`r`n`r`n"
  $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($headerStr)
  $stream.Write($headerBytes, 0, $headerBytes.Length)
  if ($bodyBytes.Length -gt 0) {
    $stream.Write($bodyBytes, 0, $bodyBytes.Length)
  }
  $stream.Flush()
}

function Send-Json($stream, $obj, [int]$code = 200) {
  $statusText = if ($code -eq 200) { "OK" } elseif ($code -eq 404) { "Not Found" } else { "Bad Request" }
  $json = $obj | ConvertTo-Json -Depth 12 -Compress
  $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
  Send-HttpResponse $stream $code $statusText "application/json; charset=utf-8" $bytes
}

function Read-HttpRequest($stream) {
  $ms = New-Object System.IO.MemoryStream
  $buf = New-Object byte[] 4096
  $headerEnd = -1

  while ($true) {
    $read = $stream.Read($buf, 0, $buf.Length)
    if ($read -le 0) { break }
    $ms.Write($buf, 0, $read)
    $arr = $ms.ToArray()
    $txt = [System.Text.Encoding]::ASCII.GetString($arr)
    $idx = $txt.IndexOf("`r`n`r`n")
    if ($idx -ge 0) {
      $headerEnd = $idx + 4
      break
    }
    if ($arr.Length -gt 65536) { break }
  }

  if ($headerEnd -lt 0) { return $null }
  $rawBytes = $ms.ToArray()
  $headerText = [System.Text.Encoding]::ASCII.GetString($rawBytes, 0, $headerEnd)
  $lines = $headerText -split "`r`n"
  if ($lines.Length -eq 0) { return $null }

  $reqLine = $lines[0].Split(' ')
  if ($reqLine.Length -lt 2) { return $null }
  $method = $reqLine[0].ToUpper()
  $rawTarget = $reqLine[1]

  $contentLength = 0
  for ($i = 1; $i -lt $lines.Length; $i++) {
    if ($lines[$i] -match '^(?i)Content-Length:\s*(\d+)$') {
      $contentLength = [int]$matches[1]
    }
  }

  $alreadyBodyLen = $rawBytes.Length - $headerEnd
  $bodyMs = New-Object System.IO.MemoryStream
  if ($alreadyBodyLen -gt 0) {
    $take = if ($contentLength -gt 0) { [Math]::Min($alreadyBodyLen, $contentLength) } else { $alreadyBodyLen }
    $bodyMs.Write($rawBytes, $headerEnd, $take)
  }
  while ($bodyMs.Length -lt $contentLength) {
    $need = [Math]::Min($buf.Length, $contentLength - [int]$bodyMs.Length)
    $read = $stream.Read($buf, 0, $need)
    if ($read -le 0) { break }
    $bodyMs.Write($buf, 0, $read)
  }

  $bodyText = [System.Text.Encoding]::UTF8.GetString($bodyMs.ToArray())

  $path = $rawTarget
  $query = @{}
  if ($rawTarget.Contains('?')) {
    $parts = $rawTarget.Split('?', 2)
    $path = $parts[0]
    foreach ($pair in $parts[1].Split('&')) {
      if ([string]::IsNullOrEmpty($pair)) { continue }
      $kv = $pair.Split('=', 2)
      $k = [System.Uri]::UnescapeDataString($kv[0])
      $v = if ($kv.Length -gt 1) { [System.Uri]::UnescapeDataString($kv[1]) } else { "" }
      $query[$k] = $v
    }
  }

  return @{
    Method = $method
    Path   = $path
    Query  = $query
    Body   = $bodyText
  }
}

try {
  while ($true) {
    $client = $listener.AcceptTcpClient()
    try {
      $client.ReceiveTimeout = 5000
      $client.SendTimeout = 5000
      $stream = $client.GetStream()
      $req = Read-HttpRequest $stream
      if (-not $req) { $client.Close(); continue }

      $path = $req.Path
      $method = $req.Method

      if ($method -eq "OPTIONS") {
        Send-HttpResponse $stream 204 "No Content" "text/plain" ([byte[]]@())
        $client.Close()
        continue
      }

      if ($path -eq "/api/coop/create" -and $method -eq "POST") {
        $body = if ([string]::IsNullOrWhiteSpace($req.Body)) { @{} } else { $req.Body | ConvertFrom-Json }
        $code = -join ((65..90) + (48..57) | Get-Random -Count 5 | ForEach-Object { [char]$_ })
        $coopRooms[$code] = @{
          code      = $code
          hostName  = $body.playerName
          guestName = $null
          worldId   = $body.worldId
          levelId   = $body.levelId
          state     = $body.state
          updatedAt = [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
        }
        Send-Json $stream $coopRooms[$code]
        $client.Close()
        continue
      }

      if ($path -eq "/api/coop/join" -and $method -eq "POST") {
        $body = if ([string]::IsNullOrWhiteSpace($req.Body)) { @{} } else { $req.Body | ConvertFrom-Json }
        $code = "$($body.code)".ToUpper().Trim()
        if (-not $coopRooms.ContainsKey($code)) {
          Send-Json $stream @{ error = "Room tidak ditemukan" } 404
        } else {
          $coopRooms[$code].guestName = $body.playerName
          if ($body.guestCostume) { $coopRooms[$code].guestCostume = $body.guestCostume }
          if ($body.guestPet) { $coopRooms[$code].guestPet = $body.guestPet }
          $coopRooms[$code].updatedAt = [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
          Send-Json $stream $coopRooms[$code]
        }
        $client.Close()
        continue
      }

      if ($path -eq "/api/coop/state" -and $method -eq "GET") {
        $code = "$($req.Query['code'])".ToUpper().Trim()
        if (-not $coopRooms.ContainsKey($code)) {
          Send-Json $stream @{ error = "Room tidak ditemukan" } 404
        } else {
          Send-Json $stream $coopRooms[$code]
        }
        $client.Close()
        continue
      }

      if ($path -eq "/api/coop/update" -and $method -eq "POST") {
        $body = if ([string]::IsNullOrWhiteSpace($req.Body)) { @{} } else { $req.Body | ConvertFrom-Json }
        $code = "$($body.code)".ToUpper().Trim()
        if (-not $coopRooms.ContainsKey($code)) {
          Send-Json $stream @{ error = "Room tidak ditemukan" } 404
        } else {
          $coopRooms[$code].state = $body.state
          $coopRooms[$code].updatedAt = [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
          Send-Json $stream $coopRooms[$code]
        }
        $client.Close()
        continue
      }

      $rel = [System.Uri]::UnescapeDataString($path.TrimStart('/'))
      if ([string]::IsNullOrEmpty($rel)) { $rel = "index.html" }
      if ($rel.Contains("..")) {
        Send-HttpResponse $stream 403 "Forbidden" "text/plain" ([System.Text.Encoding]::UTF8.GetBytes("Forbidden"))
        $client.Close()
        continue
      }

      $filePath = Join-Path $root $rel
      if ((Test-Path $filePath) -and -not (Get-Item $filePath).PSIsContainer) {
        $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
        $ct = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
        $bytes = [System.IO.File]::ReadAllBytes($filePath)
        Send-HttpResponse $stream 200 "OK" $ct $bytes
      } else {
        Send-HttpResponse $stream 404 "Not Found" "text/plain" ([System.Text.Encoding]::UTF8.GetBytes("404 Not Found"))
      }
      $client.Close()
    } catch {
      try { $client.Close() } catch {}
    }
  }
} finally {
  $listener.Stop()
}
