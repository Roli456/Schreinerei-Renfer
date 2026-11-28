# Lädt die in bilder-quellen.txt eingetragenen Bilder in den Ordner images\ (Windows PowerShell)
Set-Location $PSScriptRoot
Get-Content .\bilder-quellen.txt -Encoding UTF8 | ForEach-Object {
  $line = $_.Trim()
  if ($line -eq "" -or $line.StartsWith("#")) { return }
  $parts = $line -split "\s+", 2
  if ($parts.Count -lt 2) { return }
  Write-Host "-> $($parts[0])"
  try {
    Invoke-WebRequest -Uri $parts[1] -OutFile ".\images\$($parts[0])" -UseBasicParsing
  } catch {
    Write-Host "  FEHLER bei $($parts[0]) - altes Bild bleibt bestehen"
  }
}
Write-Host "Fertig."
