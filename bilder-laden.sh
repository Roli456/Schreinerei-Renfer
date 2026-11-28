#!/usr/bin/env bash
# Lädt die in bilder-quellen.txt eingetragenen Bilder in den Ordner images/
cd "$(dirname "$0")" || exit 1
while read -r datei url; do
  case "$datei" in ""|\#*) continue;; esac
  [ -z "$url" ] && continue
  echo "→ $datei"
  if curl -fL --silent --show-error -o "images/$datei.tmp" "$url"; then
    mv "images/$datei.tmp" "images/$datei"
  else
    rm -f "images/$datei.tmp"; echo "  FEHLER bei $datei – altes Bild bleibt bestehen"
  fi
done < bilder-quellen.txt
echo "Fertig."
