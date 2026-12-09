/* Colaeb plan call-to-action: one banner that points visitors with a budget at the Colaeb plans.
   Used on the investor pages (/investors, investor list pages, investor profiles), the Network
   (/network and member profiles) and the World Ranking of Economies country pages (/economies/<slug>).
   The page decides the copy from its path; override with window.COLAEB_CTA = { kicker, title, body }.
   Clicks are sent to GA4 as plan_cta_click with the placement and the button. */
(function () {
  "use strict";
  if (window.__colaebPlanCta) return;
  window.__colaebPlanCta = 1;

  var PLANS = "/#plans";
  var ADVERTISE = "/advertise";
  var NETWORK = "30,000+ professionals and businesses";

  function esc(t) { return String(t || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function track(p, b) { try { if (window.gtag) window.gtag("event", "plan_cta_click", { placement: p, button: b }); } catch (e) {} }

  function copy(path) {
    if (/^\/economies\/[^/]+/.test(path)) {
      var h = document.querySelector("main h1, h1");
      var country = h ? h.textContent.replace(/\s+/g, " ").trim() : "";
      if (!country || country.length > 40) return null;
      return {
        place: "economies",
        kicker: "Expanding into " + country + "?",
        title: "Reach businesses there.",
        body: "Colaeb puts your company in front of customers and partners in new markets, with warm introductions and promotion to " + NETWORK + " worldwide."
      };
    }
    if (/^\/network(\/|$)/.test(path)) {
      return {
        place: path === "/network" || path === "/network/" ? "network" : "network-profile",
        kicker: "Want customers like these?",
        title: "Reach the Colaeb Network.",
        body: "Members get promoted to " + NETWORK + ", warm introductions to buyers and partners, and a spot on this map."
      };
    }
    return {
      place: /^\/investors\/[^/]+/.test(path) ? "investor-profile" : (path === "/investors" || path === "/investors/" ? "investors" : "investor-list"),
      kicker: "Just raised?",
      title: "Now reach customers.",
      body: "Founders who just closed a round use Colaeb to turn capital into revenue: promotion to " + NETWORK + ", warm introductions to buyers and partners, and advertising across a 50K+ social audience."
    };
  }

  function css() {
    var s = document.createElement("style");
    s.textContent =
      ".cpc{max-width:1240px;margin:36px auto;padding:0 24px;box-sizing:border-box}" +
      ".cpc-in{position:relative;overflow:hidden;display:grid;grid-template-columns:1fr auto;align-items:center;gap:18px 32px;padding:28px 32px;border-radius:18px;background:#0B1220;color:#fff;font-family:\"Source Sans 3\",Arial,Helvetica,sans-serif}" +
      ".cpc-in:before{content:\"\";position:absolute;right:-80px;top:-80px;width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,rgba(243,122,35,.35),transparent 70%);pointer-events:none}" +
      ".cpc-k{display:block;margin:0 0 8px;font:600 12px/1.2 \"JetBrains Mono\",ui-monospace,Menlo,monospace;letter-spacing:.12em;text-transform:uppercase;color:#F7A86B}" +
      ".cpc-t{margin:0;font:600 clamp(24px,3vw,32px)/1.15 Newsreader,Georgia,serif;color:#fff;letter-spacing:-.01em}" +
      ".cpc-b{margin:10px 0 0;max-width:640px;font-size:16px;line-height:1.5;color:#C9D3E0}" +
      ".cpc-a{position:relative;display:flex;flex-wrap:wrap;gap:10px}" +
      ".cpc-a a{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 20px;border-radius:10px;font:700 15px/1 \"Source Sans 3\",Arial,sans-serif;text-decoration:none;white-space:nowrap;transition:transform .15s,background .15s}" +
      ".cpc-a a:hover{transform:translateY(-1px)}" +
      ".cpc-p{background:#F37A23;color:#0B1220}.cpc-p:hover{background:#FF8A3D}" +
      ".cpc-s{border:1px solid rgba(255,255,255,.28);color:#fff}.cpc-s:hover{background:rgba(255,255,255,.08)}" +
      "@media (max-width:767px){.cpc{margin:24px auto;padding:0 16px}.cpc-in{grid-template-columns:1fr;padding:22px}.cpc-a a{flex:1 1 auto}}";
    document.head.appendChild(s);
  }

  function spot(place) {
    var q = function (sel) { return document.querySelector(sel); };
    var main = q("main") || document.body;
    if (place === "investor-profile") { var j = q('[data-cn-root="investor-profile"] .cn-join'); if (j) return { el: j.closest(".cn-wrap") || j, pos: "before" }; }
    if (place === "investors" || place === "investor-list") { var m = q("#match"); if (m) return { el: m, pos: "after" }; }
    return { el: main, pos: "append" };
  }

  function run() {
    var path = location.pathname.replace(/\/+$/, "") || "/";
    var c = copy(path); if (!c) return;
    var o = window.COLAEB_CTA || {};
    ["kicker", "title", "body"].forEach(function (k) { if (o[k]) c[k] = o[k]; });
    css();
    var box = document.createElement("aside");
    box.className = "cpc"; box.setAttribute("aria-label", c.kicker + " " + c.title); box.setAttribute("data-cpc", c.place);
    box.innerHTML = '<div class="cpc-in"><div><span class="cpc-k">' + esc(c.kicker) + '</span><h2 class="cpc-t">' + esc(c.title) + '</h2><p class="cpc-b">' + esc(c.body) + '</p></div>' +
      '<div class="cpc-a"><a class="cpc-p" href="' + PLANS + '" data-b="plans">See plans</a><a class="cpc-s" href="' + ADVERTISE + '" data-b="advertise">Advertise to the network</a></div></div>';
    [].forEach.call(box.querySelectorAll("a"), function (a) { a.addEventListener("click", function () { track(c.place, a.getAttribute("data-b")); }); });
    var s = spot(c.place);
    if (s.pos === "before") s.el.parentNode.insertBefore(box, s.el);
    else if (s.pos === "after") s.el.parentNode.insertBefore(box, s.el.nextSibling);
    else s.el.appendChild(box);
  }

  // The economies pages render their heading after the data loads, so wait for it (up to 15 s).
  function start() {
    if (/^\/economies\//.test(location.pathname)) {
      var n = 0, t = setInterval(function () { var h = document.querySelector("main h1"); if ((h && h.textContent.trim()) || ++n > 60) { clearInterval(t); run(); } }, 250);
    } else run();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
