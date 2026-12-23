/*! Colaeb Network directory (nd): colaeb.com/network.
 * Reads the hidden Network CMS lists ([data-cn-source], same fields as cn.js plus data-cn-field="verified")
 * and fills these mounts in the page's embeds:
 *   [data-nd=cats]      category pills (any number; all stay in sync)
 *   [data-nd=stats]     "183 businesses · 159 cities ..." line
 *   [data-nd=today]     today's ranked picks (new picks every day at midnight Eastern)
 *   [data-nd=clock]     countdown to the next picks
 *   [data-nd=topcats]   sidebar category list
 *   [data-nd=featured]  featured member cards (CN_CONFIG.spotlight slugs, in order)
 *   [data-nd=dir]       the full directory: tabs, search, sort, card grid, pages
 * Search inputs: [data-nd-search]. The globe is still drawn by cn.js ([data-cn=globe]).
 * Order: ND_CONFIG.paying (active paying members, in order) comes first everywhere members are ranked.
 * URL: ?q=<text>  ?cat=<industry>  ?page=<n>   (?member=<slug> is handled by cn.js)
 */
(function () {
  "use strict";
  var CFG = window.CN_CONFIG || {};
  var ND = window.ND_CONFIG || {};
  var PER_PAGE = ND.perPage || 24, PER_DAY = ND.perDay || 8, TZ = "America/New_York";
  var INTRO = ND.introEmail || "manny@colaeb.com";
  var REDUCED = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var TONES = [["#0F766E", "#14B8A6"], ["#1D4ED8", "#60A5FA"], ["#B4520C", "#F59E0B"], ["#7C3AED", "#C084FC"], ["#BE123C", "#FB7185"], ["#0B1220", "#465A69"], ["#15803D", "#4ADE80"], ["#9A3412", "#FB923C"], ["#334155", "#94A3B8"], ["#0E7490", "#67E8F9"]];
  var PAY = ND.paying || []; // active paying members (slugs), highest priority first
  var S = { items: [], cat: "all", q: "", tab: "all", sort: "rec", page: 1 };

  // ---------------------------------------------------------------- helpers
  function h(tag, a, kids) {
    var el = document.createElement(tag);
    for (var k in a || {}) {
      var v = a[k]; if (v == null || v === false) continue;
      if (k === "text") el.textContent = v; else if (k === "html") el.innerHTML = v;
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v); else el.setAttribute(k, v === true ? "" : v);
    }
    (kids || []).forEach(function (c) { if (c != null) el.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return el;
  }
  var ICON = {
    ext: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4h5v5M16 4l-7 7M14 11.5V15a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3.5"/></svg>',
    intro: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="3"/><path d="M2 17c0-2.8 2.2-5 5-5s5 2.2 5 5M14 6v6M11 9h6"/></svg>',
    pin: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 18s6-5.3 6-10a6 6 0 1 0-12 0c0 4.7 6 10 6 10z"/><circle cx="10" cy="8" r="2.2"/></svg>',
    check: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="8" fill="#F37A23"/><path d="M4.5 8.2l2.2 2.2 4.8-4.8" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    search: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="9" r="6"/><path d="M14 14l4 4"/></svg>'
  };
  function norm(s) { return String(s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]+/g, " ").trim(); }
  function slugify(s) { return norm(s).replace(/\s+/g, "-"); }
  function host(u) { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return ""; } }
  function hash(s) { var n = 0; for (var i = 0; i < s.length; i++) n = (n * 31 + s.charCodeAt(i)) >>> 0; return n; }
  function tone(s) { return TONES[hash(s) % TONES.length]; }
  function initials(name) { var w = String(name).replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[^A-Za-z0-9 ]/g, " ").trim().split(/\s+/).filter(function (x) { return !/^(of|the|and|&)$/i.test(x); }); return ((w[0] || "?")[0] + ((w[1] || "")[0] || (w[0] || "")[1] || "")).toUpperCase(); }
  function fmt(n) { return Number(n).toLocaleString("en-US"); }
  function qp(k) { try { return new URL(location.href).searchParams.get(k); } catch (e) { return null; } }
  function setQ() {
    try {
      var u = new URL(location.href);
      [["q", S.q], ["cat", S.cat !== "all" ? S.cat : ""], ["page", S.page > 1 ? S.page : ""]].forEach(function (p) { if (p[1]) u.searchParams.set(p[0], p[1]); else u.searchParams.delete(p[0]); });
      history.replaceState(null, "", u);
    } catch (e) {}
  }
  function scrollTo(el) { if (el) el.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" }); }

  // ---------------------------------------------------------------- data
  function field(item, name) {
    var el = item.querySelector('[data-cn-field="' + name + '"]');
    if (!el || el.classList.contains("w-dyn-bind-empty") || el.classList.contains("w-condition-invisible")) return "";
    if (el.tagName === "IMG") { var src = el.getAttribute("src") || ""; return /placeholder|^data:/.test(src) ? "" : src; }
    if (el.tagName === "A") { var href = el.getAttribute("href") || ""; return href === "#" ? "" : href; }
    return (el.textContent || "").trim();
  }
  function flag(item, name) { var el = item.querySelector('[data-cn-field="' + name + '"]'); return !!el && !el.classList.contains("w-condition-invisible") && !el.classList.contains("w-dyn-bind-empty") && !/^(false|no|0)$/i.test((el.textContent || "").trim()); }
  function read(root) {
    var seen = {}, out = [], spot = CFG.spotlight || [];
    (root || document).querySelectorAll("[data-cn-source]").forEach(function (src) {
      src.querySelectorAll(".w-dyn-item, [data-cn-item]").forEach(function (it) {
        var f = function (n) { return field(it, n); };
        var name = f("name"), web = f("website"); if (!name || !web) return; // members without a website are not shown
        var slug = f("slug") || slugify(name); if (seen[slug]) return; seen[slug] = 1;
        var city = f("city"), country = f("country"), city2 = f("city2");
        var r = { name: name, slug: slug, type: f("type") || "Client", industry: f("industry") || "Other", city: city, city2: city2, country: country,
          summary: f("summary"), website: web, logo: f("logo"), verified: flag(it, "verified"), url: f("url") || (CFG.profileBase || "/network/").replace(/\/?$/, "/") + slug };
        r.pay = PAY.indexOf(slug); r.paying = r.pay > -1;
        r.spot = spot.indexOf(slug); r.featured = r.spot > -1 || flag(it, "featured");
        r.host = host(web);
        r.place = [[city, city2].filter(Boolean).join(" · "), country].filter(Boolean).join(", ");
        r.hay = norm([name, r.industry, city, city2, country, r.summary, r.host].join(" "));
        out.push(r);
      });
    });
    return out;
  }
  function payRank(r) { return r.paying ? r.pay : 9999; }
  function rec(a, b) { return (payRank(a) - payRank(b)) || (b.featured - a.featured) || (b.verified - a.verified) || a.name.localeCompare(b.name); }

  // ---------------------------------------------------------------- daily picks (same seeded rotation as the old "Today on the map")
  function dayIndex() {
    var p = new Intl.DateTimeFormat("en-US", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
    var g = function (t) { return +p.filter(function (x) { return x.type === t; })[0].value; };
    return Math.floor(Date.UTC(g("year"), g("month") - 1, g("day")) / 86400000);
  }
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function todays(items, want) {
    var pool = items.filter(function (r) { return !r.featured; }).sort(function (a, b) { return a.slug < b.slug ? -1 : 1; });
    var n = pool.length, day = dayIndex(), out = [], cache = {};
    function order(c) { if (cache[c]) return cache[c]; var a = pool.slice(), r = rng(20261222 + c * 7919); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return (cache[c] = a); }
    want = Math.max(want || 0, PER_DAY);
    for (var k = 0; k < want && k < n; k++) { var idx = day * PER_DAY + k; out.push(order(Math.floor(idx / n))[idx % n]); }
    // verified members first within the day's picks
    var head = out.slice(0, PER_DAY).sort(function (a, b) { return b.verified - a.verified; });
    return head.concat(out.slice(PER_DAY));
  }

  // ---------------------------------------------------------------- pieces
  function logo(r, big) {
    var t = tone(r.name), box = h("span", { class: "nd-logo", "aria-hidden": "true" });
    function mono() { box.className = "nd-logo is-mono"; box.innerHTML = ""; box.style.background = "linear-gradient(135deg," + t[0] + "," + t[1] + ")"; box.textContent = initials(r.name); }
    if (r.logo) { box.className = "nd-logo is-full"; box.appendChild(h("img", { src: r.logo, alt: "", loading: "lazy", onerror: mono })); return box; }
    if (!r.host) { mono(); return box; }
    var img = h("img", { src: "https://www.google.com/s2/favicons?domain=" + encodeURIComponent(r.host) + "&sz=128", alt: "", loading: "lazy", referrerpolicy: "no-referrer" });
    img.onload = function () { if (img.naturalWidth <= 16) mono(); };
    img.onerror = mono;
    box.appendChild(img);
    return box;
  }
  var KIND = { "Startup Ecosystem": "Startup ecosystem organization", "Nonprofit & Community": "Nonprofit and community organization", "Education": "Education organization", "Arts, Culture & Events": "Arts, culture and events business", "Technology": "Technology company", "Healthcare & Wellness": "Healthcare and wellness company", "Finance & Real Estate": "Finance and real estate firm", "Professional Services": "Professional services firm", "Marketing & Media": "Marketing and media company" };
  // No CMS summary: describe the business itself (what it is, where it is), not its Colaeb membership.
  function blurb(r) { if (r.summary) return r.summary; var k = KIND[r.industry] || (r.industry.replace(/&/g, "and") + " business"); return k.charAt(0).toUpperCase() + k.slice(1) + (r.place ? " based in " + r.place : "") + "."; }
  function verBadge() { return h("span", { class: "nd-badge is-ver", title: "Colaeb Verified: our team has spoken with this member directly", html: ICON.check + "Verified" }); }
  function featBadge() { return h("span", { class: "nd-badge is-feat", text: "★ Featured" }); }
  // Paying members are ranked first; their placement is paid, so it is labeled (FTC-style disclosure).
  function spotTag() { return h("span", { class: "nd-sp", title: "Paid Colaeb member: priority placement is part of their membership", text: "Member Spotlight" }); }
  function introHref(r) { return "mailto:" + INTRO + "?subject=" + encodeURIComponent("Intro request: " + r.name) + "&body=" + encodeURIComponent("Hi Colaeb team,\n\nI found " + r.name + " in the Colaeb Network (colaeb.com" + r.url + ") and would like an introduction.\n\nMy name:\nCompany:\nWhat I'd like to discuss:\n\nThanks,"); }
  function ext(r) { return h("a", { class: "nd-ext", href: r.website, target: "_blank", rel: "noopener", title: "Visit " + (r.host || "website"), "aria-label": "Visit " + r.name + " website", html: ICON.ext }); }

  function card(r) {
    var t = tone(r.name);
    var cover = h("a", { class: "nd-cover", href: r.url, tabindex: "-1", "aria-hidden": "true", style: "background:linear-gradient(135deg," + t[0] + " 0%," + t[1] + " 100%)" }, [
      logo(r, true), r.host ? h("span", { class: "nd-host", text: r.host }) : null,
      r.verified ? h("span", { class: "nd-corner" }, [verBadge()]) : null,
      r.featured ? h("span", { class: "nd-gem", title: "Featured member", text: "★" }) : null
    ]);
    var chips = h("div", { class: "nd-chips" });
    [r.city || r.country, r.city && r.country !== "United States" ? r.country : null].filter(Boolean).forEach(function (c) { chips.appendChild(h("span", { class: "nd-chip", text: c })); });
    return h("article", { class: "nd-card" + (r.featured ? " is-feat" : "") }, [cover,
      h("div", { class: "nd-body" }, [
        r.paying ? spotTag() : null,
        h("h3", { class: "nd-name" }, [h("a", { href: r.url, text: r.name }), ext(r)]),
        h("p", { class: "nd-sum", text: blurb(r) }),
        h("button", { class: "nd-tagline", type: "button", title: "Show all " + r.industry, text: r.industry, onclick: function () { setCat(r.industry, true); } }),
        chips,
        h("div", { class: "nd-card-foot" }, [
          h("a", { class: "nd-btn is-dark", href: r.url, text: "View profile" }),
          h("a", { class: "nd-btn is-icon", href: introHref(r), title: "Request an intro", "aria-label": "Request an intro to " + r.name, html: ICON.intro })
        ])
      ]),
      h("span", { class: "nd-type", text: r.type })
    ]);
  }
  function row(r, i) {
    var meta = h("div", { class: "nd-row-meta" }, [h("span", { text: r.industry }), r.place ? h("span", { class: "nd-dot", text: r.place }) : null]);
    return h("li", { class: "nd-row" }, [
      h("a", { href: r.url, "aria-hidden": "true", tabindex: "-1" }, [logo(r)]),
      h("div", {}, [
        h("h3", { class: "nd-row-name" }, [h("a", { href: r.url, text: (i + 1) + ". " + r.name }), r.verified ? verBadge() : null, h("span", { class: "nd-badge is-today", text: "On today" })]),
        h("p", { class: "nd-row-sum", text: blurb(r) }), meta
      ]),
      h("div", { class: "nd-acts" }, [
        h("a", { class: "nd-act is-intro", href: introHref(r), title: "Request an intro", html: ICON.intro + "<span>Intro</span>" }),
        h("a", { class: "nd-act", href: r.website, target: "_blank", rel: "noopener", title: "Visit website", html: ICON.ext + "<span>Visit</span>" }),
        window.CN && CN.pick ? h("button", { class: "nd-act", type: "button", title: "See on the map", html: ICON.pin + "<span>Map</span>", onclick: function () { CN.pick(r.slug); } }) : null
      ])
    ]);
  }

  // Today's list: at least PER_DAY picks; on wide screens keep adding picks until the list is as tall as the sidebar beside it.
  function paintToday(m) {
    var all = todays(S.items, 30), n = Math.min(PER_DAY, all.length);
    m.innerHTML = ""; m.classList.add("nd-list");
    for (var i = 0; i < n; i++) m.appendChild(row(all[i], i));
    var side = m.closest(".nd-split") && m.closest(".nd-split").querySelector(".nd-side");
    if (!side || window.innerWidth < 992) return;
    var more = m.parentElement.querySelector(".nd-more"), extra = more ? more.offsetHeight + 22 : 0;
    while (n < all.length && m.getBoundingClientRect().bottom + extra < side.getBoundingClientRect().bottom - 40) { m.appendChild(row(all[n], n)); n++; }
  }

  // ---------------------------------------------------------------- categories
  function cats() {
    var c = {}; S.items.forEach(function (r) { c[r.industry] = (c[r.industry] || 0) + 1; });
    return Object.keys(c).map(function (k) { return { k: k, n: c[k] }; }).sort(function (a, b) { return b.n - a.n || a.k.localeCompare(b.k); });
  }
  var catRows = [];
  function paintCats(mount) {
    var jump = mount.getAttribute("data-nd-jump") != null;
    var rowEl = h("div", { class: "nd-cats-row", role: "group", "aria-label": "Filter by category" });
    function pill(k, label, n) { return h("button", { class: "nd-cat", type: "button", "data-k": k, "aria-pressed": String(S.cat === k), onclick: function () { setCat(k, jump); } }, [label, h("small", { text: fmt(n) })]); }
    rowEl.appendChild(pill("all", "All", S.items.length));
    cats().forEach(function (c) { rowEl.appendChild(pill(c.k, c.k, c.n)); });
    mount.innerHTML = "";
    mount.classList.add("nd-cats");
    var prev = h("button", { class: "nd-arrow", type: "button", "aria-label": "Scroll categories left", text: "‹", onclick: function () { rowEl.scrollBy({ left: -320 }); } });
    var next = h("button", { class: "nd-arrow", type: "button", "aria-label": "Scroll categories right", text: "›", onclick: function () { rowEl.scrollBy({ left: 320 }); } });
    mount.appendChild(prev); mount.appendChild(rowEl); mount.appendChild(next);
    catRows.push(rowEl);
  }
  function syncCats() { catRows.forEach(function (r) { r.querySelectorAll(".nd-cat").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-k") === S.cat)); }); }); }
  function setCat(k, jump) { if (!D.grid) { location.href = (ND.networkUrl || "/network") + (k !== "all" ? "?cat=" + encodeURIComponent(k) : "") + "#nd-directory"; return; } S.cat = k; S.page = 1; syncCats(); paintDir(); setQ(); if (jump) scrollTo(document.getElementById("nd-directory")); }

  // ---------------------------------------------------------------- directory
  var D = {};
  function filtered() {
    var words = norm(S.q).split(/\s+/).filter(Boolean);
    var out = S.items.filter(function (r) {
      if (S.cat !== "all" && r.industry !== S.cat) return false;
      if (S.tab === "verified" && !r.verified) return false;
      if (S.tab === "featured" && !r.featured) return false;
      for (var i = 0; i < words.length; i++) if (r.hay.indexOf(words[i]) < 0) return false;
      return true;
    });
    var by = { rec: function (a, b) { return (payRank(a) - payRank(b)) || (b.verified - a.verified) || (!!b.summary - !!a.summary) || a.name.localeCompare(b.name); }, az: function (a, b) { return a.name.localeCompare(b.name); }, place: function (a, b) { return (a.country + a.city).localeCompare(b.country + b.city) || a.name.localeCompare(b.name); } }[S.sort] || rec;
    return out.sort(by);
  }
  function buildDir(mount) {
    function tab(k, label) { return h("button", { class: "nd-tab", type: "button", role: "tab", "aria-selected": String(S.tab === k), "data-k": k, onclick: function () { S.tab = k; S.page = 1; D.tabs.querySelectorAll(".nd-tab").forEach(function (b) { b.setAttribute("aria-selected", String(b.getAttribute("data-k") === k)); }); paintDir(); } }, [label]); }
    D.tabs = h("div", { class: "nd-tabs", role: "tablist", "aria-label": "Show" }, [tab("all", "All members"), tab("verified", "Verified"), tab("featured", "Featured")]);
    var mini = h("input", { type: "search", placeholder: "Search members, cities, industries", "aria-label": "Search the directory", "data-nd-search": "" });
    var sel = h("select", { class: "nd-sel", "aria-label": "Sort", onchange: function () { S.sort = sel.value; S.page = 1; paintDir(); } }, [h("option", { value: "rec", text: "Recommended" }), h("option", { value: "az", text: "Name A–Z" }), h("option", { value: "place", text: "Location" })]);
    var catMount = h("div", {});
    D.count = h("p", { class: "nd-count", "aria-live": "polite" });
    D.grid = h("div", { class: "nd-grid" });
    D.pager = h("nav", { class: "nd-pager", "aria-label": "Directory pages" });
    mount.innerHTML = "";
    [h("div", { class: "nd-tools" }, [D.tabs, h("div", { class: "nd-tools-r" }, [h("label", { class: "nd-mini", html: ICON.search }, [mini]), sel])]), catMount, D.count, D.grid, D.pager].forEach(function (x) { mount.appendChild(x); });
    paintCats(catMount);
  }
  function paintDir() {
    if (!D.grid) return;
    var list = filtered(), pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    if (S.page > pages) S.page = pages;
    var start = (S.page - 1) * PER_PAGE, shown = list.slice(start, start + PER_PAGE);
    D.count.innerHTML = "";
    D.count.appendChild(document.createTextNode(list.length ? "Showing " : ""));
    if (list.length) { D.count.appendChild(h("b", { text: fmt(start + 1) + "–" + fmt(start + shown.length) })); D.count.appendChild(document.createTextNode(" of " + fmt(list.length) + " members" + (S.cat !== "all" ? " in " + S.cat : "") + (S.q ? " matching “" + S.q + "”" : ""))); }
    if (S.cat !== "all" || S.q || S.tab !== "all") D.count.appendChild(h("button", { type: "button", text: "Clear filters", onclick: function () { S.cat = "all"; S.q = ""; S.tab = "all"; S.page = 1; searchBoxes().forEach(function (i) { i.value = ""; }); D.tabs.querySelectorAll(".nd-tab").forEach(function (b) { b.setAttribute("aria-selected", String(b.getAttribute("data-k") === "all")); }); syncCats(); paintDir(); setQ(); } }));
    D.grid.innerHTML = "";
    if (!shown.length) D.grid.appendChild(h("div", { class: "nd-empty", style: "grid-column:1/-1" }, [h("strong", { text: "No members match that yet." }), "Try another search or category, or ", h("a", { class: "nd-link", href: "/#plans", text: "put your business in the network" }), "."]));
    shown.forEach(function (r) { D.grid.appendChild(card(r)); });
    paintPager(pages);
  }
  function paintPager(pages) {
    D.pager.innerHTML = ""; if (pages < 2) return;
    function go(p) { S.page = p; paintDir(); setQ(); scrollTo(document.getElementById("nd-directory")); }
    function btn(label, p, opts) { opts = opts || {}; return h("button", { type: "button", text: label, disabled: opts.disabled, "aria-current": opts.cur ? "page" : null, "aria-label": opts.aria, onclick: function () { go(p); } }); }
    D.pager.appendChild(btn("‹", S.page - 1, { disabled: S.page === 1, aria: "Previous page" }));
    var nums = [1], lo = Math.max(2, S.page - 1), hi = Math.min(pages - 1, S.page + 1);
    if (lo > 2) nums.push("…"); for (var i = lo; i <= hi; i++) nums.push(i); if (hi < pages - 1) nums.push("…"); if (pages > 1) nums.push(pages);
    nums.forEach(function (n) { D.pager.appendChild(n === "…" ? h("span", { text: "…" }) : btn(String(n), n, { cur: n === S.page, aria: "Page " + n })); });
    D.pager.appendChild(btn("›", S.page + 1, { disabled: S.page === pages, aria: "Next page" }));
  }

  // ---------------------------------------------------------------- search boxes
  function searchBoxes() { return Array.prototype.slice.call(document.querySelectorAll("[data-nd-search]")); }
  function wireSearch() {
    var t;
    searchBoxes().forEach(function (inp) {
      var form = inp.closest("form");
      inp.addEventListener("input", function () { clearTimeout(t); var v = inp.value; t = setTimeout(function () { S.q = v.trim(); S.page = 1; searchBoxes().forEach(function (o) { if (o !== inp) o.value = v; }); paintDir(); setQ(); }, 140); });
      if (form) form.addEventListener("submit", function (e) { e.preventDefault(); S.q = inp.value.trim(); S.page = 1; searchBoxes().forEach(function (o) { o.value = inp.value; }); paintDir(); setQ(); scrollTo(document.getElementById("nd-directory")); });
    });
    document.addEventListener("keydown", function (e) {
      var tag = (e.target && e.target.tagName) || "";
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(tag))) { var b = searchBoxes()[0]; if (b) { e.preventDefault(); b.focus(); } }
    });
  }

  // ---------------------------------------------------------------- clock
  function paintClock(mount) {
    var cal = mount.querySelector("[data-nd-date]"), out = mount.querySelector("[data-nd-left]");
    function tick() {
      var now = new Date();
      var p = new Intl.DateTimeFormat("en-US", { timeZone: TZ, hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit", month: "short", day: "numeric" }).formatToParts(now);
      var g = function (t) { var x = p.filter(function (y) { return y.type === t; })[0]; return x ? x.value : ""; };
      var left = 86400 - ((+g("hour") % 24) * 3600 + (+g("minute")) * 60 + (+g("second")));
      var hh = Math.floor(left / 3600), mm = Math.floor(left % 3600 / 60), ss = left % 60;
      if (cal) cal.innerHTML = "<small>" + g("month").toUpperCase() + "</small>" + g("day");
      if (out) out.innerHTML = "<b>" + String(hh).padStart(2, "0") + "</b>h <b>" + String(mm).padStart(2, "0") + "</b>m <b>" + String(ss).padStart(2, "0") + "</b>s";
    }
    tick(); setInterval(tick, 1000);
  }

  // ---------------------------------------------------------------- boot
  function boot() {
    // Pages without the hidden lists (e.g. the homepage showcase) read them from /network.
    if (!document.querySelector("[data-cn-source]") && document.querySelector("[data-nd]")) {
      fetch(ND.sourceUrl || "/network", { credentials: "same-origin" }).then(function (r) { return r.text(); }).then(function (html) { start(read(new DOMParser().parseFromString(html, "text/html"))); }).catch(function (e) { console.warn("[nd] could not load members", e); });
    } else start(read());
  }
  function start(items) {
    S.items = items.sort(rec);
    if (!S.items.length) return;
    S.q = qp("q") || ""; S.cat = qp("cat") || "all"; S.page = Math.max(1, parseInt(qp("page"), 10) || 1);
    if (S.cat !== "all" && !S.items.some(function (r) { return r.industry === S.cat; })) S.cat = "all";

    var cities = {}, countries = {}, inds = {}, ver = 0;
    S.items.forEach(function (r) { [r.city, r.city2].forEach(function (c) { if (c) cities[c.toLowerCase()] = 1; }); if (r.country) countries[r.country.toLowerCase()] = 1; inds[r.industry] = 1; if (r.verified) ver++; });
    var nums = { businesses: S.items.length, cities: Object.keys(cities).length, countries: Object.keys(countries).length, industries: Object.keys(inds).length, verified: ver };
    document.querySelectorAll("[data-nd-num]").forEach(function (el) { var k = el.getAttribute("data-nd-num"); if (k in nums) el.textContent = fmt(nums[k]); });

    document.querySelectorAll('[data-nd="cats"]').forEach(paintCats);
    document.querySelectorAll('[data-nd="clock"]').forEach(paintClock);
    document.querySelectorAll('[data-nd="topcats"]').forEach(function (m) { m.innerHTML = ""; m.classList.add("nd-topcats"); cats().slice(0, 6).forEach(function (c) { m.appendChild(h("button", { type: "button", onclick: function () { setCat(c.k, true); } }, [h("span", { text: c.k }), h("small", { text: fmt(c.n) + " members" })])); }); });
    document.querySelectorAll('[data-nd="featured"]').forEach(function (m) {
      var f = S.items.filter(function (r) { return r.featured; }).sort(function (a, b) { return (payRank(a) - payRank(b)) || ((a.spot < 0 ? 99 : a.spot) - (b.spot < 0 ? 99 : b.spot)); }).slice(0, ND.featuredMax || 4);
      m.innerHTML = ""; m.classList.add("nd-feat-grid"); f.forEach(function (r) { m.appendChild(card(r)); });
    });
    document.querySelectorAll('[data-nd="dir"]').forEach(buildDir);
    document.querySelectorAll('[data-nd="showcase"]').forEach(function (m) { m.innerHTML = ""; m.classList.add("nd-grid"); S.items.slice(0, +m.getAttribute("data-nd-max") || 8).forEach(function (r) { m.appendChild(card(r)); }); });
    // after the sidebar is filled, so the list can grow to its height; again once web fonts settle
    document.querySelectorAll('[data-nd="today"]').forEach(paintToday);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { document.querySelectorAll('[data-nd="today"]').forEach(paintToday); });
    searchBoxes().forEach(function (i) { i.value = S.q; });
    wireSearch();
    paintDir();
    if (qp("q") || qp("cat") || qp("page")) setTimeout(function () { scrollTo(document.getElementById("nd-directory")); }, 300);
    // cn.js loads later than this script on some visits: add the Map buttons once it is ready
    if (!(window.CN && CN.pick)) document.addEventListener("cn:ready", function () { document.querySelectorAll('[data-nd="today"]').forEach(paintToday); }, { once: true });
    var rt; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { document.querySelectorAll('[data-nd="today"]').forEach(paintToday); }, 250); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
