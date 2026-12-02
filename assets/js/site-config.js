/**
 * =========================================================================
 * APEX DIGITAL — CENTRAL GLOBAL CONFIGURATION FILE
 * =========================================================================
 * Change phone number, WhatsApp number, email, or address across
 * THE ENTIRE WEBSITE by editing the values below in this ONE file!
 *
 * Every button, header call link, footer phone, WhatsApp button,
 * floating chat widget, mobile quick bar, and contact form will
 * automatically update instantly across all pages.
 * =========================================================================
 */
window.SITE_CONFIG = {
  // 1. Raw Phone / WhatsApp number (digits only, e.g. "000000000000")
  // Used in: tel: links, https://wa.me/ links, and WhatsApp form submissions
  phoneRaw: "000000000000",

  // 2. International phone number shown to Malaysia and overseas visitors
  // Used in: Header, drawer menu, footer, contact cards, and call buttons
  phoneDisplay: "+00\u00A0000\u00A0000\u00A00000",

  // 3. Primary Business Email Address
  email: "info@agency-site.example",

  // 4. Service-area statement (no unsupported city-level office claim)
  address: "Serving businesses across Malaysia",

  // 5. Canonical Domain URL
  siteUrl: "https://agency-site.example"
};

/**
 * Automatic Synchronizer:
 * Loops through all contact links, buttons, and telephone elements across
 * the entire DOM to synchronize them with the configuration above.
 */
(function () {
  'use strict';

  function syncSiteContact() {
    var cfg = window.SITE_CONFIG;
    if (!cfg) return;

    var rawClean = cfg.phoneRaw.replace(/[^0-9]/g, '');
    var telHref = 'tel:+' + rawClean;
    var waBase = 'https://wa.me/' + rawClean;

    // 1. Update all tel: links and their visible text
    var telLinks = document.querySelectorAll('a[href^="tel:"]');
    telLinks.forEach(function (a) {
      if (a.getAttribute('href') !== telHref) a.href = telHref;
      var b = a.querySelector('b');
      if (b && b.textContent !== cfg.phoneDisplay) {
        b.textContent = cfg.phoneDisplay;
      } else if (!b) {
        for (var i = 0; i < a.childNodes.length; i++) {
          var node = a.childNodes[i];
          if (node.nodeType === 3 && /\d{3,}/.test(node.nodeValue) && node.nodeValue.trim() !== cfg.phoneDisplay.replace(/\u00A0/g, ' ').trim() && node.nodeValue !== ' ' + cfg.phoneDisplay) {
            node.nodeValue = ' ' + cfg.phoneDisplay;
          }
        }
      }
      var aria = a.getAttribute('aria-label');
      if (aria && /\d{3,}/.test(aria)) {
        var nextAria = aria.replace(/\+?\d[\d\s-]{5,}\d/, cfg.phoneDisplay);
        if (nextAria !== aria) a.setAttribute('aria-label', nextAria);
      }
    });

    var phoneDisplays = document.querySelectorAll('[data-phone-display], .cinfo__val--phone, .ph-call__num, .callbox b');
    phoneDisplays.forEach(function (el) {
      if (el.textContent !== cfg.phoneDisplay) el.textContent = cfg.phoneDisplay;
    });

    var waLinks = document.querySelectorAll('a[data-wa], a[href*="wa.me"]');
    waLinks.forEach(function (link) {
      var msg = link.getAttribute('data-wa');
      var targetHref = null;
      if (msg) {
        targetHref = waBase + '?text=' + encodeURIComponent(msg);
      } else if (link.href && link.href.indexOf('wa.me') !== -1) {
        try {
          var curUrl = new URL(link.href);
          var textParam = curUrl.searchParams.get('text');
          targetHref = waBase + (textParam ? '?text=' + encodeURIComponent(textParam) : '');
        } catch (e) {
          targetHref = waBase;
        }
      }
      if (targetHref && link.getAttribute('href') !== targetHref) link.href = targetHref;
      if (link.getAttribute('target') !== '_blank') link.target = '_blank';
      if (link.getAttribute('rel') !== 'noopener noreferrer') link.rel = 'noopener noreferrer';
    });

    if (cfg.email) {
      var mailHref = 'mailto:' + cfg.email;
      document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
        if (a.getAttribute('href') !== mailHref) a.href = mailHref;
        for (var i = 0; i < a.childNodes.length; i++) {
          var node = a.childNodes[i];
          if (node.nodeType === 3 && node.nodeValue.indexOf('@') !== -1 && node.nodeValue.trim() !== cfg.email) {
            node.nodeValue = ' ' + cfg.email;
          }
        }
      });
    }

    document.querySelectorAll('.util__l span, .drawer__contact span, .ft__contact span').forEach(function (el) {
      if (el.querySelector('svg')) {
        Array.from(el.childNodes).forEach(function (node) {
          if (node.nodeType === 3 && node.nodeValue.trim() !== cfg.address) node.nodeValue = ' ' + cfg.address;
        });
      } else if (el.textContent !== cfg.address) {
        el.textContent = cfg.address;
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncSiteContact);
  } else {
    syncSiteContact();
  }

  window.syncSiteContact = syncSiteContact;
})();
