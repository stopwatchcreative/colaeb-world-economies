/* Colaeb homepage pricing: GA4 events + ROI calculator. No personal data is sent.
   plan_cta_click {tier, cta_type: stripe|stripe_annual|calendly} · calendly_booking_click {tier, page} · roi_calculator_used {spend_band, plan} */
(function () {
  "use strict";
  var box = document.getElementById("cxp");
  if (!box || box.__cxp) return; box.__cxp = 1;
  function ga(n, p) { try { if (window.gtag) window.gtag("event", n, p); } catch (e) {} }

  box.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-cta]"); if (!a) return;
    var card = a.closest("[data-tier]"), tier = a.getAttribute("data-tier") || (card && card.getAttribute("data-tier")) || "unknown";
    var t = a.getAttribute("data-cta"), type = t === "calendly" ? "calendly" : (t === "stripe-annual" ? "stripe_annual" : "stripe");
    if (a.id === "cxp-go") tier = a.getAttribute("data-plan") || tier;
    ga("plan_cta_click", { tier: tier, cta_type: type });
    if (type === "calendly") ga("calendly_booking_click", { tier: tier, page: location.pathname });
  });

  /* Plans the calculator can point to: price, monthly checkout link and what the plan includes (from the cards). */
  var P = [
    { t: "connect", n: "Connect", p: 35, u: "https://buy.stripe.com/bIY6ou6Xb9pyaFWdRm", g: ["Network promotion (Member Spotlight)", "Lead generation and SEO", "1 expert review a year"] },
    { t: "growth", n: "Growth", p: 95, u: "https://buy.stripe.com/9AQ6ou6XbbxGg0gfZv", g: ["Curated leads and a custom landing page", "Priority introductions to buyers and partners", "On-demand support, 2 expert reviews a year"] },
    { t: "launch", n: "Launch", p: 300, u: "https://buy.stripe.com/dR6cMSbdratCbK09B1", g: ["Done-for-you outreach and a growth roadmap", "Premium lead matching", "Spotlight across email, web, social and YourInfoDaily"] },
    { t: "bridge", n: "Bridge", p: 750, u: "https://buy.stripe.com/fZu5kCcsD6qfeL9fDS1kA0O", g: ["Campaign review and enhanced matchmaking", "Boosted network promotion", "Priority ad placement (Sponsored)"] },
    { t: "catalyst", n: "Catalyst", p: 1000, u: "https://buy.stripe.com/cNicN4fEPdSHfPdajy1kA0M", g: ["Dedicated success manager", "Advanced SEO/GEO", "Expanded partner-channel reach"] },
    { t: "scale", n: "Scale", p: 2500, u: "https://buy.stripe.com/7sY6oGcsD8yngThcrG1kA0N", g: ["Co-branded campaigns", "Multi-brand account management", "Dedicated promotion and landing pages"] }
  ];
  var $ = function (id) { return document.getElementById(id); };
  var spend = $("cxp-spend"), cpc = $("cxp-cpc"); if (!spend || !cpc) return;
  var used = false, timer = 0;
  function money(n) { return "$" + n.toLocaleString("en-US"); }
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }
  function band(s) { return s < 100 ? "<100" : s < 500 ? "100-499" : s < 1000 ? "500-999" : s < 3000 ? "1000-2999" : "3000+"; }
  function run(user) {
    var s = Math.max(0, parseFloat(spend.value) || 0), c = Math.max(0.1, parseFloat(cpc.value) || 0.1);
    var clicks = Math.round(s / c);
    $("cxp-clicks").textContent = clicks.toLocaleString("en-US") + " clicks a month";
    var plan = P[0]; P.forEach(function (x) { if (x.p <= s) plan = x; });
    $("cxp-plan").textContent = plan.n + ", " + money(plan.p) + "/mo";
    $("cxp-day").textContent = "About $" + (plan.p / 30.4).toFixed(plan.p < 100 ? 2 : 0) + " a day" + (s > plan.p ? ", " + money(Math.round(s - plan.p)) + " less than your ads" : "");
    $("cxp-gets").innerHTML = plan.g.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
    var go = $("cxp-go"); go.href = plan.u; go.textContent = "Choose " + plan.n; go.setAttribute("data-plan", plan.t);
    if (user && !used) { clearTimeout(timer); timer = setTimeout(function () { used = true; ga("roi_calculator_used", { spend_band: band(s), plan: plan.t }); }, 1200); }
  }
  spend.addEventListener("input", function () { run(true); });
  cpc.addEventListener("input", function () { run(true); });
  run(false);
})();
