/* ==========================================================================
   Builds the page from js/data.js and adds the animations.
   You normally never need to edit this file — edit data.js instead.
   ========================================================================== */
(function () {
  "use strict";
  var D = window.PORTFOLIO;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function tags(list) { return (list || []).map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join(""); }
  function safeUrl(u) { return /^(https?:|mailto:|tel:|assets\/|#)/.test(u || "") ? u : "#"; }

  var P = D.profile;

  /* ---------------- HERO ---------------- */
  $("#heroStatus").textContent = P.status;
  $("#firstName").textContent = P.firstName;
  $("#lastName").textContent = P.lastName;
  $("#tagline").textContent = P.tagline;
  $("#year").textContent = new Date().getFullYear();

  // profile picture: shows assets/me.jpg when it exists, otherwise a gold monogram
  (function portrait() {
    var img = $("#portraitImg"), box = $("#portrait");
    // tries, in order: profile.avatar from data.js, the src written in index.html, then common names
    var tries = [P.avatar, img.getAttribute("src")].concat(
      ["me", "maomao", "profile", "avatar"].reduce(function (a, n) {
        return a.concat(["jpg", "jpeg", "png", "webp"].map(function (x) { return "assets/" + n + "." + x; }));
      }, [])
    ).filter(function (s, i, arr) { return s && arr.indexOf(s) === i; });
    var i = 0;
    img.onload = function () { box.classList.add("has-img"); };
    img.onerror = function () { i++; if (i < tries.length) img.src = safeUrl(tries[i]); else img.remove(); };
    img.src = safeUrl(tries[0]);
  })();

  // typing effect
  (function typing() {
    var el = $("#roleText"), roles = P.roles, i = 0, j = 0, del = false;
    if (reduce) { el.textContent = roles[0]; return; }
    function tick() {
      var word = roles[i];
      el.textContent = word.slice(0, j);
      if (!del && j === word.length) { del = true; return setTimeout(tick, 1600); }
      if (del && j === 0) { del = false; i = (i + 1) % roles.length; }
      j += del ? -1 : 1;
      setTimeout(tick, del ? 38 : 85);
    }
    tick();
  })();

  /* ---------------- ABOUT ---------------- */
  $("#aboutText").innerHTML = P.about.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  var yearsStudy = Math.max(1, Math.min(new Date().getFullYear(), P.graduation) - P.studyStart);
  var stats = [
    { v: yearsStudy, l: "years of study" },
    { v: D.projects.length, l: "projects" },
    { v: D.certificates.length, l: "certificates" },
    { v: D.experience.length, l: "experiences" }
  ];
  $("#stats").innerHTML = stats.map(function (s) {
    return '<div class="stat"><b data-count="' + s.v + '">0</b><span>' + esc(s.l) + "</span></div>";
  }).join("");

  $("#skills").innerHTML = D.skills.map(function (g, i) {
    return '<article class="skill" data-reveal style="--d:' + (i * .08) + 's"><span class="skill__kana">' + esc(g.kana) + "</span><h4>" + esc(g.group) +
      '</h4><div class="skill__items">' + tags(g.items) + "</div></article>";
  }).join("");
  var langs = document.createElement("div");
  langs.className = "langs"; langs.setAttribute("data-reveal", "");
  langs.innerHTML = D.languages.map(function (l) { return '<span class="chip">' + esc(l.name) + (l.level ? " · <b>" + esc(l.level) + "</b>" : "") + "</span>"; }).join("");
  $("#skills").after(langs);

  /* ---------------- PROJECTS ---------------- */
  function linkButtons(links, small) {
    var map = { live: "Live demo", repo: "Code", paper: "Paper", demo: "Demo", video: "Video", api: "API status", poster: "Poster" };
    return Object.keys(links || {}).filter(function (k) { return links[k]; }).map(function (k, i) {
      var cls = i === 0 ? "btn btn--primary" : "btn btn--ghost";
      return '<a class="' + cls + " magnetic" + (small ? " btn--sm" : "") + '" href="' + esc(safeUrl(links[k])) + '" target="_blank" rel="noopener">' + (map[k] || k) + " <span>↗</span></a>";
    }).join("");
  }

  var feat = D.projects.filter(function (p) { return p.featured; })[0];
  if (feat) {
    $("#featured").innerHTML =
      '<article class="featured" data-reveal>' +
        '<div class="featured__body"><span class="featured__badge">★ Featured project</span>' +
        "<h3>" + esc(feat.title) + "</h3><p>" + esc(feat.summary) + "</p>" +
        "<ul>" + (feat.highlights || []).map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul>" +
        '<div class="tags">' + tags(feat.tags) + "</div>" +
        (feat.team ? '<p class="team">' + esc(feat.team) + "</p>" : "") +
        '<div class="featured__links">' + linkButtons(feat.links) + "</div>" +
        (feat.note ? '<p class="note">' + esc(feat.note) + "</p>" : "") + "</div>" +
        '<div class="featured__side"><div class="featured__stats">' +
        (feat.stats || []).map(function (s) { return '<div class="stat"><b data-count="' + s.value + '">0</b><span>' + esc(s.label) + "</span></div>"; }).join("") +
        '</div><div class="featured__code"><i>POST</i> /api/exercises/<b>:id</b>/submit<br><i>→</i> tests <b>passed</b> · xp <b>+40</b><br><i>→</i> ability <b>↑</b> next: weakest chapter</div></div>' +
      "</article>";
  }

  var rest = D.projects.filter(function (p) { return !p.featured; });
  var cats = ["All"];
  rest.forEach(function (p) { (p.category || []).forEach(function (c) { if (cats.indexOf(c) < 0) cats.push(c); }); });
  $("#filters").innerHTML = cats.map(function (c, i) { return '<button class="filter' + (i === 0 ? " active" : "") + '" data-f="' + esc(c) + '">' + esc(c) + "</button>"; }).join("");

  var gradients = ["linear-gradient(135deg,#2c3a8c,#6a4fc2)", "linear-gradient(135deg,#1f5f78,#4a5be0)", "linear-gradient(135deg,#6a3a78,#c0618f)", "linear-gradient(135deg,#2a2f6b,#4f9bb3)"];
  $("#projectGrid").innerHTML = rest.map(function (p, i) {
    var hasLinks = p.links && Object.keys(p.links).some(function (k) { return p.links[k]; });
    var bg = p.image ? "background-image:url('" + esc(safeUrl(p.image)) + "')" : "background:" + gradients[i % gradients.length];
    return '<article class="card' + (hasLinks ? "" : " soon") + '" data-reveal data-cat="' + esc((p.category || []).join("|")) + '" style="--d:' + ((i % 3) * .1) + 's">' +
      '<div class="card__img" style="' + bg + '">' + (p.image ? "" : "<span>" + esc(p.title.charAt(0)) + "</span>") + "</div>" +
      '<div class="card__meta"><span>' + esc((p.category || []).join(" · ")) + "</span><span>" + esc(p.year) + "</span></div>" +
      "<h3>" + esc(p.title) + "</h3><p>" + esc(p.summary) + "</p>" +
      '<div class="tags">' + tags(p.tags) + "</div>" +
      '<div class="card__links">' + linkButtons(p.links, true) + "</div></article>";
  }).join("");

  $("#filters").addEventListener("click", function (e) {
    var b = e.target.closest(".filter"); if (!b) return;
    $$(".filter").forEach(function (x) { x.classList.toggle("active", x === b); });
    var f = b.dataset.f;
    $$("#projectGrid .card").forEach(function (c) {
      var show = f === "All" || c.dataset.cat.split("|").indexOf(f) > -1;
      if (show) {
        if (c.hidden) { c.hidden = false; c.classList.add("hide"); requestAnimationFrame(function () { requestAnimationFrame(function () { c.classList.remove("hide"); }); }); }
      } else if (!c.hidden) {
        c.classList.add("hide");
        setTimeout(function () { if (c.classList.contains("hide")) c.hidden = true; }, 380);
      }
    });
  });

  /* ---------------- RESEARCH ---------------- */
  if (D.research && D.research.length) {
    $("#research").hidden = false; $("#navResearch").hidden = false;
    $("#researchGrid").innerHTML = D.research.map(function (r, i) {
      return '<article class="card" data-reveal style="--d:' + (i * .1) + 's"><div class="card__meta"><span>' + esc(r.venue) + "</span><span>" + esc(r.year) + "</span></div>" +
        "<h3>" + esc(r.title) + '</h3><p style="flex:none"><b>' + esc(r.authors) + "</b></p><p>" + esc(r.abstract) + "</p>" +
        '<div class="tags">' + tags(r.tags) + '</div><div class="card__links">' + linkButtons(r.links, true) + "</div></article>";
    }).join("");
  }

  /* ---------------- TIMELINE ---------------- */
  var certIndex = {};
  D.certificates.forEach(function (c, i) { certIndex[c.id] = i; });
  $("#timeline").insertAdjacentHTML("beforeend", D.experience.map(function (e) {
    var has = e.cert && certIndex[e.cert] != null;
    return '<li class="tl" data-reveal><div class="tl__top"><span class="tl__date">' + esc(e.date) + '</span><span class="tl__type">' + esc(e.type) + "</span></div>" +
      "<h3>" + esc(e.org) + "</h3><h4>" + esc(e.role) + "</h4><p>" + esc(e.text) + "</p>" +
      (has ? '<button data-cert="' + certIndex[e.cert] + '">View certificate ✦</button>' : "") + "</li>";
  }).join(""));
  $("#timeline").addEventListener("click", function (e) {
    var b = e.target.closest("[data-cert]"); if (b) openLightbox(+b.dataset.cert);
  });

  /* ---------------- CERTIFICATES + LIGHTBOX ---------------- */
  $("#certGrid").innerHTML = D.certificates.map(function (c, i) {
    return '<button class="cert tilt" data-reveal data-i="' + i + '" style="--d:' + ((i % 4) * .08) + 's" aria-label="Open ' + esc(c.title) + '">' +
      '<div class="cert__img" style="background-image:url(\'' + esc(safeUrl(c.image)) + '\')"></div>' +
      "<h4>" + esc(c.title) + "</h4><p><b>" + esc(c.issuer) + "</b> · " + esc(c.date) + "</p></button>";
  }).join("");
  $("#certGrid").addEventListener("click", function (e) {
    var b = e.target.closest(".cert"); if (b) openLightbox(+b.dataset.i);
  });

  var lb = $("#lightbox"), cur = 0, lastFocus = null;
  function showCert(i) {
    cur = (i + D.certificates.length) % D.certificates.length;
    var c = D.certificates[cur];
    $("#lbImg").src = c.image; $("#lbImg").alt = c.title + " — " + c.issuer;
    $("#lbCap").textContent = c.title + " · " + c.issuer + " · " + c.date;
  }
  function openLightbox(i) { lastFocus = document.activeElement; showCert(i); lb.hidden = false; document.body.style.overflow = "hidden"; $("#lbClose").focus(); }
  function closeLightbox() { lb.hidden = true; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
  $("#lbClose").onclick = closeLightbox;
  $("#lbPrev").onclick = function () { showCert(cur - 1); };
  $("#lbNext").onclick = function () { showCert(cur + 1); };
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showCert(cur - 1);
    if (e.key === "ArrowRight") showCert(cur + 1);
  });

  /* ---------------- EDUCATION ---------------- */
  var ed = D.education;
  $("#edu").innerHTML = '<span class="edu__years">' + esc(ed.years) + "</span><h3>" + esc(ed.degree) + "</h3><h4>" + esc(ed.school) + "</h4><p>" + esc(ed.text) + '</p><div class="tags">' + tags(ed.tags) + "</div>";

  /* ---------------- CONTACT ---------------- */
  $("#contactSub").textContent = "currently looking for internships — and always up for a good collaboration";
  $("#contactInfo").innerHTML =
    '<a class="info" href="mailto:' + esc(P.email) + '"><i>✉</i>' + esc(P.email) + "</a>" +
    '<a class="info" href="tel:' + esc(P.phone.replace(/\s/g, "")) + '"><i>✆</i>' + esc(P.phone) + "</a>" +
    '<div class="info"><i>⌂</i>' + esc(P.location) + "</div>" +
    '<div class="socials">' + P.socials.map(function (s) { return '<a class="btn btn--ghost btn--sm magnetic" target="_blank" rel="noopener" href="' + esc(safeUrl(s.url)) + '">' + esc(s.label) + " <span>↗</span></a>"; }).join("") +
    '<a class="btn btn--primary btn--sm magnetic" href="' + esc(safeUrl(P.cv)) + '" target="_blank" rel="noopener">Download CV <span>↓</span></a></div>';
  $("#contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target;
    var body = f.message.value + "\n\n— " + f.name.value + " (" + f.email.value + ")";
    window.location.href = "mailto:" + P.email + "?subject=" + encodeURIComponent("Hello from " + f.name.value) + "&body=" + encodeURIComponent(body);
  });

  /* ---------------- SCROLL REVEAL ---------------- */
  $$(".section__head").forEach(function (h) { h.setAttribute("data-reveal", ""); });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      $$("[data-count]", en.target).forEach(countUp);
      if (en.target.matches("[data-count]")) countUp(en.target);
      io.unobserve(en.target);
    });
  }, { threshold: .14, rootMargin: "0px 0px -6% 0px" });
  $$("[data-reveal]").forEach(function (el, i) {
    if (el.closest(".hero__text, .hero__art") && !el.style.getPropertyValue("--d")) el.style.setProperty("--d", (i * .12) + "s");
    io.observe(el);
  });

  function countUp(el) {
    if (el.dataset.done) return; el.dataset.done = 1;
    var to = +el.dataset.count, t0 = performance.now(), dur = 1100;
    if (reduce) { el.textContent = to; return; }
    (function step(t) {
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * e);
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ---------------- SCROLL EFFECTS ---------------- */
  var nav = $("#nav"), bar = $("#progress"), fill = $("#timelineFill"), tl = $("#timeline");
  var links = $$(".nav__links a[href^='#']");
  function onScroll() {
    var h = document.documentElement, max = h.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
    // timeline fill
    var r = tl.getBoundingClientRect();
    var p = Math.min(1, Math.max(0, (innerHeight * .6 - r.top) / r.height));
    fill.style.height = (p * 100) + "%";
    // active link
    var current = "";
    $$("main section[id]").forEach(function (s) { if (!s.hidden && s.getBoundingClientRect().top < innerHeight * .4) current = s.id; });
    links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + current); });
  }
  var ticking = false;
  addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { onScroll(); ticking = false; }); } }, { passive: true });
  onScroll();

  // mobile menu
  var toggle = $("#navToggle"), menu = $("#navLinks");
  toggle.addEventListener("click", function () {
    var open = menu.classList.toggle("open"); toggle.setAttribute("aria-expanded", open);
  });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) { menu.classList.remove("open"); toggle.setAttribute("aria-expanded", false); } });


  /* ---------------- FLOWERS THAT BLOOM AS YOU SCROLL ----------------
     Each .bloomer holds flowers placed by [type, colour, x%, y%, size px, delay s, tilt deg].
     They open one after another when the area scrolls into view. */
  var BOUQUETS = {
    hero: [
      ["blossom", "pink",   4, 34, 62, .2, -8], ["lily", "white",  -2, 62, 86, .5, 6], ["bell", "blue",   96, 22, 78, .8, 10],
      ["lily", "yellow", 102, 58, 92, 1.1, -6], ["blossom", "violet", 90, 92, 58, 1.4, 12], ["bell", "blue", 10, 96, 66, 1.7, -10],
      ["blossom", "pink", 52, 102, 52, 2.0, 4], ["lily", "white", 100, 90, 64, 2.2, 14]
    ],
    side: [
      ["lily", "white", 3, 12, 74, 0, 6], ["bell", "blue", 97, 40, 80, .3, -8], ["blossom", "pink", 6, 78, 58, .6, 10],
      ["lily", "yellow", 95, 92, 70, .9, -4]
    ],
    corner: [
      ["bell", "blue", 8, 50, 76, 0, -8], ["lily", "white", 28, 30, 84, .3, 8], ["blossom", "violet", 48, 60, 56, .6, 0],
      ["lily", "yellow", 68, 30, 78, .9, -10], ["bell", "blue", 90, 52, 72, 1.2, 10], ["blossom", "pink", 18, 86, 46, 1.5, 0], ["blossom", "pink", 80, 88, 48, 1.7, 0]
    ]
  };
  var SYM = { lily: "s-lily", bell: "s-bell", blossom: "s-blossom" };
  function buildBouquet(el, set) {
    var html = "";
    set.forEach(function (f, i) {
      // a leaf under every flower for a little stem feel
      html += '<svg class="lf" style="--x:' + f[2] + '%;--y:' + (f[3] + f[4] / 3.2) + '%;--s:' + (f[4] * .5) + 'px;--r:' + (f[6] * 4 + (i % 2 ? 28 : -28)) + 'deg;--d:' + Math.max(0, f[5] - .15) + 's" viewBox="0 0 40 100"><use href="#s-leaf"/></svg>';
      html += '<span class="fl fl-' + f[1] + '" style="--x:' + f[2] + '%;--y:' + f[3] + '%;--s:' + f[4] + 'px;--d:' + f[5] + 's;--r:' + f[6] + 'deg"><svg viewBox="-50 -50 100 100"><use href="#' + SYM[f[0]] + '"/></svg></span>';
    });
    el.innerHTML = html;
  }
  

  // section bouquets (drawn behind content, in the margins)
  var decorTargets = [["#about", "side"], ["#projects", "corner"], ["#certificates", "side"], ["#contact", "corner"]];
  decorTargets.forEach(function (t) {
    var sec = $(t[0]); if (!sec) return;
    var wrap = document.createElement("div");
    wrap.className = "bloomer bloomer--section"; wrap.setAttribute("aria-hidden", "true");
    wrap.style.cssText = "position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0";
    buildBouquet(wrap, BOUQUETS[t[1]]);
    wrap.dataset.bloom = "1";
    sec.style.position = "relative"; sec.insertBefore(wrap, sec.firstChild);
  });
  // vine + tiny flowers under each section heading
  $$(".section__head").forEach(function (h, i) {
    var g = document.createElement("div");
    g.className = "garland"; g.style.cssText = "height:64px;margin-top:22px";
    g.innerHTML = '<svg class="garland__vine" viewBox="0 0 560 64" preserveAspectRatio="none"><path pathLength="1" d="M0 40 C70 8 130 8 200 32 S330 60 400 30 S510 10 560 36"/></svg>' +
      '<div class="bloomer" style="position:absolute;inset:0"></div>';
    h.appendChild(g);
    buildBouquet($(".bloomer", g), [["blossom", ["pink", "violet", "yellow"][i % 3], 22, 44, 30, .5, 0], ["bell", "blue", 50, 54, 34, .8, 0], ["blossom", ["white", "pink"][i % 2], 78, 38, 28, 1.1, 0]]);
  });

  // open flowers when their area is on screen
  var bloomIO = new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); bloomIO.unobserve(en.target); } });
  }, { threshold: .15 });
  $$("[data-bloom], .garland").forEach(function (el) { bloomIO.observe(el); });

  // a handful of flowers drift in as you scroll through long sections
  var drift = [];
  $$(".bloomer--section").forEach(function (w) { drift.push(w); });
  addEventListener("scroll", function () {
    drift.forEach(function (w) {
      var r = w.parentNode.getBoundingClientRect(), p = (innerHeight - r.top) / (innerHeight + r.height);
      w.style.transform = "translateY(" + ((p - .5) * -60) + "px)";
    });
  }, { passive: true });

  /* ---------------- LOADER ---------------- */
  function hideLoader() {
    $("#loader").classList.add("done");
    setTimeout(function () { nav.classList.add("show"); }, 350);
  }
  var loaded = false;
  function finish() { if (loaded) return; loaded = true; hideLoader(); }
  setTimeout(finish, reduce ? 0 : 1300);
  window.addEventListener("load", function () { setTimeout(finish, reduce ? 0 : 1100); });

  /* ---------------- 3D TILT + MAGNETIC ---------------- */
  if (finePointer && !reduce) {
    document.addEventListener("pointermove", function (e) {
      var t = e.target.closest && e.target.closest(".card, .cert, .featured");
      $$(".card, .cert").forEach(function (c) { if (c !== t && c.style.transform) { c.style.transform = ""; } });
      if (t && !t.classList.contains("featured")) {
        var r = t.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        t.style.transform = "perspective(900px) rotateX(" + (-y * 7) + "deg) rotateY(" + (x * 9) + "deg) translateY(-6px)";
      }
      var m = e.target.closest && e.target.closest(".magnetic");
      $$(".magnetic").forEach(function (b) { if (b !== m) b.style.translate = ""; });
      if (m) {
        var br = m.getBoundingClientRect();
        m.style.translate = ((e.clientX - br.left - br.width / 2) * .22) + "px " + ((e.clientY - br.top - br.height / 2) * .3) + "px";
      }
    }, { passive: true });
    document.addEventListener("pointerleave", function () {
      $$(".card, .cert").forEach(function (c) { c.style.transform = ""; });
      $$(".magnetic").forEach(function (b) { b.style.translate = ""; });
    });

    // portrait drifts gently with the mouse
    var av = $("#portrait");
    addEventListener("pointermove", function (e) {
      var x = (e.clientX / innerWidth - .5), y = (e.clientY / innerHeight - .5);
      av.style.transform = "translate(" + (x * 14) + "px," + (y * 10) + "px)";
    }, { passive: true });
  }

  /* ---------------- CURSOR STAR + SPARKLE TRAIL ---------------- */
  if (finePointer && !reduce) {
    var star = $("#cursorStar"), lastSpark = 0;
    addEventListener("pointermove", function (e) {
      star.classList.add("on");
      star.style.left = e.clientX + "px"; star.style.top = e.clientY + "px";
      var now = performance.now();
      if (now - lastSpark > 90) {
        lastSpark = now;
        var s = document.createElement("span");
        s.className = "sparkle"; s.textContent = Math.random() > .5 ? "✦" : "✧";
        s.style.left = e.clientX + "px"; s.style.top = e.clientY + "px";
        s.style.setProperty("--x", (Math.random() * 40 - 20) + "px"); s.style.setProperty("--y", (Math.random() * 40 + 10) + "px");
        s.style.color = ["#e2b44f", "#cdbcf5", "#9a78e6", "#4f9bb3"][Math.floor(Math.random() * 4)];
        document.body.appendChild(s); setTimeout(function () { s.remove(); }, 800);
      }
    }, { passive: true });
    document.addEventListener("mouseover", function (e) { star.classList.toggle("big", !!e.target.closest("a, button, .cert, .card")); });
    document.addEventListener("mouseleave", function () { star.classList.remove("on"); });
  }

  /* ---------------- FALLING PETALS ---------------- */
  (function petals() {
    var cv = $("#petals"); if (reduce) return;
    var ctx = cv.getContext("2d"), W, H, dpr = Math.min(2, devicePixelRatio || 1), list = [], running = true;
    function size() { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener("resize", size);
    var count = innerWidth < 600 ? 10 : 18;
    function make(initial) {
      return { x: Math.random() * W, y: initial ? Math.random() * H : -20, s: 7 + Math.random() * 9, v: .5 + Math.random() * .9,
        sw: Math.random() * Math.PI * 2, swS: .006 + Math.random() * .012, r: Math.random() * 6.28, rv: (Math.random() - .5) * .03,
        c: ["#cdbcf5", "#9a78e6", "#8a95f5", "#e88fba", "#f4f0fa"][Math.floor(Math.random() * 5)], o: .25 + Math.random() * .3 };
    }
    for (var i = 0; i < count; i++) list.push(make(true));
    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      list.forEach(function (p, i) {
        p.sw += p.swS; p.y += p.v; p.x += Math.sin(p.sw) * .7 + .15; p.r += p.rv;
        if (p.y > H + 20 || p.x > W + 20) list[i] = make(false);
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = p.o; ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.moveTo(0, -p.s);
        ctx.bezierCurveTo(p.s * .9, -p.s * .7, p.s * .8, p.s * .6, 0, p.s);
        ctx.bezierCurveTo(-p.s * .8, p.s * .6, -p.s * .9, -p.s * .7, 0, -p.s);
        ctx.fill(); ctx.restore();
      });
      requestAnimationFrame(draw);
    }
    draw();
    document.addEventListener("visibilitychange", function () { running = !document.hidden; if (running) draw(); });
  })();

})();
