# Secure local Vordech setup.
# Asks only for PostgreSQL administrator password.
# Generates local owner credentials, writes Backend/.env + frontend/.env.local,
# and writes a local credentials receipt (gitignored).
$ErrorActionPreference = "Stop"
$BackendRoot = Split-Path $PSScriptRoot -Parent
$RepoRoot = Split-Path $BackendRoot -Parent
$Psql = "C:\Program Files\PostgreSQL\17\bin\psql.exe"
$StatusPath = Join-Path $BackendRoot ".setup-status.txt"
$ReceiptPath = Join-Path $BackendRoot ".local-admin-credentials.txt"

function Write-Status([string]$Message) {
  Add-Content -Path $StatusPath -Value "$(Get-Date -Format o) $Message"
  Write-Host $Message
}

function Read-Secret([string]$Prompt) {
  $secure = Read-Host -Prompt $Prompt -AsSecureString
  $bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
  try {
    return [Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr)
  } finally {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
  }
}

function New-RandomToken([int]$Bytes) {
  $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
  $buf = New-Object byte[] $Bytes
  $rng.GetBytes($buf)
  return [Convert]::ToBase64String($buf).TrimEnd('=').Replace('+','x').Replace('/','y')
}

try {
  Set-Content -Path $StatusPath -Value "$(Get-Date -Format o) started" -Encoding utf8

  Write-Host ""
  Write-Host "=== Vordech local setup ===" -ForegroundColor Cyan
  Write-Host "Only the PostgreSQL administrator password is required." -ForegroundColor Cyan
  Write-Host "Owner email/password will be generated for localhost admin login." -ForegroundColor Cyan
  Write-Host ""

  if (-not (Test-Path $Psql)) { throw "psql not found at $Psql" }

  $pgAdminUser = "postgres"
  $pgAdminPassword = Read-Secret "PostgreSQL administrator password for user 'postgres'"
  if ([string]::IsNullOrWhiteSpace($pgAdminPassword)) {
    throw "PostgreSQL administrator password is required."
  }

  $ownerEmail = "owner@vordech.local"
  $ownerPassword = "Vd-" + (New-RandomToken 18)
  $appDbPassword = New-RandomToken 24
  $sessionSecret = New-RandomToken 48

  $env:PGPASSWORD = $pgAdminPassword
  try {
    $probe = & $Psql -h 127.0.0.1 -p 5432 -U $pgAdminUser -d postgres -v ON_ERROR_STOP=1 -tAc "SELECT current_user" 2>&1
    if ($LASTEXITCODE -ne 0) { throw "PostgreSQL admin login failed. Check the password and try again." }
    Write-Status "Admin login OK"

    $roleExists = (& $Psql -h 127.0.0.1 -p 5432 -U $pgAdminUser -d postgres -tAc "SELECT 1 FROM pg_roles WHERE rolname = 'vordech_app'").Trim()
    if ($roleExists -ne "1") {
      & $Psql -h 127.0.0.1 -p 5432 -U $pgAdminUser -d postgres -v ON_ERROR_STOP=1 `
        -v app_pass="$appDbPassword" `
        -c "CREATE ROLE vordech_app LOGIN PASSWORD :'app_pass'"
      Write-Status "Created role vordech_app"
    } else {
      & $Psql -h 127.0.0.1 -p 5432 -U $pgAdminUser -d postgres -v ON_ERROR_STOP=1 `
        -v app_pass="$appDbPassword" `
        -c "ALTER ROLE vordech_app WITH LOGIN PASSWORD :'app_pass'"
      Write-Status "Updated role vordech_app password"
    }

    $dbExists = (& $Psql -h 127.0.0.1 -p 5432 -U $pgAdminUser -d postgres -tAc "SELECT 1 FROM pg_database WHERE datname = 'vordech'").Trim()
    if ($dbExists -ne "1") {
      & $Psql -h 127.0.0.1 -p 5432 -U $pgAdminUser -d postgres -v ON_ERROR_STOP=1 -c "CREATE DATABASE vordech OWNER vordech_app"
      Write-Status "Created database vordech"
    } else {
      Write-Status "Database vordech already exists — leaving data intact"
      & $Psql -h 127.0.0.1 -p 5432 -U $pgAdminUser -d postgres -v ON_ERROR_STOP=1 -c "ALTER DATABASE vordech OWNER TO vordech_app"
    }

    & $Psql -h 127.0.0.1 -p 5432 -U $pgAdminUser -d vordech -v ON_ERROR_STOP=1 -c "GRANT ALL ON SCHEMA public TO vordech_app; ALTER SCHEMA public OWNER TO vordech_app;"
  } finally {
    Remove-Item Env:PGPASSWORD -ErrorAction SilentlyContinue
    $pgAdminPassword = $null
  }

  Add-Type -AssemblyName System.Web
  $encodedPass = [System.Web.HttpUtility]::UrlEncode($appDbPassword)
  $databaseUrl = "postgresql://vordech_app:${encodedPass}@127.0.0.1:5432/vordech"

  $backendEnv = @"
DATABASE_URL=$databaseUrl
DATABASE_MIGRATE_URL=$databaseUrl
HOST=127.0.0.1
PORT=4000
SESSION_COOKIE_NAME=vordech_admin_session
SESSION_SECRET=$sessionSecret
COOKIE_SECURE=false
OWNER_BOOTSTRAP_EMAIL=$ownerEmail
OWNER_BOOTSTRAP_PASSWORD=$ownerPassword
MEDIA_ROOT=
CORS_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
"@
  $utf8NoBom = New-Object System.Text.UTF8Encoding $false
  [System.IO.File]::WriteAllText((Join-Path $BackendRoot ".env"), $backendEnv, $utf8NoBom)
  Write-Status "Wrote Backend/.env"

  $frontendEnv = @"
BACKEND_URL=http://127.0.0.1:4000
PUBLIC_CMS_SOURCE=static
"@
  [System.IO.File]::WriteAllText((Join-Path $RepoRoot "frontend\.env.local"), $frontendEnv, $utf8NoBom)
  Write-Status "Wrote frontend/.env.local"

  $receipt = @"
VORDECH local admin credentials (machine-local only — do not commit)
Login URL: http://localhost:3000/admin/login
Email: $ownerEmail
Password: $ownerPassword
Generated: $((Get-Date).ToString('o'))
"@
  [System.IO.File]::WriteAllText($ReceiptPath, $receipt, $utf8NoBom)
  Write-Status "Wrote local credentials receipt"

  $marker = @{
    ok = $true
    database = "vordech"
    role = "vordech_app"
    ownerEmail = $ownerEmail
    backendEnv = $true
    frontendEnv = $true
    completedAt = (Get-Date).ToString("o")
  } | ConvertTo-Json
  [System.IO.File]::WriteAllText((Join-Path $BackendRoot ".setup-complete.json"), $marker, $utf8NoBom)

  Write-Host ""
  Write-Host "SUCCESS" -ForegroundColor Green
  Write-Host "Admin email: $ownerEmail"
  Write-Host "Admin password: $ownerPassword"
  Write-Host "Also saved to Backend/.local-admin-credentials.txt"
} catch {
  Write-Status "FAILED: $($_.Exception.Message)"
  Write-Host "FAILED: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host "Press Enter to close..."
[void][Console]::ReadLine()
