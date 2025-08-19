# Generates placeholder assets for the portfolio
# - public/images/ai-dashboard.png
# - public/images/ecommerce.png
# - public/images/analytics.png
# - public/og-preview.jpg

$ErrorActionPreference = 'Stop'

# Ensure we run from the project root (script is in ./scripts)
Set-Location -Path (Join-Path $PSScriptRoot '..')

# Create output directories
$imagesDir = "public/images"
New-Item -ItemType Directory -Force -Path $imagesDir | Out-Null

# Load System.Drawing types
Add-Type -AssemblyName System.Drawing
Add-Type -AssemblyName System.Drawing.Common -ErrorAction SilentlyContinue | Out-Null

function New-BannerPng {
    param(
        [string]$Path,
        [string]$Title
    )
    $width = 800
    $height = 450
    $bmp = New-Object System.Drawing.Bitmap($width, $height)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit

    # Background
    $bg = [System.Drawing.Color]::FromArgb(15,15,15)
    $g.Clear($bg)

    # Accent shape
    $accentBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(34,197,94))
    $g.FillEllipse($accentBrush, 620, -60, 220, 220)

    # Title
    $font = New-Object System.Drawing.Font('Arial', 36, [System.Drawing.FontStyle]::Bold)
    $white = [System.Drawing.Brushes]::White
    $g.DrawString($Title, $font, $white, 40, 180)

    # Save
    $bmp.Save($Path, [System.Drawing.Imaging.ImageFormat]::Png)

    # Dispose
    $accentBrush.Dispose()
    $font.Dispose()
    $g.Dispose()
    $bmp.Dispose()
}

function New-OgJpg {
    param(
        [string]$Path
    )
    $width = 1200
    $height = 630
    $bmp = New-Object System.Drawing.Bitmap($width, $height)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit

    # Gradient background
    $rect = New-Object System.Drawing.Rectangle(0,0,$width,$height)
    $c1 = [System.Drawing.Color]::FromArgb(11,11,11)
    $c2 = [System.Drawing.Color]::FromArgb(21,21,21)
    $lg = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, $c1, $c2, [System.Drawing.Drawing2D.LinearGradientMode]::ForwardDiagonal)
    $g.FillRectangle($lg, $rect)

    # Title lines
    $font1 = New-Object System.Drawing.Font('Arial', 48, [System.Drawing.FontStyle]::Bold)
    $font2 = New-Object System.Drawing.Font('Arial', 80, [System.Drawing.FontStyle]::Bold)
    $white = [System.Drawing.Brushes]::White
    $green = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(34,197,94))
    $g.DrawString('I develop websites that', $font1, $white, 60, 190)
    $g.DrawString('drive results.', $font2, $green, 60, 260)

    # Save
    $bmp.Save($Path, [System.Drawing.Imaging.ImageFormat]::Jpeg)

    # Dispose
    $lg.Dispose()
    $green.Dispose()
    $font1.Dispose()
    $font2.Dispose()
    $g.Dispose()
    $bmp.Dispose()
}

# Generate images
New-BannerPng -Path "public/images/ai-dashboard.png" -Title "AI Dashboard"
New-BannerPng -Path "public/images/ecommerce.png" -Title "E-Commerce Platform"
New-BannerPng -Path "public/images/analytics.png" -Title "Analytics App"
New-OgJpg -Path "public/og-preview.jpg"

Write-Host "Placeholder images generated."
