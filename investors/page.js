/* Colaeb investor pages: small page behaviours shared by /investors and the list pages. */
(function () {
  function go() {
    lists();
    document.querySelectorAll(".cn-stat-label").forEach(function (e) { if (/^verified investors$/i.test(e.textContent.trim())) e.textContent = "Investors"; });
  }

  // Internal links between the investor list pages (colaeb.com/pre-seed-investors, /investors-in-ohio, ...).
  var LISTS = {"Start here":[["investors","All investors: map and Investor Match"],["free-investor-database","Free investor database guide"],["grants","Open grants for startups"]],"By type":[["startup-accelerators","Startup accelerators"]],"By stage":[["pre-seed-investors","Pre-seed investors"],["seed-investors","Seed investors"],["series-a-investors","Series A investors"]],"By sector":[["ai-investors","AI investors"],["fintech-investors","Fintech investors"],["healthcare-investors","Healthcare investors"],["biotech-investors","Biotech investors"],["climate-tech-investors","Climate tech investors"],["deep-tech-investors","Deep tech investors"],["saas-investors","SaaS investors"],["consumer-investors","Consumer investors"],["edtech-investors","Edtech investors"],["cybersecurity-investors","Cybersecurity investors"],["crypto-investors","Crypto and web3 investors"]],"By location":[["investors-in-new-york","Investors in New York"],["investors-in-san-francisco","Investors in San Francisco and the Bay Area"],["investors-in-los-angeles","Investors in Los Angeles"],["investors-in-boston","Investors in Boston"],["investors-in-chicago","Investors in Chicago"],["investors-in-texas","Investors in Texas"],["investors-in-ohio","Investors in Ohio"],["investors-in-london","Investors in London"],["investors-in-the-uk","Investors in the UK"],["investors-in-australia","Investors in Australia"],["investors-in-germany","Investors in Germany"],["investors-in-france","Investors in France"],["investors-in-israel","Investors in Israel"],["investors-in-india","Investors in India"],["investors-in-canada","Investors in Canada"],["investors-in-singapore","Investors in Singapore"],["pre-seed-investors-new-york","Pre-seed investors in New York"],["pre-seed-investors-san-francisco","Pre-seed investors in San Francisco"],["pre-seed-investors-uk","Pre-seed investors in the UK"],["ai-investors-san-francisco","AI investors in San Francisco"]]};
  function lists() {
    if (document.querySelector(".cnx-lists")) return;
    var here = location.pathname.replace(/^\/+|\/+$/g, "");
    var sec = document.createElement("section"); sec.className = "cnx-lists"; sec.setAttribute("aria-label", "Browse investor lists");
    var html = '<div class="cnx-lists-inner"><p class="cnx-lists-kicker">Browse investor lists</p><h2 class="cnx-lists-title">Find investors by type, stage, sector and location</h2>';
    Object.keys(LISTS).forEach(function (g) {
      html += '<div class="cnx-lists-group"><h3>' + g + '</h3><ul>' + LISTS[g].map(function (l) {
        return '<li><a href="/' + l[0] + '"' + (l[0] === here ? ' aria-current="page"' : "") + ">" + l[1] + "</a></li>";
      }).join("") + "</ul></div>";
    });
    if (here !== "investors") html += '<p class="cnx-lists-all"><a href="/investors">See the full Colaeb Investor List \u2192</a></p>';
    sec.innerHTML = html + "</div>";
    var anchor = document.querySelector(".cnc") || document.querySelector("footer");
    if (anchor) anchor.parentNode.insertBefore(sec, anchor); else document.body.appendChild(sec);
  }
  var st = document.createElement("style");
  st.textContent = ".cnx-lists{padding:88px 0 72px !important}#investor-faq.cnf{background:#F7F8FA;box-shadow:0 0 0 100vmax #F7F8FA;clip-path:inset(0 -100vmax);padding:88px 0 96px !important;margin-top:72px}#investor-faq .cnf-list{display:flex;flex-direction:column;gap:10px;border:0}#investor-faq .cnf-item{background:#fff;border:1px solid #EAECF0 !important;border-radius:14px;padding:0;transition:border-color .15s,box-shadow .15s}#investor-faq .cnf-item:hover{border-color:#F9C99B !important}#investor-faq .cnf-item[open]{box-shadow:0 8px 24px rgba(16,24,40,.06);border-color:#F9C99B !important}#investor-faq .cnf-q{list-style:none;cursor:pointer;padding:20px 56px 20px 24px;position:relative;font-size:17px;line-height:1.4}#investor-faq .cnf-q::-webkit-details-marker{display:none}#investor-faq .cnf-q::after{content:\"+\";position:absolute;right:22px;top:50%;transform:translateY(-50%);width:26px;height:26px;border-radius:50%;background:#FFF4EA;color:#B4520C;font:600 18px/26px 'Source Sans 3',system-ui,sans-serif;text-align:center;transition:transform .2s}#investor-faq .cnf-item[open] .cnf-q::after{content:\"\\2013\"}#investor-faq .cnf-a{padding:0 24px 22px;margin:0 !important;font-size:16.5px;line-height:1.6;color:#475467}#investor-faq .cnf-guide{margin:36px 0 0 !important;padding:24px 28px 24px 84px;position:relative;background:#101828;border-radius:16px;color:#D0D5DD;font-size:18px;line-height:1.55}#investor-faq .cnf-guide::before{content:\"GUIDE\";position:absolute;left:24px;top:26px;font:600 10px/1 'JetBrains Mono',ui-monospace,Menlo,monospace;letter-spacing:.14em;color:#101828;background:#F79A54;border-radius:999px;padding:6px 8px}#investor-faq .cnf-guide-link{display:block;margin-top:6px;color:#fff !important;font-family:'Newsreader',Georgia,serif;font-weight:600;font-size:22px;line-height:1.3;text-decoration:none}#investor-faq .cnf-guide-link::after{content:\" \\2192\";color:#F79A54}#investor-faq .cnf-guide-link:hover{color:#F79A54 !important}#list-your-firm.cnm{background:#0B1220;box-shadow:0 0 0 100vmax #0B1220;clip-path:inset(0 -100vmax);padding:96px 0 !important;margin:0}#list-your-firm .cnm-kicker{color:#F79A54 !important}#list-your-firm .cnm-title{color:#fff !important}#list-your-firm .cnm-text{color:#C9D1DC !important}#list-your-firm .cnm-note{color:#98A2B3 !important}#list-your-firm .cnm-text a,#list-your-firm .cnm-note a{color:#F79A54 !important}#list-your-firm .cnm-form-wrap{background:#fff;border:0 !important;border-radius:20px;padding:36px !important;box-shadow:0 30px 70px rgba(0,0,0,.4);border-top:5px solid #F37A23 !important}#list-your-firm .cnm-label{text-transform:none !important;font-size:14px;font-weight:600;color:#344054;letter-spacing:0}#list-your-firm .cnm-input{border:1.5px solid #D0D5DD !important;border-radius:10px !important;min-height:46px;font-size:16px;background:#fff;transition:border-color .15s,box-shadow .15s}#list-your-firm .cnm-input:focus{border-color:#F37A23 !important;box-shadow:0 0 0 4px rgba(243,122,35,.15);outline:0}#list-your-firm .cnm-submit{width:100%;background:#F37A23 !important;color:#fff !important;border:0 !important;border-radius:12px !important;padding:16px 20px !important;font-size:17px !important;font-weight:700 !important;margin-top:8px;cursor:pointer;transition:background .15s,transform .1s}#list-your-firm .cnm-submit:hover{background:#D9620F !important}#list-your-firm .cnm-submit:active{transform:translateY(1px)}#list-your-firm .cnm-submit:disabled{background:#F9C99B !important;cursor:default}#list-your-firm .w-form-done{background:#ECFDF3;border:1px solid #ABEFC6;border-radius:14px;color:#067647;padding:20px;text-align:left}#list-your-firm .w-form-fail{background:#FEF3F2;border:1px solid #FECDCA;border-radius:12px;color:#B42318;padding:14px 16px}@media (max-width:767px){#investor-faq.cnf{padding:56px 0 64px !important;margin-top:48px}#investor-faq .cnf-guide{padding:58px 20px 20px}#investor-faq .cnf-guide::before{left:20px;top:20px}#list-your-firm.cnm{padding:64px 0 !important}#list-your-firm .cnm-form-wrap{padding:22px !important}}" + ".cnx-lists{padding:56px 0 8px}.cnx-lists-inner{max-width:1240px;margin:0 auto;padding:0 24px}" +
    ".cnx-lists-kicker{font:600 12px/1 'JetBrains Mono',ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;color:#B4520C;margin:0 0 14px}" +
    ".cnx-lists-title{font-family:'Newsreader',Georgia,serif;font-weight:600;font-size:clamp(26px,3vw,36px);line-height:1.1;color:#101828;margin:0 0 22px}" +
    ".cnx-lists-group{margin:0 0 18px}.cnx-lists-group h3{font-size:14px;font-weight:700;color:#475467;margin:0 0 10px;text-transform:uppercase;letter-spacing:.06em}" +
    ".cnx-lists-group ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px}" +
    ".cnx-lists-group a{display:inline-block;padding:8px 12px;border-radius:999px;border:1px solid #D0D5DD;color:#101828;font-size:14px;text-decoration:none;background:#fff}" +
    ".cnx-lists-group a:hover{border-color:#F37A23;color:#B4520C}.cnx-lists-group a[aria-current]{background:#101828;color:#fff;border-color:#101828}" +
    ".cnx-lists-all{margin:8px 0 0}.cnx-lists-all a{color:#B4520C;font-weight:600}";
  document.head.appendChild(st);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
  // The guide callout puts the link on its own line, so drop the stray trailing period.
  (function tidyGuide() {
    var g = document.querySelector(".cnf-guide"); if (!g) return;
    var n = g.lastChild; if (n && n.nodeType === 3 && /^\s*\.\s*$/.test(n.textContent)) g.removeChild(n);
  })();

  // Structured data for search engines on list pages (/pre-seed-investors, /investors-in-ohio, ...):
  // a CollectionPage with an ItemList of the first 20 investors, built from the live list so it never goes stale.
  function schema() {
    var slug = location.pathname.replace(/^\/+|\/+$/g, "");
    if (!slug || slug === "investors" || slug.indexOf("/") > -1 || document.getElementById("cnx-ld")) return;
    var items = (window.CN && window.CN.items && window.CN.items()) || []; if (!items.length) return;
    var url = "https://colaeb.com/" + slug, h1 = document.querySelector("h1"), name = h1 ? h1.textContent.trim() : document.title;
    var md = document.querySelector('meta[name="description"]');
    var list = items.slice(0, 20).map(function (r, i) {
      var org = { "@type": "Organization", name: r.name };
      if (r.website) org[/linkedin\.com/i.test(r.website) ? "sameAs" : "url"] = r.website;
      if (r.city || r.country) org.address = { "@type": "PostalAddress", addressLocality: r.city || undefined, addressCountry: r.country || undefined };
      var li = { "@type": "ListItem", position: i + 1, item: org };
      if (r.profile) li.url = "https://colaeb.com" + r.profile;
      return li;
    });
    var data = { "@context": "https://schema.org", "@graph": [
      { "@type": "CollectionPage", "@id": url + "#page", url: url, name: name, description: md ? md.content : "", isAccessibleForFree: true,
        isPartOf: { "@type": "WebSite", name: "Colaeb", url: "https://colaeb.com" }, publisher: { "@type": "Organization", name: "Colaeb", url: "https://colaeb.com" },
        mainEntity: { "@id": url + "#list" }, breadcrumb: { "@id": url + "#crumbs" } },
      { "@type": "ItemList", "@id": url + "#list", name: name, numberOfItems: items.length, itemListElement: list },
      { "@type": "BreadcrumbList", "@id": url + "#crumbs", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Colaeb", item: "https://colaeb.com" },
        { "@type": "ListItem", position: 2, name: "Investor List", item: "https://colaeb.com/investors" },
        { "@type": "ListItem", position: 3, name: name, item: url }] }] };
    var sc = document.createElement("script"); sc.type = "application/ld+json"; sc.id = "cnx-ld"; sc.textContent = JSON.stringify(data);
    document.head.appendChild(sc);
  }
  // Wait for extras.js to attach profile links and order active investors first.
  document.addEventListener("cn:deals", function () { setTimeout(schema, 0); });
  setTimeout(schema, 8000);
  window.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href="#list-your-firm"]'); if (!a) return;
    var t = document.getElementById("list-your-firm"); if (!t) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var n = document.querySelector(".hp-nav-header"), off = (n ? n.getBoundingClientRect().height : 72) + 16;
    window.scrollTo({ top: t.getBoundingClientRect().top + window.pageYOffset - off, behavior: "smooth" });
    history.replaceState(null, "", "#list-your-firm");
    var f = document.getElementById("cnl-status"); if (f) setTimeout(function () { f.focus({ preventScroll: true }); }, 700);
  }, true);
})();

/* Plan CTA ("Just raised? Now reach customers."): loaded from the same commit as this file, so pages
   whose browser still caches an older loader.min.js get it too. web/plan-cta.js skips itself if already loaded. */
(function () {
  if (window.__colaebPlanCta) return;
  var me = document.currentScript && document.currentScript.src;
  var m = me && me.match(/^(.*@[0-9a-f]{40}\/)investors\/page\.min\.js/);
  var s = document.createElement("script");
  s.src = (m ? m[1] : "https://cdn.jsdelivr.net/gh/stopwatchcreative/colaeb-world-economies@main/") + "web/plan-cta.min.js";
  s.async = true; document.body.appendChild(s);
})();
