# Website Schreinerei Renfer

Einfache One-Page-Website (reines HTML/CSS/JS, kein Build nötig).

## Was wo geändert wird

| Was | Wo |
|---|---|
| Firmenname, Kontaktdaten, Texte, Leistungen | `daten.js` |
| Bilder | Dateien im Ordner `images/` ersetzen (gleicher Dateiname) |
| Farben / Layout | `assets/style.css` |

Die Seite liest alle Angaben aus `daten.js`. Änderungen speichern, dann Seite neu laden.

## Bilder austauschen

1. Neues Bild (JPG, ca. 1600 px breit) unter dem **gleichen Namen** in `images/` ablegen, **oder**
2. URLs in `bilder-quellen.txt` eintragen und `bilder-laden.sh` (Mac/Linux) bzw. `bilder-laden.ps1` (Windows) ausführen.

Aktuell sind Platzhalterbilder hinterlegt.

## Veröffentlichen mit GitHub Pages

1. Neues Repository auf GitHub erstellen (z. B. `schreinerei-renfer`).
2. Den **Inhalt dieses Ordners** hochladen/pushen (`index.html` muss im Hauptverzeichnis liegen).
3. Repository → **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, Ordner = `/ (root)`.
4. Nach ca. 1 Minute ist die Seite unter `https://<benutzername>.github.io/schreinerei-renfer/` erreichbar.

Eigene Domain: unter Settings → Pages bei *Custom domain* eintragen.

## Lokal ansehen

`index.html` per Doppelklick im Browser öffnen.
