/*!
 * Adsterra display ads for Satellite Channel Editor.
 * Separate file: no changes to the editor's application logic.
 * Display units only: responsive banner + 300x250 banner.
 * No popunder, popup, social bar, push notification, smartlink, or auto-redirect.
 */
(function () {
  'use strict';

  var UNITS = {
    desktop: { key: 'b438ca159fef3619cd01dd89663463be', width: 728, height: 90 },
    mobile:  { key: '7ba3e4b2562ec32fe469244d1c937d74', width: 320, height: 50 },
    medium:  { key: '729c9fd7aa7322cef370e2d2f67a5788', width: 300, height: 250 },
    wide:    { key: '1e423ba61e8df2d60437276587320065', width: 468, height: 60 },
    compact: { key: '7ba3e4b2562ec32fe469244d1c937d74', width: 320, height: 50 }
  };

  function adFrame(unit) {
    var frame = document.createElement('iframe');
    frame.title = 'Advertisement';
    frame.width = String(unit.width);
    frame.height = String(unit.height);
    frame.loading = 'lazy';
    frame.scrolling = 'no';
    frame.setAttribute('aria-label', 'Advertisement');
    frame.style.cssText = 'display:block;border:0;margin:0 auto;max-width:100%;background:transparent';
    var key = unit.key;
    var source =
      '<!doctype html><html><head><meta charset="utf-8">' +
      '<meta name="robots" content="noindex,nofollow">' +
      '<style>html,body{margin:0;padding:0;overflow:hidden;background:transparent}</style>' +
      '</head><body><script>' +
      'window.atOptions={key:' + JSON.stringify(key) + ',format:"iframe",height:' + unit.height +
      ',width:' + unit.width + ',params:{}};' +
      'document.write(\'<script async src="https://bauval.org/22/' + key + '"><\\/script>\');' +
      '<\/script></body></html>';
    frame.srcdoc = source;
    return frame;
  }

  function mount(slot) {
    if (slot.hasAttribute('data-ad-mounted')) return;
    slot.setAttribute('data-ad-mounted', '1');

    var name = slot.getAttribute('data-ad');
    var unit = null;
    if (name === 'top') {
      if (window.innerWidth >= 768) unit = UNITS.desktop;
      else if (window.innerWidth >= 320) unit = UNITS.mobile;
    } else if (name === 'middle') {
      unit = window.innerWidth >= 520 ? UNITS.wide : (window.innerWidth >= 320 ? UNITS.compact : null);
    } else if (name === 'bottom' && window.innerWidth >= 300) {
      unit = UNITS.medium;
    }
    if (!unit) return;

    var wrap = document.createElement('div');
    wrap.className = 'adsterra-slot';
    var label = document.createElement('span');
    label.className = 'adsterra-label';
    label.textContent = document.documentElement.lang === 'ar' ? 'إعلان' : 'Advertisement';
    var holder = document.createElement('div');
    holder.className = 'adsterra-frame';
    holder.style.width = unit.width + 'px';
    holder.style.maxWidth = '100%';
    holder.style.height = unit.height + 'px';
    holder.appendChild(adFrame(unit));
    wrap.appendChild(label);
    wrap.appendChild(holder);
    slot.appendChild(wrap);
  }

  function init() {
    var style = document.createElement('style');
    style.textContent =
      '.adsterra-placement{width:100%;padding:8px 12px;text-align:center;overflow:hidden}' +
      '.adsterra-slot{display:flex;flex-direction:column;align-items:center;gap:3px;max-width:100%;margin:0 auto}' +
      '.adsterra-label{font:11px/1.4 system-ui,sans-serif;color:#777;opacity:.8}' +
      '.adsterra-frame{max-width:100%;overflow:hidden}' +
      '.adsterra-frame iframe{max-width:100%;display:block}' +
      '@media print{.adsterra-placement{display:none!important}}';
    document.head.appendChild(style);

    document.querySelectorAll('[data-ad]').forEach(function (slot) {
      if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
          if (entries[0] && entries[0].isIntersecting) {
            observer.disconnect();
            mount(slot);
          }
        }, { rootMargin: '250px' });
        observer.observe(slot);
      } else {
        mount(slot);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
