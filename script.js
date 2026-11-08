/* Reads everything from data.js and builds the page. */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Small helper to build elements safely (text is never parsed as HTML)
  function el(tag, props) {
    var node = document.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (k) {
      if (k === "class") node.className = props[k];
      else if (k === "text") node.textContent = props[k];
      else node.setAttribute(k, props[k]);
    });
    for (var i = 2; i < arguments.length; i++) {
      var kid = arguments[i];
      if (kid) node.appendChild(typeof kid === "string" ? document.createTextNode(kid) : kid);
    }
    return node;
  }

  /* ---------- Reveal on scroll ---------- */
  var observer = null;
  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); observer.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
  }
  function reveal(node) {
    node.classList.add("reveal");
    if (observer) observer.observe(node); else node.classList.add("in");
  }

  /* ---------- Profile bindings ---------- */
  $$("[data-bind]").forEach(function (n) {
    var v = PROFILE[n.getAttribute("data-bind")];
    if (v) n.textContent = v;
  });
  $$("[data-link]").forEach(function (a) {
    var key = a.getAttribute("data-link");
    var v = PROFILE[key];
    if (!v) { a.style.display = "none"; return; }
    a.setAttribute("href", key === "email" ? "mailto:" + v : v);
    if (a.textContent === "" ) a.textContent = key === "email" ? v : v.replace(/^https?:\/\/(www\.)?/, "");
  });
  document.title = PROFILE.name + " | " + PROFILE.roles[0] + " · AI & Machine Learning · Cybersecurity";
  $("#resumeLink").setAttribute("href", PROFILE.resume);
  $("#year").textContent = new Date().getFullYear();

  var status = $("#status");
  $("#statusText").textContent = PROFILE.availabilityText;
  if (!PROFILE.available) status.classList.add("off");

  var heroPhoto = $("#heroPhoto");
  if (PROFILE.photo) {
    heroPhoto.textContent = "";
    heroPhoto.classList.add("has-img");
    heroPhoto.appendChild(el("img", { src: PROFILE.photo, alt: "Portrait of " + PROFILE.name }));
  }

  /* ---------- Typed roles ---------- */
  var typedEl = $("#typed");
  if (reduceMotion) {
    typedEl.textContent = PROFILE.roles.join(" | ");
  } else {
    var ri = 0, ci = 0, deleting = false;
    (function tick() {
      var word = PROFILE.roles[ri];
      ci += deleting ? -1 : 1;
      typedEl.textContent = word.slice(0, ci);
      var delay = deleting ? 35 : 70;
      if (!deleting && ci === word.length) { deleting = true; delay = 1600; }
      else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % PROFILE.roles.length; delay = 350; }
      setTimeout(tick, delay);
    })();
  }

  /* ---------- Interests ---------- */
  INTERESTS.forEach(function (t) {
    var li = el("li", { text: t });
    $("#interests").appendChild(li);
    reveal(li);
  });

  /* ---------- Skills ---------- */
  var skillTabs = $("#skillTabs"), skillPanel = $("#skillPanel");
  function showSkills(name) {
    $$(".tab", skillTabs).forEach(function (b) { b.setAttribute("aria-pressed", String(b.textContent === name)); });
    skillPanel.textContent = "";
    SKILLS[name].forEach(function (s, i) {
      skillPanel.appendChild(el("span", { class: "chip", style: "--i:" + i, text: s }));
    });
  }
  Object.keys(SKILLS).forEach(function (name) {
    var b = el("button", { class: "tab", type: "button", "aria-pressed": "false", text: name });
    b.addEventListener("click", function () { showSkills(name); });
    skillTabs.appendChild(b);
  });
  showSkills(Object.keys(SKILLS)[0]);

  /* ---------- Projects ---------- */
  var grid = $("#projectGrid"), filters = $("#projectFilters");
  var cards = [];
  PROJECTS.forEach(function (p) {
    var imgBox = el("div", { class: "photo thumb" });
    if (p.image) { imgBox.classList.add("has-img"); imgBox.appendChild(el("img", { src: p.image, alt: p.title + " screenshot" })); }
    else imgBox.appendChild(el("span", { text: "Project image" }));

    var cat = el("span", { class: "cat", text: p.category });
    if (p.placeholder) cat.appendChild(el("span", { class: "badge", text: "placeholder" }));

    var tags = el("div", { class: "tags" });
    (p.tech || []).forEach(function (t) { tags.appendChild(el("span", { class: "tag", text: t })); });

    var links = el("div", { class: "links" });
    if (p.github) links.appendChild(el("a", { href: p.github, target: "_blank", rel: "noopener noreferrer", text: "GitHub ↗" }));
    if (p.demo) links.appendChild(el("a", { href: p.demo, target: "_blank", rel: "noopener noreferrer", text: "Live demo ↗" }));

    var card = el("article", { class: "card" + (p.featured ? " featured" : ""), "data-cat": p.category },
      imgBox, cat, el("h3", { text: p.title }), el("p", { text: p.description }), tags, links);
    grid.appendChild(card);
    reveal(card);
    cards.push(card);
  });

  var cats = ["All"].concat(PROJECTS.map(function (p) { return p.category; }).filter(function (c, i, a) { return a.indexOf(c) === i; }));
  cats.forEach(function (c) {
    var b = el("button", { class: "tab", type: "button", "aria-pressed": String(c === "All"), text: c });
    b.addEventListener("click", function () {
      $$(".tab", filters).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      cards.forEach(function (card) { card.hidden = !(c === "All" || card.getAttribute("data-cat") === c); });
    });
    filters.appendChild(b);
  });

  /* ---------- Exploring ---------- */
  EXPLORING.forEach(function (x, i) {
    var c = el("div", { class: "explore" },
      el("span", { class: "num", text: "0" + (i + 1) }), el("h3", { text: x.title }), el("p", { text: x.text }));
    $("#exploreGrid").appendChild(c);
    reveal(c);
  });

  /* ---------- Education ---------- */
  EDUCATION.forEach(function (g) {
    var box = el("div", { class: "glass edu" }, el("h3", { text: g.group }));
    g.items.forEach(function (it) {
      box.appendChild(el("div", { class: "edu-item" },
        el("strong", { text: it.title }), el("span", { class: "meta", text: it.meta }), el("p", { text: it.text })));
    });
    $("#eduGrid").appendChild(box);
    reveal(box);
  });

  /* ---------- Contact form (opens the visitor's email app; no backend needed) ---------- */
  $("#contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target;
    var subject = "Portfolio message from " + f.name.value;
    var body = f.message.value + "\n\n" + f.name.value + " (" + f.email.value + ")";
    window.location.href = "mailto:" + PROFILE.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    $("#formNote").textContent = "Opening your email app. If nothing opens, email me directly at " + PROFILE.email + ".";
  });

  /* ---------- Theme toggle ---------- */
  var root = document.documentElement, toggle = $("#themeToggle");
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    toggle.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme");
    $('meta[name="theme-color"]').setAttribute("content", t === "dark" ? "#070b14" : "#f4f5fb");
    try { localStorage.setItem("theme", t); } catch (err) {}
  }
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (err) {}
  setTheme(saved === "light" ? "light" : "dark");
  toggle.addEventListener("click", function () { setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark"); });

  /* ---------- Mobile menu ---------- */
  var menu = $("#menu"), menuBtn = $("#menuToggle");
  menuBtn.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  $$("a", menu).forEach(function (a) {
    a.addEventListener("click", function () { menu.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); });
  });

  /* ---------- Active nav link + back to top ---------- */
  var sections = $$("main section"), navLinks = $$("a", menu), toTop = $("#toTop");
  function onScroll() {
    var current = "";
    sections.forEach(function (s) { if (window.scrollY >= s.offsetTop - 140) current = s.id; });
    navLinks.forEach(function (l) { l.classList.toggle("active", l.getAttribute("href") === "#" + current); });
    toTop.classList.toggle("show", window.scrollY > 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });

  /* ---------- Background: connected nodes ---------- */
  var canvas = $("#bg"), ctx = canvas.getContext("2d"), nodes = [], W, H;
  function resize() {
    W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight;
    var count = Math.min(70, Math.floor((W * H) / 22000));
    nodes = [];
    for (var i = 0; i < count; i++) {
      nodes.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35 });
    }
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    var rgb = getComputedStyle(root).getPropertyValue("--node").trim() || "139, 92, 246";
    for (var i = 0; i < nodes.length; i++) {
      var a = nodes[i];
      if (!reduceMotion) {
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > W) a.vx *= -1;
        if (a.y < 0 || a.y > H) a.vy *= -1;
      }
      ctx.fillStyle = "rgba(" + rgb + ", 0.55)";
      ctx.beginPath(); ctx.arc(a.x, a.y, 1.8, 0, 6.2832); ctx.fill();
      for (var j = i + 1; j < nodes.length; j++) {
        var b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < 130) {
          ctx.strokeStyle = "rgba(" + rgb + "," + (0.22 * (1 - d / 130)) + ")";
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    if (!reduceMotion) requestAnimationFrame(draw);
  }
  resize();
  draw();
  var rt;
  window.addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(function () { resize(); if (reduceMotion) draw(); }, 200);
  });
})();
