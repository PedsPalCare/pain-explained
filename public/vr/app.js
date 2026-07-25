/* Pain, Explained · VR — progressive enhancement.
   No dependencies, no network, no storage of health answers.
   Everything here is optional: the page is fully readable with JavaScript off. */

(function () {
  "use strict";

  var root = document.documentElement;
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function motionOff() {
    return root.getAttribute("data-motion") === "reduced" || prefersReducedMotion.matches;
  }

  function on(el, ev, fn, opts) { if (el) el.addEventListener(ev, fn, opts || false); }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }

  /* ---------- Display settings: theme, text size, motion ---------- */

  function readStored(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function writeStored(key, val) {
    try { window.localStorage.setItem(key, val); } catch (e) { /* private mode: ignore */ }
  }

  function applySetting(attr, value) {
    if (value) root.setAttribute(attr, value); else root.removeAttribute(attr);
  }

  function initSettings() {
    // Only display preferences are persisted. No health content is ever stored.
    var theme = readStored("pe-theme");
    if (theme === "dark" || theme === "light") applySetting("data-theme", theme);
    var size = readStored("pe-text-size");
    if (size === "1" || size === "2") applySetting("data-text-size", size);
    var motion = readStored("pe-motion");
    if (motion === "reduced") applySetting("data-motion", motion);

    var themeBtn = $("#toggle-theme");
    on(themeBtn, "click", function () {
      var current = root.getAttribute("data-theme");
      if (!current) {
        current = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      }
      var next = current === "dark" ? "light" : "dark";
      applySetting("data-theme", next);
      writeStored("pe-theme", next);
      themeBtn.setAttribute("aria-pressed", String(next === "dark"));
      syncThemeLabel(themeBtn, next);
    });
    if (themeBtn) {
      var t = root.getAttribute("data-theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      themeBtn.setAttribute("aria-pressed", String(t === "dark"));
      syncThemeLabel(themeBtn, t);
    }

    var sizeBtn = $("#toggle-size");
    on(sizeBtn, "click", function () {
      var cur = root.getAttribute("data-text-size") || "0";
      var next = cur === "0" ? "1" : cur === "1" ? "2" : "0";
      applySetting("data-text-size", next === "0" ? null : next);
      writeStored("pe-text-size", next);
      var label = next === "0" ? "Text size: standard" : next === "1" ? "Text size: large" : "Text size: largest";
      sizeBtn.setAttribute("aria-label", label);
      var span = $(".button-text", sizeBtn);
      if (span) span.textContent = next === "0" ? "A" : next === "1" ? "A+" : "A++";
    });

    var motionBtn = $("#toggle-motion");
    on(motionBtn, "click", function () {
      var reduced = root.getAttribute("data-motion") === "reduced";
      var next = reduced ? null : "reduced";
      applySetting("data-motion", next);
      writeStored("pe-motion", next || "");
      motionBtn.setAttribute("aria-pressed", String(!reduced));
    });
    if (motionBtn && root.getAttribute("data-motion") === "reduced") {
      motionBtn.setAttribute("aria-pressed", "true");
    }
  }

  function syncThemeLabel(btn, theme) {
    var span = $(".button-text", btn);
    if (span) span.textContent = theme === "dark" ? "Light" : "Dark";
    btn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }

  /* ---------- Scroll spy for the section nav ---------- */

  function initScrollSpy() {
    var links = $all(".page-nav a");
    if (!links.length || !("IntersectionObserver" in window)) return;
    var map = {};
    links.forEach(function (a) {
      var id = a.getAttribute("href");
      if (id && id.charAt(0) === "#") map[id.slice(1)] = a;
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (a) { a.removeAttribute("aria-current"); });
          var a = map[entry.target.id];
          if (a) a.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    Object.keys(map).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) io.observe(sec);
    });
  }

  /* ---------- Hero canvas: drifting calm orbs ---------- */

  function initHero() {
    var canvas = $("#hero-canvas");
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var orbs = [];
    var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);

    function palette() {
      var dark = (root.getAttribute("data-theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
      return dark
        ? ["rgba(101,187,181,0.20)", "rgba(125,187,214,0.16)", "rgba(185,155,219,0.16)"]
        : ["rgba(15,93,98,0.10)", "rgba(30,102,133,0.09)", "rgba(96,64,128,0.08)"];
    }

    function resize() {
      var rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function build() {
      var colors = palette();
      orbs = [];
      var count = w < 640 ? 5 : 8;
      for (var i = 0; i < count; i++) {
        orbs.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 60 + Math.random() * 140,
          dx: (Math.random() - 0.5) * 0.25,
          dy: (Math.random() - 0.5) * 0.25,
          c: colors[i % colors.length]
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < orbs.length; i++) {
        var o = orbs[i];
        var g = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
        g.addColorStop(0, o.c);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function step() {
      for (var i = 0; i < orbs.length; i++) {
        var o = orbs[i];
        o.x += o.dx; o.y += o.dy;
        if (o.x < -o.r) o.x = w + o.r; if (o.x > w + o.r) o.x = -o.r;
        if (o.y < -o.r) o.y = h + o.r; if (o.y > h + o.r) o.y = -o.r;
      }
      draw();
      if (!motionOff()) raf = window.requestAnimationFrame(step);
    }

    var raf = null;
    function start() {
      resize(); build(); draw();
      if (raf) window.cancelAnimationFrame(raf);
      if (!motionOff()) raf = window.requestAnimationFrame(step);
    }
    start();
    var rt;
    on(window, "resize", function () { window.clearTimeout(rt); rt = window.setTimeout(start, 150); });
    on(prefersReducedMotion, "change", start);
    var mo = new MutationObserver(function () { build(); if (motionOff()) draw(); else start(); });
    mo.observe(root, { attributes: true, attributeFilter: ["data-theme", "data-motion"] });
  }

  /* ---------- Volume mixer: the pain "volume knob" ---------- */

  function initMixer() {
    var mixer = $("#mixer");
    if (!mixer) return;
    var inputs = $all("input[type=checkbox]", mixer);
    var fill = $("#gauge-fill", mixer);
    var readout = $("#gauge-readout", mixer);
    var caption = $("#gauge-caption", mixer);
    var baseline = 50;

    function update() {
      var v = baseline;
      inputs.forEach(function (inp) {
        if (inp.checked) v += Number(inp.getAttribute("data-weight")) || 0;
      });
      v = clamp(v, 5, 95);
      if (fill) fill.style.width = v + "%";
      if (readout) readout.textContent = v + " / 100";
      var word, tone;
      if (v <= 30) { word = "Turned down"; tone = "Attention, calm, and good sleep are pulling the volume down."; }
      else if (v <= 60) { word = "Middle"; tone = "A mix of dials. Small changes move the needle."; }
      else { word = "Turned up"; tone = "Stress, poor sleep, and focusing on the pain push the volume up."; }
      if (readout) readout.setAttribute("aria-label", "Pain volume " + v + " out of 100: " + word);
      if (caption) caption.textContent = word + " — " + tone;
    }

    inputs.forEach(function (inp) { on(inp, "change", update); });
    update();
  }

  /* ---------- Attention experiment ---------- */

  function initFocus() {
    var stage = $("#focus-stage");
    if (!stage || !stage.getContext) return;
    var ctx = stage.getContext("2d");
    var startBtn = $("#focus-start");
    var timeOut = $("#focus-time");
    var scoreOut = $("#focus-score");
    var pingOut = $("#focus-pings");
    var result = $("#focus-result");
    var resultText = $("#focus-result-text");

    var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var shapes = [], score = 0, pings = 0, running = false, endAt = 0, lastPing = 0, raf = null;

    function resize() {
      var rect = stage.getBoundingClientRect();
      w = rect.width; h = rect.height;
      stage.width = Math.round(w * dpr);
      stage.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    on(window, "resize", function () { if (!running) { resize(); paintIdle(); } });

    function color(name) {
      var s = getComputedStyle(root);
      return s.getPropertyValue(name).trim() || "#0f5d62";
    }

    function spawn() {
      var r = 22 + Math.random() * 14;
      shapes.push({
        x: r + Math.random() * (w - 2 * r),
        y: r + Math.random() * (h - 2 * r),
        r: r,
        dx: motionOff() ? 0 : (Math.random() - 0.5) * 1.6,
        dy: motionOff() ? 0 : (Math.random() - 0.5) * 1.6,
        born: now(),
        life: 1400 + Math.random() * 1400
      });
    }

    function now() { return (window.performance && performance.now) ? performance.now() : Date.now(); }

    function paintIdle() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color("--ink-soft");
      ctx.globalAlpha = 0.75;
      ctx.font = "600 15px " + color("--body-font");
      ctx.textAlign = "center";
      ctx.fillText("Press Start, then tap the calm circles.", w / 2, h / 2);
      ctx.globalAlpha = 1;
    }
    paintIdle();

    function frame() {
      var t = now();
      ctx.clearRect(0, 0, w, h);
      // background pings tick quietly in the corner
      if (t - lastPing > 640) { pings++; lastPing = t; if (pingOut) pingOut.value = String(pings); }

      for (var i = shapes.length - 1; i >= 0; i--) {
        var sp = shapes[i];
        sp.x += sp.dx; sp.y += sp.dy;
        if (sp.x < sp.r || sp.x > w - sp.r) sp.dx *= -1;
        if (sp.y < sp.r || sp.y > h - sp.r) sp.dy *= -1;
        var age = t - sp.born;
        if (age > sp.life) { shapes.splice(i, 1); continue; }
        var alpha = 0.85 * (1 - age / sp.life) + 0.15;
        var g = ctx.createRadialGradient(sp.x, sp.y, 2, sp.x, sp.y, sp.r);
        g.addColorStop(0, color("--brand"));
        g.addColorStop(1, color("--brand-dark"));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (shapes.length < (w < 500 ? 3 : 5) && Math.random() < 0.14) spawn();

      // faint corner ping marker
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = color("--purple");
      ctx.beginPath();
      ctx.arc(w - 16, 16, 5 + (Math.sin(t / 200) + 1) * 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      var remaining = Math.max(0, endAt - t);
      if (timeOut) timeOut.value = Math.ceil(remaining / 1000) + "s";
      if (remaining <= 0) { stop(); return; }
      raf = window.requestAnimationFrame(frame);
    }

    function hit(px, py) {
      if (!running) return;
      for (var i = shapes.length - 1; i >= 0; i--) {
        var sp = shapes[i];
        var d = Math.hypot(px - sp.x, py - sp.y);
        if (d <= sp.r + 6) {
          shapes.splice(i, 1);
          score++;
          if (scoreOut) scoreOut.value = String(score);
          return;
        }
      }
    }

    function pointerPos(e) {
      var rect = stage.getBoundingClientRect();
      var cx = e.touches ? e.touches[0].clientX : e.clientX;
      var cy = e.touches ? e.touches[0].clientY : e.clientY;
      return { x: cx - rect.left, y: cy - rect.top };
    }

    on(stage, "pointerdown", function (e) { e.preventDefault(); var p = pointerPos(e); hit(p.x, p.y); });

    function start() {
      resize();
      shapes = []; score = 0; pings = 0; running = true;
      if (scoreOut) scoreOut.value = "0";
      if (pingOut) pingOut.value = "0";
      if (result) result.classList.remove("show");
      endAt = now() + 20000; lastPing = now();
      for (var i = 0; i < 3; i++) spawn();
      startBtn.textContent = "Running…";
      startBtn.disabled = true;
      raf = window.requestAnimationFrame(frame);
    }

    function stop() {
      running = false;
      if (raf) window.cancelAnimationFrame(raf);
      startBtn.textContent = "Play again";
      startBtn.disabled = false;
      paintIdle();
      if (result && resultText) {
        resultText.textContent =
          "You tapped " + score + " circles. In the same 20 seconds, " + pings +
          " background pings happened in the corner — and you probably noticed almost none of them. " +
          "Your attention went to the task, not the pings. In a real procedure, an absorbing VR world spends your attention the same way, so fewer pain signals reach full awareness.";
        result.classList.add("show");
      }
    }

    on(startBtn, "click", start);
  }

  /* ---------- Pathway diagram toggle ---------- */

  function initPathway() {
    var wrap = $("#pathway");
    if (!wrap) return;
    var buttons = $all(".pathway-toggle button", wrap);
    var svg = $("#pathway-svg", wrap);
    if (!svg) return;

    function setMode(mode) {
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-mode") === mode));
      });
      svg.setAttribute("data-mode", mode);
      var descend = $("#descend-arrow", svg);
      var descendLabel = $("#descend-label", svg);
      var afterGate = $all(".after-gate", svg);
      var vrOn = mode === "vr";
      if (descend) descend.setAttribute("opacity", vrOn ? "1" : "0.18");
      if (descendLabel) descendLabel.setAttribute("opacity", vrOn ? "1" : "0.25");
      afterGate.forEach(function (dot) {
        dot.setAttribute("r", vrOn ? "4" : "9");
        dot.setAttribute("opacity", vrOn ? "0.5" : "1");
      });
      var brainState = $("#brain-state", svg);
      if (brainState) brainState.textContent = vrOn ? "Alarm: quieter" : "Alarm: loud";
    }

    buttons.forEach(function (b) {
      on(b, "click", function () { setMode(b.getAttribute("data-mode")); });
    });
    setMode("alarm");
  }

  /* ---------- Panorama: drag to look around ---------- */

  function initPano() {
    var stage = $("#pano-stage");
    var canvas = stage ? $("canvas", stage) : null;
    if (!stage || !canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var buttons = $all(".pano-buttons button", document);
    var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var offset = 0, dragging = false, lastX = 0, sceneName = "beach", drift = 0.12;

    function resize() {
      var rect = stage.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    var scenes = {
      beach: { sky: ["#bfe3ef", "#eaf6f2"], skyDark: ["#16323b", "#1d3b40"], sun: "#f6d98a", ground: "#e6d5a8", groundDark: "#3a3324", accent: "#78b6d6", label: "Warm beach" },
      snow: { sky: ["#cfe0ef", "#eef4fb"], skyDark: ["#1a2b3a", "#22384a"], sun: "#eaf2ff", ground: "#f3f7fb", groundDark: "#2b3b47", accent: "#a9c6e0", label: "Snow world" },
      space: { sky: ["#20304d", "#0b1327"], skyDark: ["#10182b", "#05060f"], sun: "#b99bdb", ground: "#141b2e", groundDark: "#0a0f1c", accent: "#7dbbd6", label: "Quiet space" }
    };

    function isDark() {
      return (root.getAttribute("data-theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
    }

    function draw() {
      var s = scenes[sceneName];
      var dark = isDark();
      var sky = dark ? s.skyDark : s.sky;
      var g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, sky[0]); g.addColorStop(1, sky[1]);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      var world = w * 3; // panorama is 3x the viewport
      var ox = ((offset % world) + world) % world;

      // stars for space
      if (sceneName === "space") {
        ctx.fillStyle = "rgba(255,255,255,0.8)";
        for (var i = 0; i < 60; i++) {
          var sx = ((i * 137.5 - ox * 0.5) % world);
          if (sx < 0) sx += world;
          if (sx < w) {
            var sy = (i * 53) % (h * 0.7);
            ctx.globalAlpha = 0.4 + ((i * 17) % 10) / 20;
            ctx.fillRect(sx, sy, 2, 2);
          }
        }
        ctx.globalAlpha = 1;
      }

      // sun / moon parallax
      var sunX = (w * 0.5 - ox * 0.35);
      sunX = ((sunX % world) + world) % world;
      if (sunX < w + 80 && sunX > -80) {
        ctx.fillStyle = s.sun;
        ctx.globalAlpha = 0.9;
        ctx.beginPath();
        ctx.arc(sunX, h * 0.32, sceneName === "snow" ? 34 : 44, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // rolling hills, two parallax layers
      drawHills(ox * 0.55, h * 0.62, dark ? s.groundDark : s.accent, 0.55);
      drawHills(ox * 0.85, h * 0.72, dark ? s.groundDark : s.ground, 1);

      // ground
      ctx.fillStyle = dark ? s.groundDark : s.ground;
      ctx.fillRect(0, h * 0.78, w, h * 0.22);
    }

    function drawHills(shift, baseY, color, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (var x = 0; x <= w; x += 12) {
        var y = baseY + Math.sin((x + shift) / 90) * 22 + Math.sin((x + shift) / 33) * 8;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    var raf = null;
    function loop() {
      if (!dragging && !motionOff()) offset += drift;
      draw();
      raf = window.requestAnimationFrame(loop);
    }

    function startLoop() {
      if (raf) window.cancelAnimationFrame(raf);
      draw();
      if (!motionOff()) raf = window.requestAnimationFrame(loop);
    }

    function pointerX(e) { return e.touches ? e.touches[0].clientX : e.clientX; }
    on(stage, "pointerdown", function (e) { dragging = true; lastX = pointerX(e); stage.setPointerCapture && e.pointerId != null && stage.setPointerCapture(e.pointerId); });
    on(window, "pointermove", function (e) {
      if (!dragging) return;
      var x = pointerX(e);
      offset -= (x - lastX);
      lastX = x;
      if (motionOff()) draw();
    });
    on(window, "pointerup", function () { dragging = false; });
    on(stage, "keydown", function (e) {
      if (e.key === "ArrowLeft") { offset -= 40; draw(); e.preventDefault(); }
      if (e.key === "ArrowRight") { offset += 40; draw(); e.preventDefault(); }
    });

    buttons.forEach(function (b) {
      on(b, "click", function () {
        sceneName = b.getAttribute("data-scene");
        buttons.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        draw();
      });
    });

    on(window, "resize", function () { resize(); draw(); });
    var mo = new MutationObserver(function () { draw(); });
    mo.observe(root, { attributes: true, attributeFilter: ["data-theme", "data-motion"] });
    on(prefersReducedMotion, "change", startLoop);
    startLoop();
  }

  /* ---------- Evidence explorer filter ---------- */

  function initEvidence() {
    var wrap = $("#evidence");
    if (!wrap) return;
    var buttons = $all(".filter-row button", wrap);
    var cards = $all(".evidence-card", wrap);
    var count = $("#evidence-count", wrap);

    function apply(filter) {
      var shown = 0;
      cards.forEach(function (c) {
        var cats = (c.getAttribute("data-cat") || "").split(" ");
        var match = filter === "all" || cats.indexOf(filter) !== -1;
        c.hidden = !match;
        if (match) shown++;
      });
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === filter)); });
      if (count) count.textContent = "Showing " + shown + " of " + cards.length + " sources.";
    }

    buttons.forEach(function (b) { on(b, "click", function () { apply(b.getAttribute("data-filter")); }); });
    apply("all");
  }

  /* ---------- Quiz ---------- */

  function initQuiz() {
    $all(".quiz-item").forEach(function (item) {
      var buttons = $all(".quiz-buttons button", item);
      var answer = $(".quiz-answer", item);
      var correct = item.getAttribute("data-correct");
      buttons.forEach(function (b) {
        on(b, "click", function () {
          buttons.forEach(function (x) { x.disabled = true; x.classList.remove("chosen"); });
          b.classList.add("chosen");
          var right = b.getAttribute("data-choice") === correct;
          if (answer) {
            answer.classList.remove("right", "wrong");
            answer.classList.add("show", right ? "right" : "wrong");
            var head = $(".quiz-verdict", answer);
            if (head) head.textContent = right ? "That's right." : "Not quite.";
          }
        });
      });
    });
  }

  /* ---------- Init on ready ---------- */

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  ready(function () {
    initSettings();
    initScrollSpy();
    initHero();
    initMixer();
    initFocus();
    initPathway();
    initPano();
    initEvidence();
    initQuiz();
  });
})();
