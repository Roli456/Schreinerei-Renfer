/* ==========================================================================
   DATEN DER WEBSITE  –  HIER KÖNNEN ALLE TEXTE UND KONTAKTDATEN GEÄNDERT WERDEN
   --------------------------------------------------------------------------
   - Nur den Text zwischen den Anführungszeichen "..." ändern.
   - Anführungszeichen, Kommas und Klammern nicht löschen.
   - Bilder: Dateiname im Ordner "images/" (Datei dort einfach durch ein
     neues Bild mit gleichem Namen ersetzen – oder hier einen neuen Namen
     eintragen).
   - Nach dem Speichern die Seite im Browser neu laden (F5).
   ========================================================================== */

window.SITE_DATA = {

  /* ---------- Firma ---------- */
  firma: "Schreinerei Renfer",
  slogan: "Holz mit Handwerk, Herz und Verstand",
  einleitung:
    "Seit Jahren fertigen wir in Gelterfingen Möbel, Küchen und Innenausbauten " +
    "nach Mass – persönlich beraten, sauber geplant und mit Liebe zum Detail gebaut.",

  /* ---------- Kontakt ---------- */
  kontakt: {
    person: "Lukas Renfer",
    strasse: "Dorf 18",
    plz: "3126",
    ort: "Gelterfingen",
    telefon: "032 123 45 67",
    natel: "078 123 45 66",
    email: "lukas.renfer@renfer-schreinerei.ch"
  },

  /* Zeile unter den Kontaktdaten (leer lassen "" = wird nicht angezeigt) */
  hinweis: "Besuche in der Werkstatt bitte nach telefonischer Vereinbarung.",

  /* ---------- Bilder (Dateinamen im Ordner images/) ---------- */
  bilder: {
    hero: "hero.jpg",          // grosses Bild ganz oben
    werkstatt: "werkstatt.jpg" // Bild im Abschnitt «Über uns»
  },

  /* ---------- Über uns ---------- */
  ueberUns: {
    titel: "Handwerk, das bleibt",
    text: [
      "Bei uns entsteht jedes Stück vom ersten Strich auf dem Papier bis zur Montage bei Ihnen zu Hause.",
      "Wir arbeiten am liebsten mit einheimischem Holz, setzen auf langlebige Konstruktionen und nehmen uns Zeit für Ihre Wünsche."
    ]
  },

  /* ---------- Spezialisierungen / Leistungen ----------
     Einträge können gelöscht, ergänzt oder umgestellt werden.
     Jeder Eintrag: titel, text, bild                                      */
  leistungen: [
    {
      titel: "Möbel nach Mass",
      text: "Tische, Schränke, Regale und Betten – als Unikat für Ihren Raum und Ihre Bedürfnisse gebaut.",
      bild: "moebel.jpg"
    },
    {
      titel: "Küchen",
      text: "Von der Planung bis zur Montage: Massgefertigte Küchen, die schön sind und im Alltag funktionieren.",
      bild: "kueche.jpg"
    },
    {
      titel: "Innenausbau",
      text: "Wand- und Deckenverkleidungen, Einbauschränke und Garderoben, die perfekt in Ihre Räume passen.",
      bild: "innenausbau.jpg"
    },
    {
      titel: "Fenster & Türen",
      text: "Neue Holzfenster und Türen sowie Reparatur und Auffrischung bestehender Elemente.",
      bild: "fenster-tueren.jpg"
    },
    {
      titel: "Treppen & Böden",
      text: "Holztreppen, Geländer und Parkett: robust, wohnlich und handwerklich sauber verarbeitet.",
      bild: "treppen.jpg"
    },
    {
      titel: "Reparaturen & Restaurierung",
      text: "Wir geben alten Möbeln und Holzteilen neues Leben – fachgerecht repariert und aufgearbeitet.",
      bild: "reparatur.jpg"
    }
  ],

  /* ---------- Texte der Kontakt-Sektion ---------- */
  kontaktTitel: "Kontakt aufnehmen",
  kontaktText: "Sie haben ein Projekt oder eine Frage? Rufen Sie an oder schreiben Sie uns – wir melden uns rasch bei Ihnen."
};
