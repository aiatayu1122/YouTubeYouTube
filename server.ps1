param(
    [int]$StartPort = 8787,
    [switch]$OpenBrowser
)

$ErrorActionPreference = 'Stop'
$root = [System.IO.Path]::GetFullPath($PSScriptRoot)

$mimeTypes = @{
    '.html' = 'text/html; charset=utf-8'
    '.htm'  = 'text/html; charset=utf-8'
    '.css'  = 'text/css; charset=utf-8'
    '.js'   = 'application/javascript; charset=utf-8'
    '.mjs'  = 'application/javascript; charset=utf-8'
    '.json' = 'application/json; charset=utf-8'
    '.svg'  = 'image/svg+xml'
    '.png'  = 'image/png'
    '.jpg'  = 'image/jpeg'
    '.jpeg' = 'image/jpeg'
    '.webp' = 'image/webp'
    '.gif'  = 'image/gif'
    '.ico'  = 'image/x-icon'
    '.mp4'  = 'video/mp4'
    '.webm' = 'video/webm'
    '.ogg'  = 'video/ogg'
    '.mov'  = 'video/quicktime'
}

$listener = $null
$url = $null

for ($port = $StartPort; $port -le ($StartPort + 8); $port++) {
    $candidate = "http://localhost:$port/"
    $tryListener = New-Object System.Net.HttpListener
    $tryListener.Prefixes.Add($candidate)
    try {
        $tryListener.Start()
        $listener = $tryListener
        $url = $candidate
        break
    } catch {
        $tryListener.Close()
    }
}

if (-not $listener) {
    Write-Error "ポート $StartPort ～ $($StartPort + 8) を確保できませんでした。"
    exit 1
}

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "  TubeQueue ローカルサーバーを起動しました" -ForegroundColor Green
Write-Host "  URL: $url" -ForegroundColor Yellow
Write-Host "  ルート: $root"
Write-Host "  終了するには Ctrl+C を押してください。"
Write-Host "==================================================" -ForegroundColor Cyan

if ($OpenBrowser) {
    Start-Process $url | Out-Null
}

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        try {
            $rawPath = [System.Uri]::UnescapeDataString($request.Url.AbsolutePath)
            if ($rawPath -eq '/' -or [string]::IsNullOrWhiteSpace($rawPath)) {
                $rawPath = '/index.html'
            }

            $relPath = $rawPath.TrimStart('/').Replace('/', [System.IO.Path]::DirectorySeparatorChar)
            $fullPath = [System.IO.Path]::GetFullPath((Join-Path $root $relPath))

            # パストラバーサル防止
            $rootPrefix = $root.TrimEnd([System.IO.Path]::DirectorySeparatorChar) + [System.IO.Path]::DirectorySeparatorChar
            if (-not $fullPath.StartsWith($rootPrefix, [System.StringComparison]::OrdinalIgnoreCase)) {
                $response.StatusCode = 403
                $bytes = [System.Text.Encoding]::UTF8.GetBytes('403 Forbidden')
                $response.ContentType = 'text/plain; charset=utf-8'
                $response.OutputStream.Write($bytes, 0, $bytes.Length)
                continue
            }

            if (-not (Test-Path -LiteralPath $fullPath -PathType Leaf)) {
                $response.StatusCode = 404
                $bytes = [System.Text.Encoding]::UTF8.GetBytes('404 Not Found')
                $response.ContentType = 'text/plain; charset=utf-8'
                $response.OutputStream.Write($bytes, 0, $bytes.Length)
                continue
            }

            $ext = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
            $contentType = $mimeTypes[$ext]
            if (-not $contentType) {
                $contentType = 'application/octet-stream'
            }

            $response.StatusCode = 200
            $response.ContentType = $contentType
            $response.Headers.Add('Cache-Control', 'no-cache')
            $response.Headers.Add('Referrer-Policy', 'strict-origin-when-cross-origin')

            $fileStream = [System.IO.File]::OpenRead($fullPath)
            try {
                $response.ContentLength64 = $fileStream.Length
                $fileStream.CopyTo($response.OutputStream)
            } finally {
                $fileStream.Dispose()
            }
        } catch {
            try {
                $response.StatusCode = 500
            } catch {
            }
        } finally {
            try {
                $response.OutputStream.Close()
            } catch {
            }
        }
    }
} finally {
    if ($listener) {
        $listener.Stop()
        $listener.Close()
    }
}
