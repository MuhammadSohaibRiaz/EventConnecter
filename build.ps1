# EventConnect Docker Build Script for Windows PowerShell

Write-Host "🚀 Building EventConnect Docker Image..." -ForegroundColor Cyan

# Check if .env file exists
if (-not (Test-Path ".env")) {
    Write-Host "❌ Error: .env file not found!" -ForegroundColor Red
    Write-Host "Please create a .env file with your Supabase credentials." -ForegroundColor Yellow
    Write-Host "Example:" -ForegroundColor Yellow
    Write-Host "  NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co" -ForegroundColor Gray
    Write-Host "  NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key" -ForegroundColor Gray
    exit 1
}

# Read .env file and extract variables
Write-Host "📄 Reading environment variables from .env..." -ForegroundColor Yellow
$envVars = @{}
Get-Content .env | ForEach-Object {
    if ($_ -match '^([^#][^=]+)=(.+)$') {
        $envVars[$matches[1].Trim()] = $matches[2].Trim()
    }
}

# Extract Supabase credentials
$SUPABASE_URL = $envVars['NEXT_PUBLIC_SUPABASE_URL']
$SUPABASE_KEY = $envVars['NEXT_PUBLIC_SUPABASE_ANON_KEY']

# Validate credentials
if (-not $SUPABASE_URL -or -not $SUPABASE_KEY) {
    Write-Host "❌ Error: Missing Supabase credentials in .env file!" -ForegroundColor Red
    Write-Host "Required variables:" -ForegroundColor Yellow
    Write-Host "  - NEXT_PUBLIC_SUPABASE_URL" -ForegroundColor Gray
    Write-Host "  - NEXT_PUBLIC_SUPABASE_ANON_KEY" -ForegroundColor Gray
    exit 1
}

Write-Host "✅ Credentials found" -ForegroundColor Green
Write-Host "📦 Building Docker image: muhammadsohaibriaz/eventconnect:latest" -ForegroundColor Cyan

# Build Docker image
docker build -t muhammadsohaibriaz/eventconnect:latest `
    --build-arg NEXT_PUBLIC_SUPABASE_URL=$SUPABASE_URL `
    --build-arg NEXT_PUBLIC_SUPABASE_ANON_KEY=$SUPABASE_KEY `
    .

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Docker image built successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "📋 Next steps:" -ForegroundColor Cyan
    Write-Host "  1. Test locally:    docker run -p 3000:3000 --env-file .env muhammadsohaibriaz/eventconnect:latest" -ForegroundColor Gray
    Write-Host "  2. Push to Hub:     docker push muhammadsohaibriaz/eventconnect:latest" -ForegroundColor Gray
    Write-Host "  3. Deploy to AKS:   kubectl apply -f k8s/deployment.yaml" -ForegroundColor Gray
    Write-Host ""
} else {
    Write-Host ""
    Write-Host "❌ Docker build failed!" -ForegroundColor Red
    Write-Host "Check the error messages above for details." -ForegroundColor Yellow
    exit 1
}
