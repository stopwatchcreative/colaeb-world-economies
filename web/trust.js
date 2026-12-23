/* Colaeb trust copy (Dec 22, 2026): follower claims use Colaeb's own counted audience only.
   Colaeb channels counted Dec 22, 2026: Facebook 1.6K, Instagram 10K, X 800, Threads 1.6K, LinkedIn 5K, YouTube 8.6K = ~27.6K.
   Older page copy says "50K+" / "50,000+"; this rewrites it in visible text and JSON-LD until each page's source is cleaned up.
   Dollar amounts ("$50K+") are left alone. */
(function () {
  "use strict";
  var RX = /(^|[^$\d])50(,000|K|k)\+/g, T = /(^|[^$\d])50(,000|K|k)\+/;
  function fix(s) { return s.replace(RX, function (m, pre, unit) { return pre + "27" + (unit === ",000" ? ",000" : "K") + "+"; }); }
  function run(root) {
    var w = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) { var p = n.parentNode && n.parentNode.nodeName; return (p === "SCRIPT" || p === "STYLE" || p === "TEXTAREA") ? NodeFilter.FILTER_REJECT : (T.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP); }
    }), list = [], n;
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (t) { t.nodeValue = fix(t.nodeValue); });
    [].forEach.call(document.querySelectorAll('script[type="application/ld+json"]'), function (s) { if (T.test(s.textContent)) s.textContent = fix(s.textContent); });
    [].forEach.call(document.querySelectorAll('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]'), function (m) { var c = m.getAttribute("content") || ""; if (T.test(c)) m.setAttribute("content", fix(c)); });
  }
  function start() { run(document.body); setTimeout(function () { run(document.body); }, 2500); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
