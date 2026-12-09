/*! Zero Minute Studios — Services & Pricing interactions + Razorpay checkout.
 * Only the PUBLIC Razorpay key id lives here. Payments are charged in INR.
 * Fulfilment happens after payment, server-side, by Zero Minute Studios. */
(function () {
  "use strict";
  var KEY = "rzp_live_U2qiveK6yABHqL";
  var CHECKOUT = "https://checkout.razorpay.com/v1/checkout.js";
  var LOGO = "https://zmshub.github.io/zms/services/zms-mark-560.jpg";
  var d = document, de = d.documentElement, w = window;
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function mq(q) { return w.matchMedia && w.matchMedia(q).matches; }
  var RM = mq("(prefers-reduced-motion: reduce)");
  var FINE = mq("(hover: hover) and (pointer: fine)");

  /* ---------- header state ---------- */
  var top = $("#top");
  function onScroll() { top.classList.toggle("scrolled", w.scrollY > 12); }
  onScroll(); w.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- reveal ---------- */
  var reveals = $$(".reveal");
  if ("IntersectionObserver" in w && !RM) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    reveals.forEach(function (r) { io.observe(r); });
  } else reveals.forEach(function (r) { r.classList.add("in"); });

  /* ---------- pointer: spotlight, hero tilt, card shine, tier tilt, magnetic ---------- */
  if (FINE && !RM) {
    var raf = 0, mx = 0, my = 0;
    w.addEventListener("pointermove", function (e) {
      mx = e.clientX; my = e.clientY;
      if (!raf) raf = requestAnimationFrame(function () {
        raf = 0;
        de.style.setProperty("--mx", mx + "px"); de.style.setProperty("--my", my + "px");
      });
    }, { passive: true });

    var orbit = $(".orbit"), heroA = $(".hero-a");
    if (orbit && heroA) {
      heroA.parentNode.addEventListener("pointermove", function (e) {
        var r = heroA.getBoundingClientRect();
        var x = (e.clientX - (r.left + r.width / 2)) / r.width, y = (e.clientY - (r.top + r.height / 2)) / r.height;
        orbit.style.setProperty("--ry", (x * 14).toFixed(2) + "deg");
        orbit.style.setProperty("--rx", (-y * 14).toFixed(2) + "deg");
      });
      heroA.parentNode.addEventListener("pointerleave", function () { orbit.style.setProperty("--ry", "0deg"); orbit.style.setProperty("--rx", "0deg"); });
    }

    $$(".svc").forEach(function (c) {
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect();
        c.style.setProperty("--sx", (e.clientX - r.left) + "px"); c.style.setProperty("--sy", (e.clientY - r.top) + "px");
      });
    });
    $$(".tilt").forEach(function (t) {
      t.addEventListener("pointermove", function (e) {
        var r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        t.style.setProperty("--px", (x * 100).toFixed(1) + "%"); t.style.setProperty("--py", (y * 100).toFixed(1) + "%");
        t.style.setProperty("--ty", ((x - 0.5) * 7).toFixed(2) + "deg"); t.style.setProperty("--tx", ((0.5 - y) * 7).toFixed(2) + "deg");
      });
      t.addEventListener("pointerleave", function () { t.style.setProperty("--tx", "0deg"); t.style.setProperty("--ty", "0deg"); });
    });
    $$(".mag").forEach(function (b) {
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        var x = (e.clientX - (r.left + r.width / 2)) * 0.18, y = (e.clientY - (r.top + r.height / 2)) * 0.28;
        b.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
      });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });
  }

  /* ---------- tap ripples ---------- */
  if (!RM) d.addEventListener("pointerdown", function (e) {
    var b = e.target.closest && e.target.closest(".btn,.pay");
    if (!b) return;
    var r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2.2, sp = d.createElement("span");
    sp.className = "rip"; sp.style.width = sp.style.height = s + "px";
    sp.style.left = (e.clientX - r.left - s / 2) + "px"; sp.style.top = (e.clientY - r.top - s / 2) + "px";
    b.appendChild(sp); setTimeout(function () { sp.remove(); }, 650);
  });

  /* ---------- filter tabs + search ---------- */
  var tabs = $$(".tab"), pill = $(".tab-pill"), divs = $$(".div"), cards = $$(".svc"), q = $("#q"), empty = $("#empty"), cur = "all";
  cards.forEach(function (c) { c._q = c.textContent.replace(/\s+/g, " ").toLowerCase(); });
  function movePill() {
    var on = tabs.filter(function (t) { return t.getAttribute("aria-selected") === "true"; })[0];
    if (!on || !pill) return;
    pill.style.width = on.offsetWidth + "px"; pill.style.transform = "translateX(" + on.offsetLeft + "px)";
  }
  function apply() {
    var term = (q && q.value || "").trim().toLowerCase(), any = false;
    divs.forEach(function (dv) {
      var showDiv = cur === "all" || dv.dataset.div === cur, n = 0;
      $$(".svc", dv).forEach(function (c) {
        var ok = showDiv && (!term || c._q.indexOf(term) > -1);
        c.hidden = !ok; if (ok) { n++; c.classList.add("in"); }
      });
      dv.hidden = n === 0; if (n) any = true;
    });
    if (empty) empty.hidden = any;
  }
  function select(t, focus) {
    tabs.forEach(function (x) { var on = x === t; x.setAttribute("aria-selected", on ? "true" : "false"); x.tabIndex = on ? 0 : -1; });
    cur = t.dataset.f; apply(); movePill();
    if (focus) t.focus();
    var bar = t.parentNode;
    if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: t.offsetLeft - 16, behavior: RM ? "auto" : "smooth" });
  }
  tabs.forEach(function (t, i) {
    t.tabIndex = i ? -1 : 0;
    t.addEventListener("click", function () {
      select(t);
      var target = $("#packages .list");
      if (target && target.getBoundingClientRect().top < 0) target.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
    });
    t.addEventListener("keydown", function (e) {
      var k = e.key, j = -1;
      if (k === "ArrowRight") j = (i + 1) % tabs.length; else if (k === "ArrowLeft") j = (i - 1 + tabs.length) % tabs.length;
      else if (k === "Home") j = 0; else if (k === "End") j = tabs.length - 1;
      if (j > -1) { e.preventDefault(); select(tabs[j], true); }
    });
  });
  if (q) q.addEventListener("input", apply);
  movePill(); w.addEventListener("resize", movePill);
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(movePill);

  /* ---------- Razorpay loader ---------- */
  var rzpP = null;
  function loadRzp() {
    if (typeof w.Razorpay === "function") return Promise.resolve();
    if (rzpP) return rzpP;
    rzpP = new Promise(function (res, rej) {
      var s = d.createElement("script"); s.src = CHECKOUT; s.async = true;
      s.onload = function () { typeof w.Razorpay === "function" ? res() : rej(); };
      s.onerror = function () { rzpP = null; rej(); };
      d.head.appendChild(s);
    });
    return rzpP;
  }
  var warm = function () { loadRzp().catch(function () {}); };
  if ("requestIdleCallback" in w) requestIdleCallback(warm, { timeout: 4000 }); else setTimeout(warm, 2500);

  /* ---------- modal ---------- */
  var pm = $("#pm"), box = $(".pm-box"), form = $("#pf"), ok = $("#pm-ok"), go = $("#pm-go");
  var fN = $("#f-n"), fE = $("#f-e"), fB = $("#f-b"), fC = $("#f-c"), fX = $("#f-x");
  var sel = null, opener = null, busy = false;
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function focusables() { return $$("button:not([disabled]):not([hidden]),input,textarea,[tabindex]:not([tabindex='-1'])", box).filter(function (x) { return x.offsetParent !== null; }); }
  function openModal(btn) {
    sel = { sku: btn.dataset.sku, amt: parseInt(btn.dataset.amt, 10), svc: btn.dataset.svc, tier: btn.dataset.tier, inr: btn.dataset.inr };
    opener = btn;
    $("#pm-s").textContent = sel.svc + " — " + sel.tier;
    $("#pm-p").textContent = sel.inr;
    go.querySelector("span").textContent = "Continue to payment · " + sel.inr.replace("/month", "");
    form.hidden = false; ok.hidden = true; fX.textContent = "";
    [fN, fE, fB].forEach(function (f) { f.removeAttribute("aria-invalid"); });
    count();
    pm.hidden = false; de.classList.add("pm-open");
    setTimeout(function () { (fN.value ? (fE.value ? fB : fE) : fN).focus(); }, 30);
    warm();
  }
  function closeModal() {
    if (busy) return;
    pm.hidden = true; de.classList.remove("pm-open");
    if (opener && opener.focus) opener.focus();
  }
  function count() {
    var n = fB.value.trim().length;
    fC.textContent = n >= 20 ? n + " characters ✓" : n + " / 20 min";
    fC.classList.toggle("ok", n >= 20);
  }
  fB.addEventListener("input", count);
  [fN, fE, fB].forEach(function (f) { f.addEventListener("input", function () { if (f.getAttribute("aria-invalid")) { f.removeAttribute("aria-invalid"); fX.textContent = ""; } }); });
  pm.addEventListener("click", function (e) { if (e.target === pm) closeModal(); });
  $(".pm-x").addEventListener("click", closeModal);
  $(".pm-done").addEventListener("click", closeModal);
  d.addEventListener("keydown", function (e) {
    if (pm.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); closeModal(); }
    if (e.key === "Tab") {
      var f = focusables(); if (!f.length) return;
      var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && d.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && d.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });

  function fail(msg, field) {
    fX.textContent = msg;
    if (field) { field.setAttribute("aria-invalid", "true"); field.focus(); }
  }
  function mailFallback() {
    return "mailto:zerominutestudios@gmail.com?subject=" + encodeURIComponent("Order: " + sel.svc + " — " + sel.tier + " (Zero Minute Studios)");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    [fN, fE, fB].forEach(function (f) { f.removeAttribute("aria-invalid"); });
    var name = fN.value.trim(), email = fE.value.trim(), brief = fB.value.trim();
    if (name.length < 2) return fail("Please add your name.", fN);
    if (!EMAIL_RE.test(email)) return fail("Please add a valid email so we can reach you.", fE);
    if (brief.length < 20) return fail("Please describe your project in at least 20 characters.", fB);
    fX.textContent = ""; busy = true; go.disabled = true;
    go.querySelector("span").textContent = "Opening secure checkout…";
    loadRzp().then(function () {
      var rzp = new w.Razorpay({
        key: KEY,
        amount: sel.amt,
        currency: "INR",
        name: "Zero Minute Studios",
        description: sel.svc + " — " + sel.tier,
        image: LOGO,
        prefill: { name: name, email: email },
        notes: { sku: sel.sku, type: "service", brief: brief.slice(0, 250), name: name.slice(0, 80) },
        theme: { color: "#8b7bff" },
        handler: function (resp) {
          busy = false; go.disabled = false;
          var pid = (resp && resp.razorpay_payment_id) || "—";
          $("#ok-m").textContent = "We'll email you at " + email + " within 24 hours to confirm your brief.";
          $("#ok-id").textContent = "Payment ID: " + pid;
          form.hidden = true; ok.hidden = false;
          $("#ok-h").focus();
        },
        modal: { ondismiss: function () { busy = false; go.disabled = false; go.querySelector("span").textContent = "Continue to payment · " + sel.inr.replace("/month", ""); } }
      });
      rzp.on("payment.failed", function () {
        busy = false; go.disabled = false;
        go.querySelector("span").textContent = "Try payment again";
        fX.textContent = "The payment didn't go through. You can try again, or email us if you need help.";
      });
      rzp.open();
    }).catch(function () {
      busy = false; go.disabled = false;
      go.querySelector("span").textContent = "Continue to payment · " + sel.inr.replace("/month", "");
      fX.innerHTML = "";
      fX.appendChild(d.createTextNode("Secure checkout couldn't load. Check your connection and try again, or "));
      var a = d.createElement("a"); a.href = mailFallback(); a.textContent = "email us to order"; a.style.color = "inherit";
      fX.appendChild(a); fX.appendChild(d.createTextNode("."));
    });
  });

  $$(".pay").forEach(function (b) { b.addEventListener("click", function () { openModal(b); }); });
})();
