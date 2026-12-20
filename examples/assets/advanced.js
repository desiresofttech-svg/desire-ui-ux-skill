/* Desire UI/UX Skill — advanced interactions (MIT, zero dependencies)
   Progressive enhancement: every page works without this file.
   All motion respects prefers-reduced-motion. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---- toast ---- */
  window.desireToast = function (msg) {
    var stack = $(".toast-stack");
    if (!stack) { stack = document.createElement("div"); stack.className = "toast-stack"; stack.setAttribute("aria-live", "polite"); document.body.appendChild(stack); }
    var t = document.createElement("div"); t.className = "toast-item"; t.textContent = msg;
    stack.appendChild(t); setTimeout(function () { t.remove(); }, 4200);
  };

  /* ---- scroll reveal ---- */
  var revealEls = $$(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---- count-up ---- */
  function countUp(el) {
    var target = parseFloat(el.getAttribute("data-count-up"));
    var prefix = el.getAttribute("data-prefix") || "", suffix = el.getAttribute("data-suffix") || "";
    var decimals = (String(target).split(".")[1] || "").length;
    function fmt(v) { return prefix + v.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix; }
    if (reduced) { el.textContent = fmt(target); return; }
    var start = null, dur = 900;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  $$("[data-count-up]").forEach(function (el) {
    if (!("IntersectionObserver" in window)) { countUp(el); return; }
    var io2 = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { countUp(el); io2.disconnect(); } });
    }, { threshold: 0.4 });
    io2.observe(el);
  });

  /* ---- tilt cards ---- */
  if (!reduced && window.matchMedia("(hover:hover)").matches) {
    $$(".tilt").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "perspective(800px) rotateX(" + (-y * 3.5) + "deg) rotateY(" + (x * 3.5) + "deg) translateY(-2px)";
      });
      card.addEventListener("pointerleave", function () { card.style.transform = ""; });
    });
    /* magnetic primary buttons */
    $$(".magnetic").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        btn.style.transform = "translate(" + x * 0.10 + "px," + y * 0.16 + "px)";
      });
      btn.addEventListener("pointerleave", function () { btn.style.transform = ""; });
    });
  }

  /* ---- carousel ---- */
  $$("[data-carousel]").forEach(function (root) {
    var track = $(".carousel-track", root), slides = $$(".carousel-slide", root);
    var dotsWrap = $(".carousel-dots", root), idx = 0, timer = null;
    slides.forEach(function (_, i) {
      var d = document.createElement("button");
      d.setAttribute("aria-label", "Go to slide " + (i + 1));
      d.addEventListener("click", function () { go(i); restart(); });
      dotsWrap.appendChild(d);
    });
    var dots = $$("button", dotsWrap);
    function go(i) {
      idx = (i + slides.length) % slides.length;
      track.style.transform = "translateX(-" + idx * 100 + "%)";
      dots.forEach(function (d, j) { d.setAttribute("aria-current", j === idx ? "true" : "false"); });
    }
    function restart() { if (timer) clearInterval(timer); if (!reduced) timer = setInterval(function () { go(idx + 1); }, 5000); }
    root.addEventListener("pointerenter", function () { if (timer) clearInterval(timer); });
    root.addEventListener("pointerleave", restart);
    var prev = $("[data-carousel-prev]", root), next = $("[data-carousel-next]", root);
    if (prev) prev.addEventListener("click", function () { go(idx - 1); restart(); });
    if (next) next.addEventListener("click", function () { go(idx + 1); restart(); });
    go(0); restart();
  });

  /* ---- pricing monthly/yearly toggle ---- */
  $$("[data-billing-toggle]").forEach(function (toggle) {
    toggle.addEventListener("change", function () {
      var yearly = toggle.checked;
      $$("[data-monthly]").forEach(function (el) {
        el.classList.add("flip");
        setTimeout(function () {
          el.textContent = yearly ? el.getAttribute("data-yearly") : el.getAttribute("data-monthly");
          el.classList.remove("flip");
        }, reduced ? 0 : 120);
      });
      $$("[data-billing-note]").forEach(function (el) {
        el.textContent = yearly ? "per year, billed annually" : "per month, billed monthly";
      });
    });
  });

  /* ---- OTP inputs ---- */
  $$(".otp").forEach(function (wrap) {
    var inputs = $$("input", wrap);
    inputs.forEach(function (input, i) {
      input.addEventListener("input", function () {
        input.value = input.value.replace(/\D/g, "").slice(-1);
        if (input.value && i < inputs.length - 1) inputs[i + 1].focus();
        wrap.dispatchEvent(new CustomEvent("otp-change", { bubbles: true, detail: inputs.map(function (x) { return x.value; }).join("") }));
      });
      input.addEventListener("keydown", function (e) {
        if (e.key === "Backspace" && !input.value && i > 0) inputs[i - 1].focus();
      });
      input.addEventListener("paste", function (e) {
        e.preventDefault();
        var text = (e.clipboardData.getData("text") || "").replace(/\D/g, "");
        inputs.forEach(function (x, j) { x.value = text[j] || ""; });
        var last = Math.min(text.length, inputs.length - 1); inputs[last].focus();
      });
    });
  });

  /* ---- theme palette switcher ---- */
  $$("[data-palette-btn]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var name = btn.getAttribute("data-palette-btn");
      if (name) document.documentElement.setAttribute("data-palette", name);
      else document.documentElement.removeAttribute("data-palette");
      $$("[data-palette-btn]").forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
    });
  });
  $$("[data-theme-toggle]").forEach(function (toggle) {
    toggle.addEventListener("change", function () {
      document.documentElement.setAttribute("data-theme", toggle.checked ? "dark" : "light");
    });
  });

  /* ---- drawer (generic) ---- */
  window.desireDrawer = function (drawer, open) {
    var backdrop = $(".drawer-backdrop");
    drawer.classList.toggle("open", open);
    if (backdrop) backdrop.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    if (open) { var f = $("button,input,a", drawer); if (f) f.focus(); }
  };
  $$("[data-drawer-close]").forEach(function (b) {
    b.addEventListener("click", function () { var d = b.closest(".drawer"); if (d) window.desireDrawer(d, false); });
  });
  var bd = $(".drawer-backdrop");
  if (bd) bd.addEventListener("click", function () { $$(".drawer.open").forEach(function (d) { window.desireDrawer(d, false); }); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") $$(".drawer.open").forEach(function (d) { window.desireDrawer(d, false); });
  });

  /* ---- command palette (Ctrl/Cmd+K) ---- */
  var cmdkItems = [
    { label: "Go to Homepage sample", hint: "Page", href: "homepage.html" },
    { label: "Go to Dashboard sample", hint: "Page", href: "dashboard.html" },
    { label: "Go to Login & Register", hint: "Page", href: "auth.html" },
    { label: "Go to Components", hint: "Page", href: "components.html" },
    { label: "Go to Token Playground", hint: "Page", href: "playground.html" },
    { label: "Go to E-commerce sample", hint: "Page", href: "ecommerce.html" },
    { label: "Toggle dark mode", hint: "Action", action: function () {
        var dark = document.documentElement.getAttribute("data-theme") === "dark";
        document.documentElement.setAttribute("data-theme", dark ? "light" : "dark");
        window.desireToast(dark ? "Light mode on" : "Dark mode on");
      } },
    { label: "Show a toast notification", hint: "Action", action: function () { window.desireToast("✅ This is a toast — it confirms without blocking you."); } }
  ];
  var cmdkEl = null, cmdkIndex = 0, cmdkFiltered = cmdkItems, lastFocus = null;
  function closeCmdk() { if (cmdkEl) { cmdkEl.remove(); cmdkEl = null; if (lastFocus) lastFocus.focus(); } }
  function renderCmdk(listEl) {
    listEl.innerHTML = "";
    if (!cmdkFiltered.length) {
      var li = document.createElement("li");
      li.innerHTML = "<button type='button' disabled>No results — try “dashboard”.</button>";
      listEl.appendChild(li); return;
    }
    cmdkFiltered.forEach(function (item, i) {
      var li = document.createElement("li");
      var b = document.createElement("button");
      b.type = "button"; b.setAttribute("aria-selected", i === cmdkIndex ? "true" : "false");
      b.innerHTML = "<span></span><kbd></kbd>";
      b.firstChild.textContent = item.label; b.lastChild.textContent = item.hint;
      b.addEventListener("click", function () { runCmdk(item); });
      b.addEventListener("pointermove", function () { cmdkIndex = i; renderCmdk(listEl); });
      li.appendChild(b); listEl.appendChild(li);
    });
  }
  function runCmdk(item) {
    closeCmdk();
    if (item.href) {
      var here = location.pathname.split("/").pop();
      if (item.href === here) window.desireToast("You are already on this page.");
      else location.href = item.href;
    } else if (item.action) item.action();
  }
  function openCmdk() {
    if (cmdkEl) return;
    lastFocus = document.activeElement;
    cmdkFiltered = cmdkItems; cmdkIndex = 0;
    cmdkEl = document.createElement("div");
    cmdkEl.className = "cmdk-backdrop";
    cmdkEl.innerHTML = "<div class='cmdk' role='dialog' aria-modal='true' aria-label='Command palette'>" +
      "<input type='text' placeholder='Type a command or search pages…' aria-label='Search commands'>" +
      "<ul role='listbox'></ul></div>";
    document.body.appendChild(cmdkEl);
    var input = $("input", cmdkEl), list = $("ul", cmdkEl);
    renderCmdk(list); input.focus();
    cmdkEl.addEventListener("click", function (e) { if (e.target === cmdkEl) closeCmdk(); });
    input.addEventListener("input", function () {
      var q = input.value.toLowerCase();
      cmdkFiltered = cmdkItems.filter(function (i) { return i.label.toLowerCase().indexOf(q) > -1; });
      cmdkIndex = 0; renderCmdk(list);
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); cmdkIndex = Math.min(cmdkIndex + 1, cmdkFiltered.length - 1); renderCmdk(list); }
      else if (e.key === "ArrowUp") { e.preventDefault(); cmdkIndex = Math.max(cmdkIndex - 1, 0); renderCmdk(list); }
      else if (e.key === "Enter" && cmdkFiltered[cmdkIndex]) runCmdk(cmdkFiltered[cmdkIndex]);
      else if (e.key === "Escape") closeCmdk();
    });
  }
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openCmdk(); }
  });
  $$("[data-cmdk-open]").forEach(function (b) { b.addEventListener("click", openCmdk); });

  /* ---- animated canvas line/area chart ---- */
  $$("canvas[data-chart]").forEach(function (canvas) {
    var data = (canvas.getAttribute("data-chart") || "").split(",").map(Number);
    var dpr = window.devicePixelRatio || 1;
    function draw(progress) {
      var w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      canvas.width = w * dpr; canvas.height = h * dpr;
      var ctx = canvas.getContext("2d"); ctx.scale(dpr, dpr);
      var pad = 14, max = Math.max.apply(null, data) * 1.15;
      var pts = data.map(function (v, i) {
        return [pad + (w - pad * 2) * i / (data.length - 1), h - pad - (h - pad * 2) * v / max];
      });
      var style = getComputedStyle(document.documentElement);
      var primary = style.getPropertyValue("--primary").trim() || "#2563eb";
      var border = style.getPropertyValue("--border").trim() || "#cbd5e1";
      ctx.strokeStyle = border; ctx.lineWidth = 1;
      for (var g = 0; g < 4; g++) {
        var y = pad + (h - pad * 2) * g / 3;
        ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(w - pad, y); ctx.stroke();
      }
      var shown = Math.max(2, Math.floor(pts.length * progress));
      ctx.beginPath();
      pts.slice(0, shown).forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); });
      ctx.strokeStyle = primary; ctx.lineWidth = 3; ctx.lineJoin = "round"; ctx.stroke();
      ctx.lineTo(pts[shown - 1][0], h - pad); ctx.lineTo(pts[0][0], h - pad); ctx.closePath();
      ctx.fillStyle = primary + "2e"; ctx.fill();
      pts.slice(0, shown).forEach(function (p) {
        ctx.beginPath(); ctx.arc(p[0], p[1], 4, 0, Math.PI * 2);
        ctx.fillStyle = primary; ctx.fill();
      });
    }
    if (reduced) { draw(1); return; }
    var start = null;
    function anim(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / 750);
      draw(1 - Math.pow(1 - p, 3));
      if (p < 1) requestAnimationFrame(anim);
    }
    requestAnimationFrame(anim);
    window.addEventListener("resize", function () { draw(1); });
  });
})();
