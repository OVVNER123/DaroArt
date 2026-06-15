/* ============================================================
   DaroArt — main.js
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Portfolio (fallback, gdy nie da się wczytać pliku JSON) ----------
     Źródłem danych jest assets/data/portfolio.json (zarządzany przez panel).
     Poniższa lista służy tylko jako kopia zapasowa przy otwarciu lokalnie
     (podwójnym kliknięciem), gdy przeglądarka blokuje wczytanie pliku. */
  const FALLBACK = [
    { img: "assets/img/portfolio/drewno-podroznicy.jpg",     title: "Mali Podróżnicy",                 cat: "portrety",   sub: "Zdjęcie w drewnie", wide: false },
    { img: "assets/img/portfolio/drewno-sarmata.jpg",        title: "Portret sarmacki",                cat: "portrety",   sub: "Portret w drewnie", wide: false },
    { img: "assets/img/portfolio/drewno-portret.jpg",        title: "Portret pirograficzny",           cat: "portrety",   sub: "Ze zdjęcia",        wide: false },
    { img: "assets/img/portfolio/drewno-monalisa.jpg",       title: "Mona Lisa po naszemu",            cat: "popkultura", sub: "Grafika na drewnie",wide: false },
    { img: "assets/img/portfolio/drewno-michal.jpg",         title: "Św. Michał Archanioł",            cat: "sakralne",   sub: "Grawer sakralny",   wide: false },
    { img: "assets/img/portfolio/drewno-jezus-pasterz.jpg",  title: "Dobry Pasterz",                   cat: "sakralne",   sub: "Grawer sakralny",   wide: false },
    { img: "assets/img/portfolio/drewno-jezus-ramka.jpg",    title: "Chrystus w ramie",                cat: "sakralne",   sub: "Obraz w drewnie",   wide: false },
    { img: "assets/img/portfolio/drewno-matka-boska.jpg",    title: "Matka Boska",                     cat: "sakralne",   sub: "Grawer sakralny",   wide: false },
    { img: "assets/img/portfolio/drewno-jezus-plaster.jpg",  title: "Jezus na plastrze drewna",        cat: "sakralne",   sub: "Plaster drewna",    wide: false },
    { img: "assets/img/portfolio/drewno-sport.jpg",          title: "Klaudia Budasz — Mistrz Polski",  cat: "sport",      sub: "Pamiątka sportowa", wide: false },
    { img: "assets/img/portfolio/drewno-herb1.jpg",          title: "Herb klubowy",                    cat: "sport",      sub: "Warstwowy herb",    wide: true },
    { img: "assets/img/portfolio/drewno-herb2.jpg",          title: "Herb piłkarski",                  cat: "sport",      sub: "Warstwowy herb",    wide: false },
    { img: "assets/img/portfolio/drewno-para.jpg",           title: "Dla zakochanych",                 cat: "bliscy",     sub: "Prezent dla pary",  wide: true },
    { img: "assets/img/portfolio/drewno-rodzina.jpg",        title: "Portret rodzinny",                cat: "bliscy",     sub: "Ze zdjęcia",        wide: true },
    { img: "assets/img/portfolio/drewno-koza.jpg",           title: "Pamiątka z dedykacją",            cat: "bliscy",     sub: "Obraz w ramie",     wide: false },
    { img: "assets/img/portfolio/drewno-narodziny.jpg",      title: "Metryczka narodzin",              cat: "bliscy",     sub: "Pamiątka dla dziecka", wide: false },
    { img: "assets/img/portfolio/drewno-wiedzmin.jpg",       title: "Wiedźmin",                        cat: "popkultura", sub: "Grawer w drewnie",  wide: false },
    { img: "assets/img/portfolio/drewno-skyrim.jpg",         title: "Skyrim",                          cat: "popkultura", sub: "Grawer w drewnie",  wide: false },
    { img: "assets/img/portfolio/drewno-zubr.jpg",           title: "Żubr na plastrze drewna",         cat: "natura",     sub: "Plaster drewna",    wide: false },
    { img: "assets/img/portfolio/drewno-wilk.jpg",           title: "Wilki z imionami",                cat: "natura",     sub: "Grawer w drewnie",  wide: false }
  ];

  const gallery = document.getElementById("gallery");
  let PORTFOLIO = [];
  let tiles = [];

  function srcOf(p) {
    // obsługa zarówno pełnej ścieżki (z panelu) jak i samej nazwy pliku
    return (p.img && p.img.indexOf("/") >= 0) ? p.img : ("assets/img/portfolio/" + p.img);
  }

  function buildGallery(list) {
    PORTFOLIO = (list || []).filter(function (p) { return p && p.img; });
    gallery.innerHTML = "";
    PORTFOLIO.forEach(function (p, i) {
      const fig = document.createElement("figure");
      fig.className = "tile" + (p.wide ? " is-wide" : "");
      fig.dataset.cat = p.cat || "";
      fig.dataset.index = i;
      fig.innerHTML =
        '<img src="' + srcOf(p) + '" alt="' + (p.title || "Praca") + ' — DaroArt" loading="lazy">' +
        '<div class="tile__zoom"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/></svg></div>' +
        '<div class="tile__cap"><small>' + (p.sub || "") + '</small><b>' + (p.title || "") + '</b></div>';
      gallery.appendChild(fig);
    });
    tiles = Array.prototype.slice.call(gallery.querySelectorAll(".tile"));
  }

  // Wczytaj dane z pliku JSON (działa po opublikowaniu / na serwerze);
  // w razie niepowodzenia użyj kopii zapasowej.
  fetch("assets/data/portfolio.json", { cache: "no-store" })
    .then(function (r) { if (!r.ok) throw new Error("brak pliku"); return r.json(); })
    .then(function (data) {
      const list = Array.isArray(data) ? data : (data && data.items) ? data.items : null;
      buildGallery(list && list.length ? list : FALLBACK);
    })
    .catch(function () { buildGallery(FALLBACK); });

  /* ---------- Filtry ---------- */
  const filters = document.querySelectorAll(".filter");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filters.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      const f = btn.dataset.filter;
      tiles.forEach(function (t) {
        const show = f === "all" || t.dataset.cat === f;
        t.classList.toggle("hide", !show);
      });
    });
  });

  /* ---------- Lightbox (portfolio + szkło) ---------- */
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCap = document.getElementById("lbCap");
  let lbList = [];
  let lbPos = 0;

  function openLb(list, pos) {
    lbList = list; lbPos = pos;
    renderLb();
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function renderLb() {
    const item = lbList[lbPos];
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbCap.innerHTML = "<small>" + (item.sub || "") + "</small>" + item.title;
  }
  function closeLb() {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  function step(d) { lbPos = (lbPos + d + lbList.length) % lbList.length; renderLb(); }

  gallery.addEventListener("click", function (e) {
    const tile = e.target.closest(".tile");
    if (!tile) return;
    const visible = tiles.filter(function (t) { return !t.classList.contains("hide"); });
    const list = visible.map(function (t) {
      const p = PORTFOLIO[parseInt(t.dataset.index, 10)];
      return { src: srcOf(p), title: p.title, sub: p.sub };
    });
    openLb(list, visible.indexOf(tile));
  });

  document.querySelectorAll(".cat-card").forEach(function (card) {
    card.addEventListener("click", function () {
      openLb([{ src: card.dataset.full, title: card.dataset.title, sub: card.dataset.sub }], 0);
    });
  });

  document.getElementById("lbClose").addEventListener("click", closeLb);
  document.getElementById("lbPrev").addEventListener("click", function () { step(-1); });
  document.getElementById("lbNext").addEventListener("click", function () { step(1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
  });

  /* ---------- Header scroll + back to top ---------- */
  const header = document.getElementById("header");
  const toTop = document.getElementById("toTop");
  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 30);
    toTop.classList.toggle("show", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* ---------- Menu mobilne ---------- */
  const burger = document.getElementById("burger");
  const navLinks = document.getElementById("navLinks");
  burger.addEventListener("click", function () {
    burger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      burger.classList.remove("open");
      navLinks.classList.remove("open");
    });
  });

  /* ---------- Animacje pojawiania ---------- */
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Numer zamówienia ---------- */
  function makeOrderNo() {
    const d = new Date();
    const ymd = "" + d.getFullYear() +
      ("0" + (d.getMonth() + 1)).slice(-2) +
      ("0" + d.getDate()).slice(-2);
    let rnd = "";
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // bez znaków mylących (0/O, 1/I)
    for (let i = 0; i < 4; i++) rnd += chars.charAt(Math.floor(Math.random() * chars.length));
    return "DA-" + ymd + "-" + rnd;
  }

  /* ---------- Formularz kontaktowy (FormSubmit AJAX + zapas mailto) ---------- */
  const form = document.getElementById("contactForm");
  const msg = document.getElementById("formMsg");
  const submitBtn = document.getElementById("submitBtn");
  const EMAIL = "maklermym@gmail.com";

  function showMsg(type, html) {
    msg.className = "form-msg " + type;
    msg.innerHTML = html;
    msg.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }

    const orderNo = makeOrderNo();
    submitBtn.disabled = true;
    const original = submitBtn.textContent;
    submitBtn.textContent = "Wysyłanie…";

    const data = new FormData(form);
    data.set("Nr zamówienia", orderNo);
    data.set("_subject", "Zapytanie DaroArt " + orderNo);

    const okHtml =
      "Dziękujemy! Twoje zapytanie zostało wysłane.<br>" +
      "Twój <b>numer zamówienia: " + orderNo + "</b> — zapisz go, ułatwi kontakt.";

    fetch("https://formsubmit.co/ajax/" + EMAIL, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: data
    })
      .then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function () {
        showMsg("ok", okHtml);
        form.reset();
      })
      .catch(function () {
        // Zapas: otwórz program pocztowy z gotową treścią
        const subject = encodeURIComponent("Zapytanie DaroArt " + orderNo);
        const body = encodeURIComponent(
          "Nr zamówienia: " + orderNo + "\n" +
          "Imię: " + (data.get("Imię") || "") + "\n" +
          "E-mail: " + (data.get("E-mail") || "") + "\n" +
          "Telefon: " + (data.get("Telefon") || "") + "\n" +
          "Usługa: " + (data.get("Usługa") || "") + "\n\n" +
          (data.get("Wiadomość") || "")
        );
        window.location.href = "mailto:" + EMAIL + "?subject=" + subject + "&body=" + body;
        showMsg("ok", "Otwieramy Twój program pocztowy — wyślij gotową wiadomość, aby dokończyć." +
          "<br>Twój <b>numer zamówienia: " + orderNo + "</b>.");
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = original;
      });
  });
})();
