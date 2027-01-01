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
    "larkspur-case": ["The Larkspur Case", 18700],
    "brain-games": ["Brain Games Puzzle Pack", 7400],
    "wedding-planner": ["Wedding Budget, Guest List & Seating Planner", 18700],
    "debt-payoff": ["Debt Payoff Tracker", 11200],
    "spendwise": ["SpendWise Salary & Expense Tracker", 11200],
    "discipline-30": ["30-Day Discipline Tracker", 14900],
    "freelancer-kit": ["Freelancer Business Kit", 11200],
    "hr-resume-kit": ["HireReady Fresher Resume Kit", 7400],
    "hr-interview-kit": ["HireReady Fresher Interview Answer Kit", 7400],
    "hr-da-pack": ["HireReady Data Analyst Interview Pack", 7400],
    "hr-referral-kit": ["HireReady Referral & Cold Email Kit", 3700],
    "promptpop-insta": ["PromptPop Instagram & Reels", 7400],
    "promptpop-indian": ["PromptPop Indian Aesthetics", 7400],
    "promptpop-logos": ["PromptPop Logos, Thumbnails & Posters", 7400],
    "promptpop-bundle": ["PromptPop All 3 Bundle", 22400],
    "promptpop-product-photo": ["PromptPop Product Photo Prompts", 7400],
    "spendwise-subscription": ["SpendWise Subscription Tracker", 11200],
    "net-worth-tracker": ["SpendWise Net Worth Tracker", 11200],
    "gst-invoice": ["GST Invoice & Quotation Generator", 11200],
    "shop-bookkeeping": ["Small Shop Bookkeeping & Inventory Sheet", 14900],
    "freelancer-tracker": ["Freelancer Client, Project & Invoice Tracker", 11200],
    "job-tracker": ["Job Application Tracker", 7400],
    "study-planner": ["Study & Exam Planner System", 7400],
    "logic-grid-book": ["Logic Grid Puzzle Book", 11200],
    "nonogram-book": ["Nonogram Picture Logic Puzzles", 7400],
    "sudoku-book": ["Sudoku Brain Training Book", 7400],
    "pitch-deck-template": ["Startup Pitch Deck Template", 22400],
    "sales-crm-tracker": ["Sales Pipeline & CRM Tracker", 14900],
    "project-gantt-planner": ["Project Planner & Gantt Chart", 14900],
    "brand-guidelines-template": ["Brand Guidelines Template", 22400],
    "budget-tracker": ["Budget vs Actual Tracker", 11200],
    "cashflow-tracker": ["Small Business Cash Flow Tracker", 11200],
    "ar-tracker": ["Invoice & Accounts Receivable Tracker", 11200],
    "content-calendar": ["Social Media Content Calendar", 11200],
    "freelancer-onboarding-kit": ["Freelancer Client Onboarding & Proposal Kit", 11200],
    "okr-tracker": ["OKR & Goal Tracker", 11200],
    "meeting-sop-kit": ["Meeting Notes & SOP Template Kit", 11200],
    "cross-stitch": ["Funny Cross Stitch Patterns", 14900],
    "content-brief-kit": ["Content Brief & Editorial Workflow Kit", 11200],
    "speakeasy-mystery": ["Last Call at The Midnight Canary", 22400],
    "baby-shower-games": ["Baby Shower Games Bundle", 14900],
    "cryptogram-book": ["Cryptogram Puzzle Book", 7400],
    "cryptogram-book-2": ["Cryptogram Puzzle Book 2", 7400],
    "queens-book": ["Queens Logic Puzzle Book", 7400],
    "sudoku-challenge-book": ["Sudoku Challenge Book", 11200],
    "sudoku-large-print-book": ["Large Print Sudoku Book", 11200],
    "killer-sudoku-book": ["Killer Sudoku Puzzle Book", 11200],
    "calcudoku-book": ["Calcudoku Math Logic Puzzle Book", 7400],
    "client-onboarding-forms-pack": ["Client Onboarding Forms Pack", 11200],
    "creator-rate-card-kit": ["Creator Rate Card Kit", 11200],
    "small-business-inventory-stock-reorder-tracker": ["Small Business Inventory, Stock & Reorder Tracker", 11200],
    "creator-hook-licence-pack": ["Creator Hook Licence Pack", 11200],
    "shop-auto-answer-pack": ["The Shop Auto-Answer Pack", 11200],
    "creator-seller-bundle": ["The Creator Seller Bundle", 22400],
    "shop-search-phrase-bank": ["The Shop Search Phrase Bank", 11200],
    "2027-reset-planner-pack": ["The 2027 Reset Planner Pack", 11200],
    "appointment-booking-tracker": ["Appointment & Booking Tracker", 11200],
    "svc-image-alt-text-standard": ["The ZMS Image Alt-Text Pack", 29900],
    "moody-cinematic-landscapes": ["Moody Cinematic Landscapes Vol. 1", 6000],
    "pop-art-abstract-backgrounds": ["Pop-Art Abstract Backgrounds Vol. 1", 6000],
    "futoshiki-book": ["Futoshiki Inequality Logic Puzzle Book", 11200],
    "recipe-costing-menu-pricer": ["Recipe Costing & Menu Pricer", 11200],
    "tiffin-meal-subscription-tracker": ["Tiffin & Meal Subscription Tracker", 11200],
    "takuzu-book": ["Takuzu Binary Logic Puzzle Book", 11200],
    "quote-estimate-generator": ["Quote & Estimate Generator", 14900],  // New Year 25% off ₹199
    "vehicle-mileage-fuel-tracker": ["Vehicle Mileage & Fuel Expense Tracker", 14900],  // New Year 25% off ₹199
    "recipe-menu-costing": ["Recipe & Menu Costing Calculator", 14900],  // New Year 25% off ₹199
    "rental-property-tracker": ["Rental Property Income & Expense Tracker", 14900],  // New Year 25% off ₹199
    "shift-schedule-planner": ["Employee Shift Schedule & Labor Cost Planner", 14900],  // New Year 25% off ₹199
    "freelancer-income-tax-tracker": ["Freelancer Income & Tax Tracker", 14900],  // New Year 25% off ₹199
    "inventory-reorder-tracker": ["Inventory & Reorder Tracker", 14900],  // New Year 25% off ₹199
    "small-shop-selling-course": ["Small Shop Selling Course", 22400],  // New Year 25% off ₹299
    "invoice-receipt-maker": ["Invoice & Receipt Maker", 11200],  // New Year 25% off ₹149
    "price-tag-shelf-label-maker": ["Price-Tag & Shelf-Label Maker", 11200],  // New Year 25% off ₹149
    "instantgoods-member-card": ["InstantGoods Member Card", 100]
  };

  // ---- InstantGoods Member Card: 15% off store products for 30 days -------------------
  // Only SHA-256 hashes of valid member IDs are public (store/members.json).
  // The member card itself and services are never discounted.
  var MEMBER_SKU = "instantgoods-member-card";
  var MEMBERS_URL = "/zms/store/members.json";
  var MEMBER_RATE = 0.85;
  var NEW_YEAR_SALE = true; // 25% off store products Dec 27 2026-Jan 31 2027; prices in P already discounted, member 15% does not stack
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
    return (!NEW_YEAR_SALE && member.ok && discountable(sku)) ? Math.round(base * MEMBER_RATE) : base;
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
      ".zms-pm__box{position:relative;width:100%;max-width:400px;max-height:100%;overflow:auto;overscroll-behavior:contain;background:#fff;color:#1d1d1f;border-radius:20px;padding:32px 26px 24px;text-align:center;" +
      "box-shadow:0 24px 70px rgba(0,0,0,.28);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;animation:zmsPop .28s cubic-bezier(.2,.9,.3,1.2)}" +
      ".zms-pm__tick{width:64px;height:64px;margin:0 auto 16px;border-radius:50%;background:#1f9d55;color:#fff;display:flex;align-items:center;justify-content:center;font-size:34px;line-height:1}" +
      ".zms-pm h2{margin:0 0 8px;font-size:22px;font-weight:700;letter-spacing:-.01em}" +
      ".zms-pm p{margin:0 0 6px;font-size:15px;line-height:1.5;color:#3a3a3c}" +
      ".zms-pm__prod{font-weight:600;color:#1d1d1f}" +
      ".zms-pm__id{margin:16px 0 20px;padding:10px 12px;border-radius:12px;background:#f2f2f4;font:13px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;color:#1d1d1f;word-break:break-all;user-select:all}" +
      ".zms-pm__small{font-size:13px!important;color:#6e6e73!important}" +
      ".zms-pm__ok{-webkit-appearance:none;appearance:none;cursor:pointer;width:100%;min-height:46px;border:0;border-radius:12px;background:#1d1d1f;color:#fff;font:600 16px/1.2 system-ui}" +
      ".zms-pm__x{position:absolute;top:10px;right:12px;width:34px;height:34px;border:0;border-radius:50%;background:transparent;color:#6e6e73;font-size:22px;cursor:pointer}" +
      ".zms-pm__in{display:block;width:100%;min-height:46px;margin:14px 0 6px;padding:0 14px;border-radius:12px;border:1.5px solid #d2d2d7;font:500 16px/1.2 system-ui;color:#1d1d1f;background:#fff}" +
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
      p2.appendChild(el("p", "zms-pm__small", "Save it now. It switches on within about 30 minutes and gives 15% off regular store prices for 30 days. It does not stack with sale prices. Your card and code are also emailed" + (email ? " to " + email : "") + "."));
    } else {
      p2 = el("p", null, email ? ("Your files will be emailed to " + email + " within the hour.") : "Your files will be emailed to you within the hour.");
    }
    var pid = el("div", "zms-pm__id", "Payment ID: " + paymentId);
    var p3 = el("p", "zms-pm__small", "Keep this ID. No email within an hour? Check spam, then write to instantgoods.delivery@gmail.com with this Payment ID and we'll resend.");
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
    // Keep the existing offer identifier for downstream fulfillment.
    var notes = { sku: sku }; if (NEW_YEAR_SALE && discountable(sku)) notes.offer = "christmas-25";
    var amount = item[1];
    var desc = item[0] + ((NEW_YEAR_SALE && discountable(sku)) ? " (New Year sale, 25% off)" : "");
    if (!NEW_YEAR_SALE && member.ok && member.code && discountable(sku)) {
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
    var total = rupees(priceFor(sku));
    var summary = el("p", "zms-pm__prod", P[sku][0] + " · " + total);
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
    var ok = el("button", "zms-pm__ok", "Continue to payment · " + total);
    ok.type = "submit";
    form.appendChild(err); form.appendChild(ok);
    var p2 = el("p", "zms-pm__small", isCard ? "One card per buyer. Double-check your email: it's the only way we deliver." : "Double-check your email: it's the only way we deliver.");
    if (isCard && NEW_YEAR_SALE) p2.textContent = "One card per buyer. No additional discount during the sale. Your 30 days may end before the sale does.";
    box.appendChild(x); box.appendChild(h); box.appendChild(summary); box.appendChild(p1); box.appendChild(form); box.appendChild(p2);
    wrap.appendChild(box);
    function close() {
      document.removeEventListener("keydown", onKey);
      wrap.remove();
      if (prev && prev.focus) prev.focus();
    }
    function onKey(e) {
      if (e.key === "Escape") close();
      if (e.key !== "Tab") return;
      if (e.shiftKey && document.activeElement === x) { e.preventDefault(); ok.focus(); }
      if (!e.shiftKey && document.activeElement === ok) { e.preventDefault(); x.focus(); }
    }
    x.addEventListener("click", close);
    wrap.addEventListener("click", function (e) { if (e.target === wrap) close(); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var mail = String(em.value || "").trim().toLowerCase();
      if (!validEmail(mail)) { err.textContent = "Please enter a valid email so we can deliver your files."; em.focus(); return; }
      try { localStorage.setItem(EMAIL_KEY, mail); } catch (e2) {}
      var name = inp ? String(inp.value || "").replace(/[<>{}\\]/g, "").trim().slice(0, 40) : "";
      if (done({ email: mail, card_name: name })) {
        close();
      } else {
        err.textContent = "Checkout couldn’t open. Check your connection and try again, or ";
        var support = el("a", null, "email support");
        support.href = "mailto:instantgoods.delivery@gmail.com?subject=" + encodeURIComponent("InstantGoods checkout: " + P[sku][0]);
        support.style.color = "#50219b";
        err.appendChild(support);
        ok.focus();
      }
    });
    document.addEventListener("keydown", onKey);
    document.body.appendChild(wrap);
    (em.value ? (inp || ok) : em).focus();
  }

  function startCheckout(sku, theme, btn) {
    if (typeof window.Razorpay !== "function" || !P[sku]) return false;
    askDetails(sku, function (d) { return open(sku, theme, btn, d); });
    return true;
  }

  function paintMemberPrices() {
    if (NEW_YEAR_SALE) return;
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
    if (!NEW_YEAR_SALE) restoreMember(memberBar());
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
