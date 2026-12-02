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
  // 1. Raw Phone / WhatsApp number (digits only, e.g. "0000000000")
  // Used in: tel: links, https://wa.me/ links, and WhatsApp form submissions
  phoneRaw: "0000000000",

  // 2. International phone number shown to Malaysia and overseas visitors
  // Used in: Header, drawer menu, footer, contact cards, and call buttons
  phoneDisplay: "+00 000 000 0000",

  // 3. Primary Business Email Address
  email: "hello@agency-site.example",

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
      a.href = telHref;

      // Update inner <b> tag if present (e.g. <b>+00 000 000 0000</b>)
      var b = a.querySelector('b');
      if (b) {
        b.textContent = cfg.phoneDisplay;
      } else {
        // Inspect text nodes to replace phone digits
        for (var i = 0; i < a.childNodes.length; i++) {
          var node = a.childNodes[i];
          if (node.nodeType === 3 && /\d{3,}/.test(node.nodeValue)) {
            node.nodeValue = ' ' + cfg.phoneDisplay;
          }
        }
      }

      // Update aria-label if present (include optional leading '+' so repeated runs stay clean)
      var aria = a.getAttribute('aria-label');
      if (aria && /\d{3,}/.test(aria)) {
        a.setAttribute('aria-label', aria.replace(/\+?\d[\d\s-]{5,}\d/, cfg.phoneDisplay));
      }
    });

    // 2. Update visible phone display elements
    var phoneDisplays = document.querySelectorAll('[data-phone-display], .cinfo__val--phone, .ph-call__num, .callbox b');
    phoneDisplays.forEach(function (el) {
      el.textContent = cfg.phoneDisplay;
    });

    // 3. Update all WhatsApp buttons and links (data-wa, href="https://wa.me/...")
    var waLinks = document.querySelectorAll('a[data-wa], a[href*="wa.me"]');
    waLinks.forEach(function (link) {
      var msg = link.getAttribute('data-wa');
      if (msg) {
        link.href = waBase + '?text=' + encodeURIComponent(msg);
      } else if (link.href && link.href.indexOf('wa.me') !== -1) {
        try {
          var curUrl = new URL(link.href);
          var textParam = curUrl.searchParams.get('text');
          link.href = waBase + (textParam ? '?text=' + encodeURIComponent(textParam) : '');
        } catch (e) {
          link.href = waBase;
        }
      }
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });

    // 4. Update all mailto: links and visible email text
    if (cfg.email) {
      var mailLinks = document.querySelectorAll('a[href^="mailto:"]');
      mailLinks.forEach(function (a) {
        a.href = 'mailto:' + cfg.email;
        for (var i = 0; i < a.childNodes.length; i++) {
          var node = a.childNodes[i];
          if (node.nodeType === 3 && node.nodeValue.indexOf('@') !== -1) {
            node.nodeValue = ' ' + cfg.email;
          }
        }
      });
    }

    // 5. Keep every visible location statement aligned with the service area.
    document.querySelectorAll('.util__l span, .drawer__contact span, .ft__contact span').forEach(function (el) {
      if (el.querySelector('svg')) {
        Array.from(el.childNodes).forEach(function (node) {
          if (node.nodeType === 3) node.nodeValue = ' ' + cfg.address;
        });
      } else {
        el.textContent = cfg.address;
      }
    });
  }

  // Execute immediately if DOM ready, or on DOMContentLoaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncSiteContact);
  } else {
    syncSiteContact();
  }

  // Also hook into window load as safety
  window.addEventListener('load', syncSiteContact);

  // Expose globally
  window.syncSiteContact = syncSiteContact;
})();
