/* Colaeb investor pages: turn people who like the free tool into plan members.
   The investor tools stay free. This adds three plan prompts built from what each plan includes:
   1. "plan-ladder": a section after Investor Match comparing Connect, Growth and Launch (replaces the generic "Just raised?" banner).
      On /investors, also a "Find expert advice on Colaeb" button at the top linking to colaeb.com/#plans.
   2. "after-match": a next-step card inside the Investor Match result.
   3. "nudge": a small card shown once a week after a visitor has used the tool a few times
      (investor website clicks, list downloads, shares, 90 seconds on the page).
   GA4: plan_convert_view and plan_convert_click with placement and plan. No personal data is sent. */
(function () {
  "use strict";
  if (window.__colaebConvert) return;
  window.__colaebConvert = 1;
  var root = document.querySelector('[data-cn-root="investors"], [data-cn-root="investor-list"], [data-cn-root]');
  if (!root && !/investor/.test(location.pathname)) return;
  window.__colaebPlanCta = 1; // stop the generic banner on these pages; the ladder below replaces it

  var PLANS = [
    { id: "connect", name: "Connect", price: "$35/mo", href: "/connect", tag: "Get seen",
      line: "We promote your business across the Colaeb network and send you leads.",
      pts: ["Network promotion", "Lead generation", "Search engine optimization"] },
    { id: "growth", name: "Growth", price: "$95/mo", href: "/growth", tag: "Expert help on demand", rec: 1,
      line: "Curated leads, a custom landing page and on-demand support from our team.",
      pts: ["On-demand support", "Curated leads", "Priority for introductions"] },
    { id: "launch", name: "Launch", price: "$300/mo", href: "/launch", tag: "Done for you",
      line: "We build your growth roadmap and run your outreach campaigns.",
      pts: ["Custom growth roadmap", "Done-for-you outreach", "First in line for introductions"] }
  ];

  function esc(t) { return String(t || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function ga(name, p) { try { if (window.gtag) window.gtag("event", name, p); } catch (e) {} }
  var seen = {};
  function view(place) { if (seen[place]) return; seen[place] = 1; ga("plan_convert_view", { placement: place }); }
  function wire(box, place) {
    [].forEach.call(box.querySelectorAll("a[data-plan]"), function (a) {
      a.addEventListener("click", function () { ga("plan_convert_click", { placement: place, plan: a.getAttribute("data-plan") }); });
    });
  }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  var css = document.createElement("style");
  css.textContent =
    ".cvl{max-width:1240px;margin:40px auto;padding:0 24px;box-sizing:border-box;font-family:Sora,'Source Sans 3',Arial,sans-serif}" +
    ".cvl-in{position:relative;overflow:hidden;border-radius:22px;padding:36px 32px;background:#0B1220;color:#fff}" +
    ".cvl-in:before{content:'';position:absolute;right:-120px;top:-140px;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,rgba(46,204,113,.28),transparent 68%);pointer-events:none}" +
    ".cvl-k{display:inline-block;margin:0 0 10px;padding:5px 11px;border-radius:999px;background:rgba(46,204,113,.14);color:#7BE3A6;font:600 12px/1.2 Sora,sans-serif;letter-spacing:.08em;text-transform:uppercase}" +
    ".cvl-t{margin:0;font:700 clamp(26px,3.2vw,36px)/1.12 Sora,sans-serif;letter-spacing:-.02em;color:#fff}" +
    ".cvl-b{margin:12px 0 0;max-width:720px;font-size:16px;line-height:1.55;color:#C9D3E0}" +
    ".cvl-g{position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:26px}" +
    ".cvp{position:relative;display:flex;flex-direction:column;border-radius:16px;padding:22px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12)}" +
    ".cvp.rec{background:linear-gradient(160deg,rgba(46,204,113,.18),rgba(255,255,255,.04));border-color:#2ECC71}" +
    ".cvp-r{position:absolute;top:-11px;left:20px;padding:4px 10px;border-radius:999px;background:#2ECC71;color:#0B1220;font:700 11px/1 Sora,sans-serif;letter-spacing:.06em;text-transform:uppercase}" +
    ".cvp-tag{font:600 12px/1.2 Sora,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#7BE3A6}" +
    ".cvp-n{margin:8px 0 0;font:700 22px/1.2 Sora,sans-serif;color:#fff}.cvp-n span{font-weight:500;font-size:15px;color:#9FB0C4;margin-left:6px}" +
    ".cvp-l{margin:8px 0 0;font-size:15px;line-height:1.5;color:#C9D3E0}" +
    ".cvp ul{margin:14px 0 18px;padding:0;list-style:none;font-size:14px;line-height:1.4;color:#E6ECF3}.cvp li{position:relative;padding-left:22px;margin:7px 0}" +
    ".cvp li:before{content:'';position:absolute;left:2px;top:5px;width:9px;height:9px;border-radius:50%;background:#2ECC71}" +
    ".cvp a,.cvn a,.cvm a{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:0 18px;border-radius:999px;font:600 15px/1 Sora,sans-serif;text-decoration:none;transition:transform .15s,background .15s}" +
    ".cvp a{margin-top:auto;background:rgba(255,255,255,.1);color:#fff}.cvp.rec a{background:#2ECC71;color:#0B1220}.cvp a:hover,.cvn a:hover,.cvm a:hover{transform:translateY(-1px)}" +
    ".cvl-f{position:relative;margin:20px 0 0;font-size:14px;color:#9FB0C4}.cvl-f a{color:#7BE3A6}" +
    ".cvm{margin-top:16px;padding:18px;border-radius:14px;background:#F0FBF4;border:1px solid #BDEBD0;font-family:Sora,sans-serif;color:#0B1220}" +
    ".cvm-t{margin:0;font-weight:700;font-size:17px}.cvm-b{margin:6px 0 12px;font-size:14px;line-height:1.5;color:#33425A}" +
    ".cvm-a{display:flex;flex-wrap:wrap;gap:8px}.cvm a{background:#0B1220;color:#fff}.cvm a.s{background:transparent;color:#1B6E3F;border:1px solid #1B6E3F}" +
    ".cvn{position:fixed;left:20px;bottom:20px;z-index:9999;width:340px;max-width:calc(100vw - 32px);box-sizing:border-box;padding:20px;border-radius:18px;background:#0B1220;color:#fff;font-family:Sora,sans-serif;box-shadow:0 18px 50px rgba(11,18,32,.35);transform:translateY(130%);transition:transform .35s ease}" +
    ".cvn.on{transform:none}.cvn-x{position:absolute;top:8px;right:8px;width:36px;height:36px;border:0;background:transparent;color:#9FB0C4;font-size:22px;cursor:pointer}" +
    ".cvn-k{font:600 11px/1.2 Sora,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#7BE3A6}.cvn-t{margin:6px 0 0;font-weight:700;font-size:18px;line-height:1.25;padding-right:20px}" +
    ".cvn-b{margin:8px 0 14px;font-size:14px;line-height:1.5;color:#C9D3E0}.cvn-a{display:flex;gap:8px;flex-wrap:wrap}.cvn a{background:#2ECC71;color:#0B1220}.cvn a.s{background:rgba(255,255,255,.1);color:#fff}" +
    ".cn-hero-cta-row{display:flex;flex-wrap:wrap;gap:12px;align-items:center}body:has([data-cn-root]) .cn-hero-cta-row .cn-hero-cta.cvh{background:#fff!important;color:#1B6E3F!important;border:2px solid #2ECC71!important;box-shadow:none!important}body:has([data-cn-root]) .cn-hero-cta-row .cn-hero-cta.cvh:hover{background:#2ECC71!important;color:#0B1220!important}" +
    "@media (max-width:860px){.cvl-g{grid-template-columns:1fr}.cvl{padding:0 16px}.cvl-in{padding:26px 20px}}" +
    "@media (max-width:520px){.cvn{right:16px;left:16px;bottom:16px;width:auto}}" +
    "@media (prefers-reduced-motion:reduce){.cvn{transition:none}}";
  document.head.appendChild(css);

  // 1. Plan ladder after Investor Match.
  function ladder() {
    if (document.querySelector(".cvl")) return;
    var box = document.createElement("section");
    box.className = "cvl"; box.setAttribute("aria-label", "Colaeb plans");
    box.innerHTML = '<div class="cvl-in"><span class="cvl-k">The investor list is free. It stays free.</span>' +
      '<h2 class="cvl-t">Want introductions and expert advice too?</h2>' +
      '<p class="cvl-b">Investors back companies with customers. Colaeb members get promoted to a network of 30,000+ professionals and nearly 1,000 businesses, plus leads, introductions and hands-on help from our team.</p>' +
      '<div class="cvl-g">' + PLANS.map(function (p) {
        return '<div class="cvp' + (p.rec ? ' rec' : '') + '">' + (p.rec ? '<span class="cvp-r">Recommended</span>' : '') +
          '<span class="cvp-tag">' + esc(p.tag) + '</span><p class="cvp-n">' + esc(p.name) + '<span>' + esc(p.price) + '</span></p>' +
          '<p class="cvp-l">' + esc(p.line) + '</p><ul>' + p.pts.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>' +
          '<a href="' + p.href + '" data-plan="' + p.id + '">See ' + esc(p.name) + ' \u2192</a></div>';
      }).join("") + '</div>' +
      '<p class="cvl-f">One flat monthly price. Cancel anytime. Just starting out? <a href="/starter" data-plan="starter">Starter is $4.95/mo</a> \u00b7 <a href="/#plans" data-plan="compare">Compare all plans</a></p></div>';
    var m = document.querySelector("#match");
    if (m && m.parentNode) m.parentNode.insertBefore(box, m.nextSibling);
    else (document.querySelector("main") || document.body).appendChild(box);
    wire(box, "plan-ladder");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { view("plan-ladder"); io.disconnect(); } }); }, { threshold: 0.4 });
      io.observe(box);
    }
  }

  // 2. Next step inside the Investor Match result.
  function afterMatch(res) {
    if (!res || res.querySelector(".cvm")) return;
    var box = document.createElement("div");
    box.className = "cvm";
    box.innerHTML = '<p class="cvm-t">Matches are step one. Traction is what closes.</p>' +
      '<p class="cvm-b">Growth members get on-demand support from our team, curated leads and priority for introductions across the Colaeb network. Your matches stay free either way.</p>' +
      '<div class="cvm-a"><a href="/growth" data-plan="growth">See Growth, $95/mo</a><a class="s" href="/#plans" data-plan="compare">Compare plans</a></div>';
    res.appendChild(box);
    wire(box, "after-match"); view("after-match");
    score += 2;
  }

  // 3. Weekly nudge after real use of the tool.
  var score = 0, nudged = false;
  function nudge() {
    if (nudged || document.querySelector(".cvn")) return;
    var last = +(store("cv_nudge") || 0);
    if (Date.now() - last < 7 * 864e5) { nudged = true; return; }
    nudged = true; store("cv_nudge", String(Date.now()));
    var box = document.createElement("aside");
    box.className = "cvn"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Colaeb plans");
    box.innerHTML = '<button class="cvn-x" type="button" aria-label="Close">\u00d7</button><span class="cvn-k">Finding investors you like?</span>' +
      '<p class="cvn-t">Get introductions and expert advice, too.</p>' +
      '<p class="cvn-b">The investor list stays free. Members also get promoted to 30,000+ professionals, with leads, introductions and support from our team.</p>' +
      '<div class="cvn-a"><a href="/growth" data-plan="growth">See Growth</a><a class="s" href="/#plans" data-plan="compare">All plans</a></div>';
    document.body.appendChild(box);
    wire(box, "nudge"); view("nudge");
    requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add("on"); }); });
    box.querySelector(".cvn-x").addEventListener("click", function () { box.classList.remove("on"); ga("plan_convert_dismiss", { placement: "nudge" }); setTimeout(function () { box.remove(); }, 400); });
  }
  function bump(n) { score += n; if (score >= 3) setTimeout(nudge, 1500); }

  // Signals of real use: investor website/LinkedIn clicks, list downloads and shares.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a, button");
    if (!a || a.closest(".cvl, .cvm, .cvn")) return;
    var h = a.getAttribute("href") || "";
    if (a.tagName === "A" && /^https?:/.test(h) && h.indexOf(location.host) < 0) bump(1);
    else if (/download|csv|share/i.test(a.textContent || "")) bump(1);
  }, true);

  // /investors also gets a button at the top next to "Find my investors".
  var MAIN = /^\/investors\/?$/.test(location.pathname);
  function heroBtn() {
    if (document.querySelector(".cvh")) return true;
    var row = document.querySelector(".cn-hero-cta-row");
    if (!row) return false;
    var a = document.createElement("a");
    a.className = "cn-hero-cta cvh"; a.href = "https://colaeb.com/#plans"; a.setAttribute("data-plan", "plans");
    a.textContent = "Find expert advice on Colaeb \u2192";
    row.appendChild(a); wire(row, "hero-button"); view("hero-button");
    return true;
  }
  function start() {
    if (MAIN && !heroBtn()) { var n = 0, t = setInterval(function () { if (heroBtn() || ++n > 60) clearInterval(t); }, 250); }
    ladder();
    var queued = false;
    var mo = new MutationObserver(function () {
      if (queued) return; queued = true;
      setTimeout(function () {
        queued = false;
        var r = document.querySelector(".cnm-result");
        if (r && !r.querySelector(".cvm") && !/No strong matches/.test(r.textContent)) afterMatch(r);
      }, 300);
    });
    var mf = document.querySelector("form[data-cn-match]");
    var host = (mf && (mf.closest("section") || mf.parentNode && mf.parentNode.parentNode)) || document.body;
    mo.observe(host, { childList: true, subtree: true });
    setTimeout(function () { bump(1); }, 90000); // a visitor still here after 90 seconds counts as real use
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
