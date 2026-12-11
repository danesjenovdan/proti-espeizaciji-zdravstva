(function () {
  "use strict";

  var K = window.KAMPANJA || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Plakatne vrstice: vsaka vrstica zapolni širino svoje skupine ---------- */
  function fitAll() {
    $$("[data-fit]").forEach(function (group) {
      var cs = getComputedStyle(group);
      var target = group.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      if (target <= 0) return;
      $$(".fit", group).forEach(function (el) {
        el.style.fontSize = "100px";
        var w = el.getBoundingClientRect().width;
        if (w > 0) el.style.fontSize = (100 * target / w).toFixed(2) + "px";
      });
    });
  }
  fitAll();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);
  window.addEventListener("load", fitAll);
  var fitTimer;
  window.addEventListener("resize", function () { clearTimeout(fitTimer); fitTimer = setTimeout(fitAll, 60); });

  /* ---------- Rok in cilj ---------- */
  var DNEVI = ["nedelje", "ponedeljka", "torka", "srede", "četrtka", "petka", "sobote"];
  var MESECI = ["januarja", "februarja", "marca", "aprila", "maja", "junija", "julija", "avgusta", "septembra", "oktobra", "novembra", "decembra"];

  var rok = null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(K.rok || "")) {
    var p = K.rok.split("-").map(Number);
    rok = new Date(p[0], p[1] - 1, p[2]);
  }
  if (rok) {
    var kratki = rok.getDate() + ". " + (rok.getMonth() + 1) + ".";
    var dolgi = DNEVI[rok.getDay()] + ", " + rok.getDate() + ". " + MESECI[rok.getMonth()];
    $$("[data-rok='kratki']").forEach(function (el) { el.textContent = kratki; });
    $$("[data-rok='dolgi']").forEach(function (el) { el.textContent = dolgi; });
  }

  if (K.rokUra) $$("[data-ura]").forEach(function (el) { el.textContent = K.rokUra; });

  /* ---------- Odštevalnik do roka ---------- */
  var odst = $("#odstevalnik");
  if (rok && odst) {
    /* Ura roka velja po slovenskem zimskem času (UTC+1), ne glede na to, kje je obiskovalec. */
    var konec = Date.parse(K.rok + "T" + ("0" + (parseInt(K.rokUra, 10) || 0)).slice(-2) + ":00:00+01:00");
    /* slovenske oblike: 1 dan, 2 dneva, 3 dni, 5 dni */
    var oblika = function (n, f) { var r = n % 100; return r === 1 ? f[0] : r === 2 ? f[1] : r === 3 || r === 4 ? f[2] : f[3]; };
    var kos = function (n, f) { return '<span class="countdown__part"><b>' + n + "</b> " + oblika(n, f) + "</span>"; };
    var odstej = function () {
      var ostalo = konec - Date.now();
      if (ostalo <= 0) {
        odst.textContent = "Zbiranje je končano";
        $("#odstevalnik-cilj").hidden = true;
        return;
      }
      var min = Math.ceil(ostalo / 60000);
      var d = Math.floor(min / 1440), h = Math.floor(min % 1440 / 60), m = min % 60;
      var ure = kos(h, ["ura", "uri", "ure", "ur"]);
      var minute = kos(m, ["minuta", "minuti", "minute", "minut"]);
      odst.innerHTML = "Še " + (d ? kos(d, ["dan", "dneva", "dni", "dni"]) + ", " : "") + ure + " in " + minute + ".";
    };
    odstej();
    setInterval(odstej, 5000);
  }

  var fmt = function (n) { return String(Math.round(Number(n))).replace(/\B(?=(\d{3})+(?!\d))/g, "."); };
  if (typeof K.ciljPodpisov === "number") {
    $$("[data-cilj]").forEach(function (el) { el.textContent = fmt(K.ciljPodpisov); });
  }
  if (typeof K.zbranihPodpisov === "number" && K.ciljPodpisov > 0) {
    $("#stevec").hidden = false;
    $("#stevec-zbranih").textContent = fmt(K.zbranihPodpisov);
    var delez = Math.max(0, Math.min(1, K.zbranihPodpisov / K.ciljPodpisov));
    requestAnimationFrame(function () { $("#stevec-crta").style.width = (delez * 100).toFixed(1) + "%"; });
  }

  /* ---------- Obrazec, pošta, kontakt ---------- */
  var gumb = $("#obrazec-gumb");
  if (K.obrazecUrl) {
    gumb.href = K.obrazecUrl;
    gumb.removeAttribute("aria-disabled");
    gumb.textContent = "Prenesi podpisno listo (PDF)";
    gumb.target = "_blank";
    gumb.rel = "noopener";
    $$("[data-obrazec]").forEach(function (a) { a.href = K.obrazecUrl; });
  } else {
    gumb.addEventListener("click", function (e) { e.preventDefault(); });
  }
  if (K.naslovZaPosto) {
    $("#posta").hidden = false;
    $("#posta-naslov").textContent = K.naslovZaPosto;
  }
  if (K.kontakt) {
    var k = $("#kontakt");
    k.href = "mailto:" + K.kontakt;
    k.textContent = K.kontakt;
  }

  /* ---------- Zbirna mesta ---------- */
  var DEMO = [
    { kraj: "Ljubljana", lokacija: "PRIMER – zbirno mesto", naslov: "Primer ulica 1, 1000 Ljubljana", kdaj: "pon–pet 9.00–17.00", lat: 46.0511, lng: 14.5051 },
    { kraj: "Maribor", lokacija: "PRIMER – zbirno mesto", naslov: "Primer ulica 2, 2000 Maribor", kdaj: "pon–pet 10.00–18.00", lat: 46.5547, lng: 15.6459 },
    { kraj: "Koper", lokacija: "PRIMER – zbirno mesto", naslov: "Primer ulica 3, 6000 Koper", kdaj: "tor in čet 16.00–19.00", lat: 45.5481, lng: 13.7302 },
    { kraj: "Celje", lokacija: "PRIMER – zbirno mesto", naslov: "Primer ulica 4, 3000 Celje", kdaj: "sob 9.00–13.00", lat: 46.2389, lng: 15.2675 },
    { kraj: "Novo mesto", lokacija: "PRIMER – zbirno mesto", naslov: "Primer ulica 5, 8000 Novo mesto", kdaj: "pon–pet 8.00–15.00", lat: 45.8011, lng: 15.1710 }
  ];

  var mesta = Array.isArray(K.zbirnaMesta) ? K.zbirnaMesta.slice() : [];
  var demo = false;
  try { demo = new URLSearchParams(location.search).has("demo"); } catch (e) { /* ignore */ }
  if (demo && !mesta.length) {
    mesta = DEMO;
    $("#demo-opozorilo").hidden = false;
  }
  mesta.sort(function (a, b) {
    return String(a.kraj || "").localeCompare(String(b.kraj || ""), "sl") ||
      String(a.lokacija || "").localeCompare(String(b.lokacija || ""), "sl");
  });

  var imaKoord = function (m) { return typeof m.lat === "number" && typeof m.lng === "number"; };
  var el = function (tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  /* Zemljevid */
  var SLO = [[45.42, 13.37], [46.88, 16.61]];
  var map = null;
  var markers = [];
  if (window.L) {
    map = L.map("zemljevid", { scrollWheelZoom: false, zoomSnap: 0.25 });
    map.attributionControl.setPrefix(false);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
    map.fitBounds(SLO);

    var pin = L.divIcon({
      className: "pin",
      html: '<svg viewBox="0 0 30 40" aria-hidden="true"><path d="M15 2C8 2 2.5 7.4 2.5 14.3 2.5 23.5 15 38 15 38s12.500-14.5 12.500-23.700C27.500 7.400 22 2 15 2z" fill="#ED1C24" stroke="#111" stroke-width="3" stroke-linejoin="miter"/><rect x="11" y="10" width="8" height="8" fill="#fff"/></svg>',
      iconSize: [30, 40],
      iconAnchor: [15, 39],
      popupAnchor: [0, -36]
    });

    mesta.forEach(function (m, i) {
      if (!imaKoord(m)) return;
      var box = el("div");
      box.appendChild(el("b", null, m.lokacija || m.kraj));
      if (m.naslov) box.appendChild(el("div", null, m.naslov));
      if (m.kdaj) box.appendChild(el("div", null, m.kdaj));
      if (m.opomba) box.appendChild(el("div", null, m.opomba));
      var a = el("a", null, "Navodila za pot");
      a.href = "https://www.google.com/maps/dir/?api=1&destination=" + m.lat + "," + m.lng;
      a.target = "_blank";
      a.rel = "noopener";
      box.appendChild(a);
      markers[i] = L.marker([m.lat, m.lng], { icon: pin, title: (m.kraj || "") + " – " + (m.lokacija || "") })
        .addTo(map).bindPopup(box);
      markers[i].on("popupopen", function () { oznaci(i); });
    });

    var tocke = mesta.filter(imaKoord).map(function (m) { return [m.lat, m.lng]; });
    if (tocke.length > 1) map.fitBounds(L.latLngBounds(tocke).pad(0.18));
    else if (tocke.length === 1) map.setView(tocke[0], 13);
  } else {
    $("#zemljevid").hidden = true;
  }

  /* Preglednica */
  var tbody = $("#zm-vrstice");
  var vrstice = [];
  function oznaci(i) {
    vrstice.forEach(function (tr, j) { tr.classList.toggle("is-active", j === i); });
  }

  if (!mesta.length) {
    $("#zm-prazno").hidden = false;
    $(".zm").classList.add("zm--prazno");
    if (map) { map.invalidateSize(); map.fitBounds(SLO); }
  } else {
    $("#zm-seznam").hidden = false;
    /* Stolpec "Kdaj" se pokaže samo, če ima vsaj eno mesto vpisan čas. */
    var imaKdaj = mesta.some(function (m) { return !!m.kdaj; });
    if (!imaKdaj) $("#zm-kdaj-glava").hidden = true;
    mesta.forEach(function (m, i) {
      var tr = el("tr");
      tr.appendChild(el("td", null, m.kraj || ""));
      var td2 = el("td");
      td2.appendChild(el("strong", null, m.lokacija || ""));
      if (m.opomba) td2.appendChild(el("span", "addr", m.opomba));
      tr.appendChild(td2);
      tr.appendChild(el("td", "naslov", m.naslov || ""));
      if (imaKdaj) tr.appendChild(el("td", "kdaj", m.kdaj || ""));
      var td4 = el("td");
      if (map && imaKoord(m)) {
        var b = el("button", "mapbtn", "Na zemljevidu");
        b.type = "button";
        b.addEventListener("click", function () {
          map.flyTo([m.lat, m.lng], 14, { duration: 0.6 });
          markers[i].openPopup();
          $("#zemljevid").scrollIntoView({ behavior: "smooth", block: "center" });
        });
        td4.appendChild(b);
      }
      tr.appendChild(td4);
      tr.dataset.q = [m.kraj, m.lokacija, m.naslov].join(" ").toLowerCase();
      tbody.appendChild(tr);
      vrstice[i] = tr;
    });

    var iskanje = $("#zm-iskanje");
    if (mesta.length < 6) iskanje.parentNode.hidden = true;
    iskanje.addEventListener("input", function () {
      var q = iskanje.value.trim().toLowerCase();
      var n = 0;
      vrstice.forEach(function (tr) {
        var ok = !q || tr.dataset.q.indexOf(q) !== -1;
        tr.hidden = !ok;
        if (ok) n++;
      });
      $("#zm-ni-zadetkov").hidden = n > 0;
    });
  }
  /* ---------- Plakati: gumbi za prenos se pokažejo ob kliku na plakat ---------- */
  $$(".poster__open").forEach(function (btn) {
    var dl = document.getElementById(btn.getAttribute("aria-controls"));
    if (!dl) return;
    dl.hidden = true;
    btn.addEventListener("click", function () {
      var odpri = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", odpri ? "true" : "false");
      dl.hidden = !odpri;
    });
  });
})();
