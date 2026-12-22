/*! ZMS Store — Razorpay "Pay by card / UPI" layer (additive).
 * Finds elements with data-sku, and once Razorpay Checkout has loaded, adds a
 * "Pay by card / UPI" button next to them. If checkout.js fails to load, nothing
 * is added and the original buy link keeps working exactly as before.
 * Only the PUBLIC key id lives here. Fulfilment happens server-side after payment.
 */
(function () {
  "use strict";
  if (window.__zmsPay) return;
  window.__zmsPay = true;

  var KEY = "rzp_live_U2qiveK6yABHqL";
  var STORE_NAME = "ZMS Store";
  var FALLBACK_THEME = "#1d1d1f";
  var LOGO = "https://zmshub.github.io/zms/store/favicon.png";

  // sku -> [product name, amount in paise]. Prices mirror the store exactly.
  var P = {
    "midnight-manor": ["Midnight Manor Halloween Escape Room", 19900],
    "operation-raven": ["Operation Raven", 24900],
    "larkspur-case": ["The Larkspur Case", 24900],
    "game-night-pack": ["Game Night Party Pack", 9900],
    "brain-games": ["Brain Games Puzzle Pack", 9900],
    "toddler-busy-book": ["Toddler Busy Book", 19900],
    "montessori-cards": ["Montessori 3-Part Cards", 14900],
    "kids-routine-chore": ["Kids Routine & Chore Chart System", 19900],
    "colourfunn-critters": ["Colourfunn Cute Critters", 9900],
    "colourfunn-dino": ["Colourfunn Dino Pals", 9900],
    "wedding-planner": ["Wedding Budget, Guest List & Seating Planner", 24900],
    "debt-payoff": ["Debt Payoff Tracker", 14900],
    "spendwise": ["SpendWise Salary & Expense Tracker", 14900],
    "discipline-30": ["30-Day Discipline Tracker", 19900],
    "freelancer-kit": ["Freelancer Business Kit", 14900],
    "hr-resume-kit": ["HireReady Fresher Resume Kit", 9900],
    "hr-interview-kit": ["HireReady Fresher Interview Answer Kit", 9900],
    "hr-da-pack": ["HireReady Data Analyst Interview Pack", 9900],
    "hr-referral-kit": ["HireReady Referral & Cold Email Kit", 4900],
    "promptpop-insta": ["PromptPop Instagram & Reels", 9900],
    "promptpop-indian": ["PromptPop Indian Aesthetics", 9900],
    "promptpop-logos": ["PromptPop Logos, Thumbnails & Posters", 9900],
    "promptpop-bundle": ["PromptPop All 3 Bundle", 29900],
    "promptpop-product-photo": ["PromptPop Product Photo Prompts", 9900],
    "spendwise-subscription": ["SpendWise Subscription Tracker", 14900],
    "net-worth-tracker": ["SpendWise Net Worth Tracker", 14900],
    "gst-invoice": ["GST Invoice & Quotation Generator", 14900],
    "shop-bookkeeping": ["Small Shop Bookkeeping & Inventory Sheet", 19900],
    "freelancer-tracker": ["Freelancer Client, Project & Invoice Tracker", 14900],
    "job-tracker": ["Job Application Tracker", 9900],
    "study-planner": ["Study & Exam Planner System", 9900],
    "logic-grid-book": ["Logic Grid Puzzle Book", 14900],
    "nonogram-book": ["Nonogram Picture Logic Puzzles", 9900],
    "sudoku-book": ["Sudoku Brain Training Book", 9900],
    "pitch-deck-template": ["Startup Pitch Deck Template", 29900],
    "sales-crm-tracker": ["Sales Pipeline & CRM Tracker", 19900],
    "project-gantt-planner": ["Project Planner & Gantt Chart", 19900],
    "brand-guidelines-template": ["Brand Guidelines Template", 29900],
    "budget-tracker": ["Budget vs Actual Tracker", 14900],
    "cashflow-tracker": ["Small Business Cash Flow Tracker", 14900],
    "ar-tracker": ["Invoice & Accounts Receivable Tracker", 14900],
    "content-calendar": ["Social Media Content Calendar", 14900],
    "freelancer-onboarding-kit": ["Freelancer Client Onboarding & Proposal Kit", 14900],
    "okr-tracker": ["OKR & Goal Tracker", 14900],
    "meeting-sop-kit": ["Meeting Notes & SOP Template Kit", 14900],
    "cross-stitch": ["Funny Cross Stitch Patterns", 19900],
    "content-brief-kit": ["Content Brief & Editorial Workflow Kit", 14900],
    "pen-pals-stationery": ["Pen Pals Printable Stationery Set", 19900],
    "speakeasy-mystery": ["Last Call at The Midnight Canary", 29900],
    "wizard-school": ["The Stolen Spellbook", 24900],
    "pirate-cove": ["The Skull Cove Treasure", 24900],
    "space-station": ["Mission Aurora", 24900],
    "baby-shower-games": ["Baby Shower Games Bundle", 19900],
    "cryptogram-book": ["Cryptogram Puzzle Book", 9900],
    "cryptogram-book-2": ["Cryptogram Puzzle Book 2", 9900],
    "queens-book": ["Queens Logic Puzzle Book", 9900],
    "sudoku-challenge-book": ["Sudoku Challenge Book", 14900],
    "sudoku-large-print-book": ["Large Print Sudoku Book", 14900],
    "killer-sudoku-book": ["Killer Sudoku Puzzle Book", 14900],
    "calcudoku-book": ["Calcudoku Math Logic Puzzle Book", 9900],
    "client-onboarding-forms-pack": ["Client Onboarding Forms Pack", 14900],
    "creator-rate-card-kit": ["Creator Rate Card Kit", 14900],
    "small-business-inventory-stock-reorder-tracker": ["Small Business Inventory, Stock & Reorder Tracker", 14900],
    "creator-hook-licence-pack": ["Creator Hook Licence Pack", 14900],
    "shop-auto-answer-pack": ["The Shop Auto-Answer Pack", 14900],
    "creator-seller-bundle": ["The Creator Seller Bundle", 29900],
    "shop-search-phrase-bank": ["The Shop Search Phrase Bank", 14900],
    "2027-reset-planner-pack": ["The 2027 Reset Planner Pack", 14900],
    "appointment-booking-tracker": ["Appointment & Booking Tracker", 14900],
    "svc-image-alt-text-standard": ["The ZMS Image Alt-Text Pack", 29900],
    "moody-cinematic-landscapes": ["Moody Cinematic Landscapes Vol. 1", 8000],
    "pop-art-abstract-backgrounds": ["Pop-Art Abstract Backgrounds Vol. 1", 8000],
    "family-fun-routine-printables": ["Family Fun & Routine Printables Pack", 14900],
    "colourfunn-3-book-bundle": ["Colourfunn 3-Book Bundle", 24900],
    "colourfunn-things-that-go": ["Colourfunn Things That Go", 9900],
    "futoshiki-book": ["Futoshiki Inequality Logic Puzzle Book", 14900],
    "takuzu-book": ["Takuzu Binary Logic Puzzle Book", 14900],
    "instantgoods-member-card": ["InstantGoods Member Card", 100]
  };

  // ---- InstantGoods Member Card: 15% off store products for 30 days -------------------
  // Only SHA-256 hashes of valid member IDs are public (store/members.json).
  // The member card itself and services are never discounted.
  var MEMBER_SKU = "instantgoods-member-card";
  var MEMBERS_URL = "/zms/store/members.json";
  var MEMBER_RATE = 0.85;
  var MEM_KEY = "zmsMemberCode";
  var member = { code: null, ok: false };

  function normCode(c) {
    var s = String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (s.length === 10 && s.indexOf("IG") === 0) return "IG-" + s.slice(2, 6) + "-" + s.slice(6, 10);
    return String(c || "").trim().toUpperCase();
  }
  function sha256hex(str) {
    var data = new TextEncoder().encode(str);
    return window.crypto.subtle.digest("SHA-256", data).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
    });
  }
  function verifyCode(code) {
    var c = normCode(code);
    if (!/^IG-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(c) || !(window.crypto && window.crypto.subtle) || !window.fetch) return Promise.resolve(false);
    return Promise.all([
      fetch(MEMBERS_URL + "?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : []; }),
      sha256hex(c)
    ]).then(function (res) {
      var list = res[0], h = res[1], now = Date.now();
      if (!Array.isArray(list)) return false;
      return list.some(function (e) {
        if (typeof e === "string") return e === h;
        if (!e || e.h !== h) return false;
        var exp = e.exp ? Date.parse(e.exp) : NaN;
        return !e.exp || (!isNaN(exp) && exp > now);
      });
    }).catch(function () { return false; });
  }
  var ID_ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
  // The member code is derived deterministically from the Razorpay payment ID
  // (SHA-256 of "<paymentId>|instantgoods-member", first 8 digest bytes mapped
  // into ID_ALPHABET), so the exact code a buyer sees can be recomputed — and
  // switched on — from the payment ID alone.
  function deriveMemberCode(paymentId) {
    var data = new TextEncoder().encode(String(paymentId) + "|instantgoods-member");
    return window.crypto.subtle.digest("SHA-256", data).then(function (buf) {
      var b = new Uint8Array(buf), r = "";
      for (var i = 0; i < 8; i++) r += ID_ALPHABET.charAt(b[i] % 30);
      return "IG-" + r.slice(0, 4) + "-" + r.slice(4);
    });
  }
  function discountable(sku) {
    return !!P[sku] && sku !== MEMBER_SKU && sku.indexOf("svc-") !== 0;
  }
  function priceFor(sku) {
    var base = P[sku][1];
    return (member.ok && discountable(sku)) ? Math.round(base * MEMBER_RATE) : base;
  }
  function rupees(paise) {
    return "\u20b9" + (paise % 100 ? (paise / 100).toFixed(2) : String(paise / 100));
  }

  function toHex(c) {
    var m = c && c.match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,\s/]+([\d.]+))?/);
    if (!m) return null;
    if (m[4] !== undefined && parseFloat(m[4]) === 0) return null;
    return "#" + [m[1], m[2], m[3]].map(function (n) {
      return ("0" + parseInt(n, 10).toString(16)).slice(-2);
    }).join("");
  }

  function themeFor(el) {
    var src = (el.querySelector && el.querySelector(".x-buy")) || el;
    var cs = getComputedStyle(src);
    return toHex(cs.backgroundColor) || toHex(cs.color) || FALLBACK_THEME;
  }

  function css() {
    if (document.getElementById("zms-pay-css")) return;
    var s = document.createElement("style");
    s.id = "zms-pay-css";
    s.textContent =
      ".zms-pay{-webkit-appearance:none;appearance:none;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;" +
      "min-height:44px;padding:0 18px;border-radius:12px;border:1.5px solid var(--zp-c,#1d1d1f);background:transparent;color:var(--zp-c,#1d1d1f);" +
      "font:inherit;font-weight:600;font-size:15px;line-height:1.2;margin:10px 0 0 10px;transition:background .15s,transform .15s;vertical-align:middle}" +
      ".zms-pay:hover{background:color-mix(in srgb,var(--zp-c,#1d1d1f) 10%,transparent)}" +
      ".zms-pay:active{transform:scale(.98)}.zms-pay:focus-visible{outline:2px solid var(--zp-c,#1d1d1f);outline-offset:2px}" +
      ".zms-pay[disabled]{opacity:.6;cursor:progress}" +
      ".x-card .zms-pay{display:flex;width:100%;margin:8px 0 0;border:1px solid var(--stroke-primary,#1d1d1f24);color:var(--text-primary,#1d1d1f);font:var(--type-body-strong,600 15px/1.3 system-ui)}" +
      ".x-card .zms-pay:hover{background:var(--stroke-secondary,#1d1d1f12)}" +
      ".zms-pay svg{width:16px;height:16px;flex:none}" +
      ".zms-pm{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:20px;" +
      "background:rgba(10,10,12,.55);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);animation:zmsFade .2s ease}" +
      ".zms-pm__box{position:relative;width:100%;max-width:400px;background:#fff;color:#1d1d1f;border-radius:20px;padding:32px 26px 24px;text-align:center;" +
      "box-shadow:0 24px 70px rgba(0,0,0,.28);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;animation:zmsPop .28s cubic-bezier(.2,.9,.3,1.2)}" +
      ".zms-pm__tick{width:64px;height:64px;margin:0 auto 16px;border-radius:50%;background:#1f9d55;color:#fff;display:flex;align-items:center;justify-content:center;font-size:34px;line-height:1}" +
      ".zms-pm h2{margin:0 0 8px;font-size:22px;font-weight:700;letter-spacing:-.01em}" +
      ".zms-pm p{margin:0 0 6px;font-size:15px;line-height:1.5;color:#3a3a3c}" +
      ".zms-pm__prod{font-weight:600;color:#1d1d1f}" +
      ".zms-pm__id{margin:16px 0 20px;padding:10px 12px;border-radius:12px;background:#f2f2f4;font:13px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;color:#1d1d1f;word-break:break-all;user-select:all}" +
      ".zms-pm__small{font-size:13px!important;color:#6e6e73!important}" +
      ".zms-pm__ok{-webkit-appearance:none;appearance:none;cursor:pointer;width:100%;min-height:46px;border:0;border-radius:12px;background:#1d1d1f;color:#fff;font:600 16px/1 inherit}" +
      ".zms-pm__x{position:absolute;top:10px;right:12px;width:34px;height:34px;border:0;border-radius:50%;background:transparent;color:#6e6e73;font-size:22px;cursor:pointer}" +
      ".zms-pm__in{display:block;width:100%;min-height:46px;margin:14px 0 6px;padding:0 14px;border-radius:12px;border:1.5px solid #d2d2d7;font:500 16px/1.2 inherit;color:#1d1d1f;background:#fff}" +
      ".zms-pm__in:focus{outline:none;border-color:#7c3aed;box-shadow:0 0 0 3px rgba(124,58,237,.18)}" +
      ".zms-mem{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;margin:0 0 14px;padding:10px 12px;border-radius:14px;border:1px solid var(--line-2,rgba(255,255,255,.16));background:rgba(255,255,255,.03);font-size:.9rem;color:var(--ink-2,#b4b4c6)}" +
      ".zms-mem__lbl{font-weight:600;color:var(--ink,#f4f4fa)}" +
      ".zms-mem__in{flex:0 1 170px;min-width:0;min-height:38px;padding:0 12px;border-radius:10px;border:1px solid var(--line-2,rgba(255,255,255,.16));background:rgba(0,0,0,.25);color:var(--ink,#f4f4fa);font:600 .92rem/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.04em;text-transform:uppercase}" +
      ".zms-mem__in::placeholder{color:var(--ink-3,#8a8aa0);letter-spacing:.02em}" +
      ".zms-mem__in:focus{outline:none;border-color:var(--lav,#c4b5fd)}" +
      ".zms-mem__btn{-webkit-appearance:none;appearance:none;cursor:pointer;min-height:38px;padding:0 14px;border-radius:10px;border:1px solid var(--line-2,rgba(255,255,255,.16));background:rgba(255,255,255,.06);color:var(--ink,#f4f4fa);font:600 .88rem/1 inherit}" +
      ".zms-mem__btn:hover{background:rgba(255,255,255,.12)}.zms-mem__btn[disabled]{opacity:.6;cursor:progress}" +
      ".zms-mem__msg{flex:1 1 200px;min-width:0}.zms-mem__msg.is-ok{color:var(--mint,#7ef0c8);font-weight:600}.zms-mem__msg.is-bad{color:var(--amber,#ffc46b);font-weight:600}" +
      ".zms-mem__x{-webkit-appearance:none;appearance:none;cursor:pointer;border:0;background:none;color:var(--ink-3,#8a8aa0);font:500 .85rem/1 inherit;text-decoration:underline;padding:4px}" +
      ".zms-mprice{display:block;margin-top:2px;font-size:.8rem;font-weight:600;color:var(--mint,#7ef0c8)}" +
      "@keyframes zmsFade{from{opacity:0}to{opacity:1}}@keyframes zmsPop{from{opacity:0;transform:translateY(12px) scale(.96)}to{opacity:1;transform:none}}" +
      "@media (prefers-reduced-motion:reduce){.zms-pm,.zms-pm__box{animation:none}}";
    document.head.appendChild(s);
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function showSuccess(productName, paymentId, email, memberCode) {
    var prev = document.activeElement;
    var wrap = el("div", "zms-pm");
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-labelledby", "zms-pm-title");
    var box = el("div", "zms-pm__box");
    var x = el("button", "zms-pm__x", "\u00d7");
    x.type = "button";
    x.setAttribute("aria-label", "Close");
    var tick = el("div", "zms-pm__tick", "\u2713");
    tick.setAttribute("aria-hidden", "true");
    var h = el("h2", null, "Payment received \u2713");
    h.id = "zms-pm-title";
    var p1 = el("p");
    p1.appendChild(document.createTextNode("Thank you for buying "));
    p1.appendChild(el("span", "zms-pm__prod", productName));
    p1.appendChild(document.createTextNode("."));
    var p2;
    if (memberCode) {
      try { localStorage.setItem(MEM_KEY, memberCode); localStorage.setItem(MEM_KEY + "T", String(Date.now())); } catch (e) {}
      p2 = el("div");
      p2.appendChild(el("p", null, "Your member code:"));
      p2.appendChild(el("div", "zms-pm__id", memberCode));
      p2.appendChild(el("p", "zms-pm__small", "Save it now. It switches on within about 30 minutes and gives 15% off store products for 30 days. Your card and code are also emailed" + (email ? " to " + email : "") + "."));
    } else {
      p2 = el("p", null, email ? ("Your files will be emailed to " + email + " within the hour.") : "Your files will be emailed to you within the hour.");
    }
    var pid = el("div", "zms-pm__id", "Payment ID: " + paymentId);
    var p3 = el("p", "zms-pm__small", "Keep this ID. No email within an hour? Check spam, then write to zerominutestudios@gmail.com with this Payment ID and we'll resend.");
    var ok = el("button", "zms-pm__ok", "Done");
    ok.type = "button";
    box.appendChild(x); box.appendChild(tick); box.appendChild(h); box.appendChild(p1);
    box.appendChild(p2); box.appendChild(pid); box.appendChild(p3); box.appendChild(ok);
    wrap.appendChild(box);
    function close() {
      document.removeEventListener("keydown", onKey);
      wrap.remove();
      if (prev && prev.focus) prev.focus();
    }
    function onKey(e) { if (e.key === "Escape") close(); }
    x.addEventListener("click", close);
    ok.addEventListener("click", close);
    wrap.addEventListener("click", function (e) { if (e.target === wrap) close(); });
    document.addEventListener("keydown", onKey);
    document.body.appendChild(wrap);
    ok.focus();
  }

  function open(sku, theme, btn, extra) {
    var item = P[sku];
    if (!item || typeof window.Razorpay !== "function") return false;
    var notes = { sku: sku };
    var amount = item[1];
    var desc = item[0];
    if (member.ok && member.code && discountable(sku)) {
      amount = Math.round(item[1] * MEMBER_RATE);
      notes.member_code = member.code;
      desc = item[0] + " (member price, 15% off)";
    }
    if (sku === MEMBER_SKU && extra && extra.card_name) notes.card_name = extra.card_name;
    var email = (extra && extra.email) || "";
    if (email) notes.email = email;
    var opts = {
      key: KEY,
      amount: amount,
      currency: "INR",
      name: STORE_NAME,
      description: desc,
      image: LOGO,
      notes: notes,
      theme: { color: theme || FALLBACK_THEME },
      prefill: email ? { email: email } : {},
      readonly: email ? { email: true } : {},
      handler: function (resp) {
        if (btn) btn.disabled = false;
        var pid = (resp && resp.razorpay_payment_id) || "—";
        if (sku === MEMBER_SKU && resp && resp.razorpay_payment_id && window.crypto && window.crypto.subtle) {
          deriveMemberCode(resp.razorpay_payment_id).then(function (code) {
            showSuccess(item[0], pid, email, code);
          }, function () {
            showSuccess(item[0], pid, email, null);
          });
        } else {
          showSuccess(item[0], pid, email, null);
        }
      },
      config: { display: {
        blocks: { zmsupi: { name: "Pay with UPI (scan QR or open app)", instruments: [{ method: "upi", flows: ["qrcode", "intent"] }] } },
        sequence: ["block.zmsupi"],
        preferences: { show_default_blocks: true }
      } },
      modal: { ondismiss: function () { if (btn) btn.disabled = false; } }
    };
    try {
      var rzp = new window.Razorpay(opts);
      rzp.on("payment.failed", function () { if (btn) btn.disabled = false; });
      if (btn) btn.disabled = true;
      rzp.open();
      return true;
    } catch (e) {
      if (btn) btn.disabled = false;
      return false;
    }
  }

  var EMAIL_KEY = "zmsBuyerEmail";
  function validEmail(v) { return /^[^\s@<>]+@[^\s@<>]+\.[a-z]{2,}$/i.test(v); }
  function askDetails(sku, done) {
    var isCard = sku === MEMBER_SKU;
    var prev = document.activeElement;
    var wrap = el("div", "zms-pm");
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-labelledby", "zms-nm-title");
    var box = el("div", "zms-pm__box");
    var x = el("button", "zms-pm__x", "\u00d7");
    x.type = "button";
    x.setAttribute("aria-label", "Close");
    var h = el("h2", null, "Where should we send it?");
    h.id = "zms-nm-title";
    var p1 = el("p", null, isCard ? "Your Member Card and member code are emailed here, and we print your first name on the card." : "Your files are emailed here right after payment.");
    var form = document.createElement("form");
    var em = el("input", "zms-pm__in");
    em.type = "email"; em.required = true; em.maxLength = 120; em.autocomplete = "email";
    em.placeholder = "Email (required)";
    em.setAttribute("aria-label", "Email for delivery");
    try { em.value = localStorage.getItem(EMAIL_KEY) || ""; } catch (e) {}
    form.appendChild(em);
    var inp = null;
    if (isCard) {
      inp = el("input", "zms-pm__in");
      inp.type = "text"; inp.maxLength = 40; inp.autocomplete = "given-name";
      inp.placeholder = "First name for the card (optional)";
      inp.setAttribute("aria-label", "First name for your card");
      form.appendChild(inp);
    }
    var err = el("p", "zms-pm__small", "");
    err.setAttribute("role", "alert");
    var ok = el("button", "zms-pm__ok", "Continue to payment");
    ok.type = "submit";
    form.appendChild(err); form.appendChild(ok);
    var p2 = el("p", "zms-pm__small", isCard ? "One card per buyer. Double-check your email: it's the only way we deliver." : "Double-check your email: it's the only way we deliver.");
    box.appendChild(x); box.appendChild(h); box.appendChild(p1); box.appendChild(form); box.appendChild(p2);
    wrap.appendChild(box);
    function close() {
      document.removeEventListener("keydown", onKey);
      wrap.remove();
      if (prev && prev.focus) prev.focus();
    }
    function onKey(e) { if (e.key === "Escape") close(); }
    x.addEventListener("click", close);
    wrap.addEventListener("click", function (e) { if (e.target === wrap) close(); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var mail = String(em.value || "").trim().toLowerCase();
      if (!validEmail(mail)) { err.textContent = "Please enter a valid email so we can deliver your files."; em.focus(); return; }
      try { localStorage.setItem(EMAIL_KEY, mail); } catch (e2) {}
      var name = inp ? String(inp.value || "").replace(/[<>{}\\]/g, "").trim().slice(0, 40) : "";
      close();
      done({ email: mail, card_name: name });
    });
    document.addEventListener("keydown", onKey);
    document.body.appendChild(wrap);
    (em.value ? (inp || ok) : em).focus();
  }

  function startCheckout(sku, theme, btn) {
    if (typeof window.Razorpay !== "function" || !P[sku]) return false;
    askDetails(sku, function (d) { open(sku, theme, btn, d); });
    return true;
  }

  function paintMemberPrices() {
    Array.prototype.forEach.call(document.querySelectorAll(".zms-mprice"), function (n) { n.remove(); });
    if (!member.ok) return;
    Array.prototype.forEach.call(document.querySelectorAll("[data-sku]"), function (host) {
      var sku = host.getAttribute("data-sku");
      if (!discountable(sku)) return;
      var pr = host.querySelector(".x-price");
      if (!pr) return;
      var m = el("span", "zms-mprice", "Member " + rupees(Math.round(P[sku][1] * MEMBER_RATE)));
      pr.appendChild(m);
    });
  }

  function setMember(code, ok) {
    member.code = ok ? code : null;
    member.ok = !!ok;
    try {
      if (ok) localStorage.setItem(MEM_KEY, code); else localStorage.removeItem(MEM_KEY);
    } catch (e) { /* storage blocked: code works for this visit */ }
    paintMemberPrices();
  }

  function memberBar() {
    var slot = document.getElementById("zms-member");
    if (!slot || slot.getAttribute("data-ready") === "1") return null;
    slot.setAttribute("data-ready", "1");
    var bar = el("form", "zms-mem");
    bar.setAttribute("aria-label", "Member code");
    var lbl = el("label", "zms-mem__lbl", "Member code");
    lbl.setAttribute("for", "zms-mem-in");
    var inp = el("input", "zms-mem__in");
    inp.id = "zms-mem-in"; inp.type = "text"; inp.maxLength = 14;
    inp.placeholder = "IG-XXXX-XXXX"; inp.autocomplete = "off"; inp.spellcheck = false;
    inp.setAttribute("autocapitalize", "characters");
    var btn = el("button", "zms-mem__btn", "Apply");
    btn.type = "submit";
    var msg = el("span", "zms-mem__msg", "Members get 15% off for 30 days with Pay by card / UPI.");
    msg.setAttribute("aria-live", "polite");
    var rm = el("button", "zms-mem__x", "Remove");
    rm.type = "button"; rm.hidden = true;
    bar.appendChild(lbl); bar.appendChild(inp); bar.appendChild(btn); bar.appendChild(msg); bar.appendChild(rm);
    slot.appendChild(bar);
    function show(state, text) {
      msg.className = "zms-mem__msg" + (state ? " is-" + state : "");
      msg.textContent = text;
      rm.hidden = state !== "ok";
    }
    bar.addEventListener("submit", function (e) {
      e.preventDefault();
      var code = normCode(inp.value);
      if (!code) { setMember(null, false); show("", "Members get 15% off for 30 days with Pay by card / UPI."); return; }
      btn.disabled = true;
      show("", "Checking\u2026");
      verifyCode(code).then(function (ok) {
        btn.disabled = false;
        setMember(code, ok);
        if (ok) { inp.value = code; show("ok", "\u2713 Member code applied: 15% off at checkout"); }
        else show("bad", "Code not recognised or expired (codes last 30 days)");
      });
    });
    rm.addEventListener("click", function () {
      setMember(null, false);
      inp.value = "";
      show("", "Members get 15% off for 30 days with Pay by card / UPI.");
    });
    return { inp: inp, show: show };
  }

  function restoreMember(ui) {
    var saved = null;
    try { saved = localStorage.getItem(MEM_KEY); } catch (e) { saved = null; }
    if (!saved) return;
    verifyCode(saved).then(function (ok) {
      setMember(saved, ok);
      if (ui && ok) { ui.inp.value = normCode(saved); ui.show("ok", "\u2713 Member code applied: 15% off at checkout"); }
      else if (ui && (Date.now() - (+(localStorage.getItem(MEM_KEY + "T") || 0))) < 3600000) { ui.inp.value = normCode(saved); ui.show("", "Code saved. New codes switch on within about 30 minutes: tap Apply again then."); }
    });
  }

  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>';

  function addButtons() {
    css();
    restoreMember(memberBar());
    var nodes = document.querySelectorAll("[data-sku]");
    Array.prototype.forEach.call(nodes, function (host) {
      var sku = host.getAttribute("data-sku");
      if (!P[sku] || host.getAttribute("data-zms-pay") === "1") return;
      host.setAttribute("data-zms-pay", "1");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "zms-pay";
      btn.setAttribute("data-zms-pay-sku", sku);
      btn.setAttribute("aria-label", "Pay by card or UPI for " + P[sku][0]);
      btn.innerHTML = ICON + "<span>Pay by card / UPI</span>";
      var isCard = host.classList.contains("x-card");
      if (host.getAttribute("data-direct") === "1") {
        var dTheme = themeFor(host);
        host.addEventListener("click", function (e) {
          if (startCheckout(sku, dTheme, null)) e.preventDefault();
        });
        return;
      }
      var theme = themeFor(host);
      if (!isCard) btn.style.setProperty("--zp-c", theme);
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (!startCheckout(sku, theme, btn)) window.open(host.href, "_blank", "noopener");
      });
      if (isCard) {
        var body = host.querySelector(".x-card__body") || host;
        var buy = body.querySelector(".x-buy");
        if (buy && buy.parentNode) buy.parentNode.insertBefore(btn, buy.nextSibling);
        else body.appendChild(btn);
      } else if (host.parentNode) {
        host.parentNode.insertBefore(btn, host.nextSibling);
      }
    });
  }

  function load() {
    if (typeof window.Razorpay === "function") return addButtons();
    var s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.async = true;
    s.onload = function () { if (typeof window.Razorpay === "function") addButtons(); };
    s.onerror = function () { /* keep original SuperProfile links only */ };
    document.head.appendChild(s);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", load);
  else load();
})();
