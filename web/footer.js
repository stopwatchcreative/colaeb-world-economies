/* Colaeb site footer: adds the CTA band, glow orbs, social icons and back-to-top to footer.hp-foot. */
(function () {
  function run() {
    var f = document.querySelector('footer.hp-foot');
    if (!f || f.getAttribute('data-cf')) return;
    f.setAttribute('data-cf', '1');
    var wrap = f.querySelector('.hp-wrap') || f;
    ['a', 'b'].forEach(function (k) { var o = document.createElement('span'); o.className = 'cf-orb ' + k; o.setAttribute('aria-hidden', 'true'); f.insertBefore(o, f.firstChild); });

    var cta = document.createElement('div');
    cta.className = 'cf-cta';
    cta.innerHTML =
      '<div><p class="cf-eb"><i></i>Collaborate and Elevate</p>' +
      '<h2>Customers, capital and partners. <em>One network.</em></h2>' +
      '<p>Human-vetted introductions, promotion across our channels and a free investor list, on one flat monthly plan you can change or cancel anytime.</p>' +
      '<ul class="cf-stats"><li><b>Nearly 1,000</b>businesses served</li><li><b>30,000+</b>professionals</li><li><b>15,000+</b>investors listed</li></ul></div>' +
      '<div class="cf-btns"><a class="cf-btn main" href="/#plans">Get started \u2192</a><a class="cf-btn alt" href="/investors">Find investors free</a></div>';
    wrap.insertBefore(cta, wrap.firstChild);

    var ICON = {
      yt: '<path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15.1V8.9l5.4 3.1z"/>',
      li: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6.1V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z"/>',
      ig: '<path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm4.9-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM12 2.2c-2.7 0-3 0-4 .1-3.6.2-5.6 2.2-5.8 5.8-.1 1-.1 1.3-.1 4s0 3 .1 4c.2 3.6 2.2 5.6 5.8 5.8 1 .1 1.3.1 4 .1s3 0 4-.1c3.6-.2 5.6-2.2 5.8-5.8.1-1 .1-1.3.1-4s0-3-.1-4c-.2-3.6-2.2-5.6-5.8-5.8-1-.1-1.3-.1-4-.1zm0 1.8c2.6 0 2.9 0 4 .1 2.6.1 3.8 1.4 3.9 3.9.1 1 .1 1.3.1 4s0 2.9-.1 4c-.1 2.5-1.3 3.8-3.9 3.9-1 .1-1.3.1-4 .1s-2.9 0-4-.1c-2.6-.1-3.8-1.4-3.9-3.9-.1-1-.1-1.3-.1-4s0-2.9.1-4C4.2 5.5 5.4 4.2 8 4.1c1-.1 1.3-.1 4-.1z"/>',
      fb: '<path d="M14 8.5V6.6c0-.9.2-1.4 1.6-1.4H17.5V2.1A26 26 0 0 0 14.8 2C12.1 2 10.3 3.6 10.3 6.6v1.9H7.5v3.4h2.8V22H14v-10.1h2.8l.4-3.4z"/>',
      xx: '<path d="M17.8 2.5h3.3l-7.2 8.2 8.5 10.8h-6.6l-5.2-6.6-5.9 6.6H1.4l7.7-8.8L1 2.5h6.8l4.7 6.1zm-1.2 17.1h1.8L6.8 4.3H4.9z"/>'
    };
    var heads = f.querySelectorAll('.hp-footer-div-2');
    for (var i = 0; i < heads.length; i++) {
      if (!/follow/i.test(heads[i].textContent)) continue;
      var col = heads[i].parentElement, links = col.querySelectorAll('a.hp-footer-link');
      var row = document.createElement('div'); row.className = 'cf-social';
      for (var j = 0; j < links.length; j++) {
        var a = links[j], h = a.href, k = /youtube/.test(h) ? 'yt' : /linkedin/.test(h) ? 'li' : /instagram/.test(h) ? 'ig' : /facebook/.test(h) ? 'fb' : /twitter|x\.com/.test(h) ? 'xx' : '';
        if (!k) continue;
        a.classList.add(k); a.setAttribute('aria-label', a.textContent.trim() || k); a.setAttribute('title', a.textContent.trim());
        a.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICON[k] + '</svg>');
        a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener');
        row.appendChild(a);
      }
      col.appendChild(row);
    }

    var bot = f.querySelector('.hp-footer-div-3');
    if (bot) {
      bot.style.position = 'relative';
      var top = document.createElement('button');
      top.type = 'button'; top.className = 'cf-top'; top.textContent = '\u2191 Back to top';
      top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
      bot.appendChild(top);
    }
    f.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('.cf-cta a');
      if (a && window.gtag) try { gtag('event', 'footer_cta_click', { link: a.getAttribute('href') }); } catch (x) {}
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
