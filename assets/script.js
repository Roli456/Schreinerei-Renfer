/* Füllt die Seite mit den Angaben aus daten.js. Hier muss nichts geändert werden. */
(function () {
  var d = window.SITE_DATA;
  if (!d) { return; }

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) { e.className = cls; }
    if (text !== undefined) { e.textContent = text; }
    return e;
  }
  function telHref(nr) { return "tel:+41" + nr.replace(/\s+/g, "").replace(/^0/, ""); }

  var k = d.kontakt;
  var adresse = k.strasse + ", " + k.plz + " " + k.ort;

  /* Titel & Kopf */
  document.title = d.firma + " – " + d.slogan + " | " + k.ort;
  $("brand").textContent = d.firma;
  $("hero-titel").textContent = d.firma;
  $("hero-text").textContent = d.slogan + ". " + d.einleitung;
  $("hero").style.backgroundImage =
    "linear-gradient(rgba(35,24,15,.55), rgba(35,24,15,.65)), url('images/" + d.bilder.hero + "')";

  /* Leistungen */
  var cards = $("cards");
  d.leistungen.forEach(function (l) {
    var card = el("article", "card");
    var img = el("img");
    img.src = "images/" + l.bild;
    img.alt = l.titel;
    img.loading = "lazy";
    var body = el("div", "card-body");
    body.appendChild(el("h3", null, l.titel));
    body.appendChild(el("p", null, l.text));
    card.appendChild(img);
    card.appendChild(body);
    cards.appendChild(card);
  });

  /* Über uns */
  $("about-bild").src = "images/" + d.bilder.werkstatt;
  $("about-titel").textContent = d.ueberUns.titel;
  d.ueberUns.text.forEach(function (t) { $("about-text").appendChild(el("p", null, t)); });

  /* Kontakt */
  $("kontakt-titel").textContent = d.kontaktTitel;
  $("kontakt-text").textContent = d.kontaktText;

  var c = $("contact");
  function box(label) {
    var b = el("div", "box");
    b.appendChild(el("h3", null, label));
    return b;
  }
  function link(href, text) {
    var a = el("a", null, text);
    a.href = href;
    return a;
  }

  var b1 = box("Adresse");
  b1.appendChild(el("p", null, d.firma));
  b1.appendChild(el("p", null, k.person));
  b1.appendChild(el("p", null, k.strasse));
  b1.appendChild(el("p", null, k.plz + " " + k.ort));
  var map = link("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(adresse), "Auf Karte anzeigen");
  map.className = "maplink";
  map.target = "_blank";
  map.rel = "noopener";
  b1.appendChild(map);

  var b2 = box("Telefon");
  var p1 = el("p"); p1.appendChild(el("span", "lbl", "Festnetz ")); p1.appendChild(link(telHref(k.telefon), k.telefon));
  var p2 = el("p"); p2.appendChild(el("span", "lbl", "Natel ")); p2.appendChild(link(telHref(k.natel), k.natel));
  b2.appendChild(p1); b2.appendChild(p2);

  var b3 = box("E-Mail");
  var p3 = el("p"); p3.appendChild(link("mailto:" + k.email, k.email));
  b3.appendChild(p3);

  c.appendChild(b1); c.appendChild(b2); c.appendChild(b3);

  if (d.hinweis) { $("hinweis").textContent = d.hinweis; } else { $("hinweis").remove(); }

  $("footer-text").textContent = "© " + new Date().getFullYear() + " " + d.firma + " · " + adresse;
})();
