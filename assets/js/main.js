/* Apex Digital homepage: interactions and animation.
   All content lives in index.html (good for SEO and for visitors without JavaScript).
   This file only adds behaviour. Sections, in page order:
     1. Setup and helpers         6. Hero promise card
     2. WhatsApp links            7. (team cards are pure CSS)
     3. Smooth scroll + anchors   8. Countries: local times + globe
     4. Header, menu, floating    9. Why choose us: hub lines
     5. Free audit forms         10. Scroll animations (GSAP)          */
(function () {
  'use strict';

  /* ===== 1. Setup and helpers ===== */
  var WHATSAPP_NUMBER = (typeof window !== 'undefined' && window.SITE_CONFIG && window.SITE_CONFIG.phoneRaw) ? window.SITE_CONFIG.phoneRaw.replace(/[^0-9]/g, '') : '0000000000';
  var doc = document;
  var root = doc.documentElement;
  var $ = function (sel, scope) { return (scope || doc).querySelector(sel); };
  var $$ = function (sel, scope) { return Array.prototype.slice.call((scope || doc).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  var hasSplit = hasGsap && typeof window.SplitText !== 'undefined';
  var animate = hasGsap && !reduceMotion;
  if (hasGsap) gsap.registerPlugin.apply(gsap, [ScrollTrigger].concat(hasSplit ? [SplitText] : []));

  /* ===== 2. WhatsApp links ===== */
  function whatsappUrl(message) {
    var num = (typeof window !== 'undefined' && window.SITE_CONFIG && window.SITE_CONFIG.phoneRaw) ? window.SITE_CONFIG.phoneRaw.replace(/[^0-9]/g, '') : WHATSAPP_NUMBER;
    return 'https://wa.me/' + num + '?text=' + encodeURIComponent(message);
  }
  $$('[data-wa]').forEach(function (link) {
    link.href = whatsappUrl(link.getAttribute('data-wa'));
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ===== 3. Smooth scroll and in-page links ===== */
  var header = $('.hdr');
  var lenis = null;
  if (animate && finePointer && window.Lenis) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  function scrollToSection(target) {
    var offset = header.offsetHeight + 12;
    if (lenis) lenis.scrollTo(target, { offset: -offset, duration: 1.3 });
    else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  doc.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('a[href^="#"]');
    if (!link) return;
    var id = link.getAttribute('href').slice(1);
    var target = id ? doc.getElementById(id) : null;
    if (!target) return;
    event.preventDefault();
    closeMenu();
    scrollToSection(target);
    if (history.replaceState) history.replaceState(null, '', '#' + id);
  });

  /* ===== 4. Header, mobile menu and floating buttons ===== */
  var hero = $('#home');
  var finalCta = $('[data-cta]');
  var footer = $('body > footer');
  var floatingWa = $('.wa');
  var mobileBar = $('.mbar');
  var navLinks = $$('.hdr__nav > a, .hdr__nav > .hdr__dd > a');
  var allHeaderLinks = $$('.hdr__nav a');
  var servicePaths = [
    '/search-engine-optimization/', '/google-ads/', '/digital-marketing/',
    '/web-design-and-development/', '/graphic-design/', '/graphic-designing/',
    '/social-media-marketing/'
  ];
  var currentPath = window.location.pathname.replace(/\/index\.html$/, '/');
  var isHomePage = currentPath === '/' || currentPath === '';
  var navTargets = navLinks.map(function (a) {
    var url = new URL(a.href, window.location.href);
    return isHomePage && url.hash ? doc.getElementById(url.hash.slice(1)) : null;
  });
  var lastScrollY = window.scrollY;

  function pathMatches(path, candidate) {
    return path === candidate || path.endsWith(candidate);
  }

  function setPageNavigationState() {
    allHeaderLinks.forEach(function (a) {
      var linkPath = new URL(a.href, window.location.href).pathname.replace(/\/index\.html$/, '/');
      var exact = linkPath === currentPath;
      a.classList.toggle('is-current', exact && !isHomePage);
      if (exact && !isHomePage) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    navLinks.forEach(function (a) {
      var linkPath = new URL(a.href, window.location.href).pathname.replace(/\/index\.html$/, '/');
      var active = isHomePage ? linkPath === currentPath && !new URL(a.href, window.location.href).hash : linkPath === currentPath;
      a.classList.toggle('is-active', active);
    });

    var serviceTrigger = $('.hdr__dd > a');
    if (serviceTrigger) {
      var onServicePage = servicePaths.some(function (path) { return pathMatches(currentPath, path); });
      serviceTrigger.classList.toggle('is-active', onServicePage);
    }
  }

  setPageNavigationState();

  function onScroll() {
    var y = window.scrollY;
    var scrollingDown = y > lastScrollY + 3;
    var scrollingUp = y < lastScrollY - 3;

    header.classList.toggle('is-scrolled', y > 10);
    if (!root.classList.contains('drawer-open')) {
      if (y > 600 && scrollingDown) header.classList.add('is-hidden');
      else if (scrollingUp) header.classList.remove('is-hidden');
    }

    // Highlight the menu link of the section currently in view
    if (isHomePage) {
      var current = -1;
      navTargets.forEach(function (section, i) {
        if (section && section.getBoundingClientRect().top < window.innerHeight * 0.4) current = i;
      });
      if (current >= 0) navLinks.forEach(function (a, i) { a.classList.toggle('is-active', i === current); });
    }

    // Floating WhatsApp appears after the banner and hides near the end of the page
    var pastHero = hero ? hero.getBoundingClientRect().bottom < 0 : y > 300;
    var nearEnd = [finalCta, footer].filter(Boolean).some(function (el) {
      var r = el.getBoundingClientRect();
      return r.top < window.innerHeight * 0.9 && r.bottom > 0;
    });
    if (floatingWa) floatingWa.classList.toggle('is-on', pastHero && !nearEnd);
    if (mobileBar) mobileBar.classList.toggle('is-hidden', (scrollingDown && y > 300) || nearEnd);
    lastScrollY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Keep the Services dropdown open long enough to move the pointer into it.
  var servicesDropdown = $('.hdr__dd');
  var dropdownCloseTimer = 0;
  if (servicesDropdown) {
    var openServicesDropdown = function () {
      window.clearTimeout(dropdownCloseTimer);
      servicesDropdown.classList.add('is-open');
    };
    var closeServicesDropdown = function () {
      window.clearTimeout(dropdownCloseTimer);
      dropdownCloseTimer = window.setTimeout(function () {
        servicesDropdown.classList.remove('is-open');
      }, 420);
    };
    servicesDropdown.addEventListener('mouseenter', openServicesDropdown);
    servicesDropdown.addEventListener('mouseleave', closeServicesDropdown);
    servicesDropdown.addEventListener('focusin', openServicesDropdown);
    servicesDropdown.addEventListener('focusout', function (event) {
      if (!servicesDropdown.contains(event.relatedTarget)) closeServicesDropdown();
    });
  }

  var menuButton = $('.burger');
  var menu = $('#drawer');
  function openMenu() {
    if (!menuButton || !menu) return;
    root.classList.add('drawer-open');
    menuButton.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-hidden', 'false');
    root.style.overflow = 'hidden';
    if (lenis) lenis.stop();
    setTimeout(function () {
      var closeButton = $('.drawer__close');
      if (closeButton) closeButton.focus();
    }, 300);
  }
  function closeMenu() {
    if (!menuButton || !menu) return;
    if (!root.classList.contains('drawer-open')) return;
    root.classList.remove('drawer-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-hidden', 'true');
    root.style.overflow = '';
    if (lenis) lenis.start();
  }
  if (menuButton && menu) {
    menuButton.addEventListener('click', openMenu);
    $$('[data-close]', menu).forEach(function (btn) {
      btn.addEventListener('click', function () { closeMenu(); menuButton.focus(); });
    });
    doc.addEventListener('keydown', function (event) { if (event.key === 'Escape') closeMenu(); });
  }

  /* ===== 5. Free audit forms & project brief forms ===== */
  $$('form[data-audit]').forEach(function (form) {
    var note = form.parentNode ? form.parentNode.querySelector('[data-audit-note]') : null;
    if (!note) note = form.querySelector('[data-audit-note]');
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (form.elements.site) {
        var site = form.elements.site.value.trim();
        if (!site || site.indexOf('.') < 1) {
        if (note) note.textContent = 'Please enter your website address, for example yourbusiness.com.my';
          form.elements.site.focus();
          return;
        }
        var waUrl = whatsappUrl('Hi Apex Digital, I would like a free SEO audit for my website: ' + site);
        if (note) {
          note.innerHTML = 'Your audit request is ready. <a target="_blank" rel="noopener noreferrer">Open WhatsApp to send it</a>.';
          var a = $('a', note);
          if (a) a.href = waUrl;
        }
        try { window.open(waUrl, '_blank', 'noopener,noreferrer'); } catch (e) {}
      } else if (form.elements.name && form.elements.phone) {
        var name = form.elements.name.value.trim();
        var phone = form.elements.phone.value.trim();
        var email = form.elements.email ? form.elements.email.value.trim() : '';
        var pType = form.elements.type ? form.elements.type.value : 'Web Development';
        if (!name || !phone) {
          if (note) note.textContent = 'Please provide your name and phone/WhatsApp number.';
          (!name ? form.elements.name : form.elements.phone).focus();
          return;
        }
        var msg = 'Hi Apex Digital, I would like to get a quote for a ' + pType + ' project.\n\nName: ' + name + '\nPhone: ' + phone;
        if (email) msg += '\nEmail: ' + email;
        var waBriefUrl = whatsappUrl(msg);
        if (note) {
          note.innerHTML = 'Your project brief is ready. <a target="_blank" rel="noopener noreferrer">Open WhatsApp to send it</a>.';
          var aBrief = $('a', note);
          if (aBrief) aBrief.href = waBriefUrl;
        }
        try { window.open(waBriefUrl, '_blank', 'noopener,noreferrer'); } catch (e) {}
      }
    });
  });

  /* ===== 6. Hero promise card: cycles through real promises ===== */
  var promises = [
    ['Free SEO audit on WhatsApp', 'Send your website, we send the fixes'],
    ['Reports in your Google Drive', 'Updated every week'],
    ['Weekly status calls', 'With the people doing the work'],
    ['Cancel with 15 days notice', 'No long contracts']
  ];
  var promiseTitle = $('[data-toast-t]');
  var promiseText = $('[data-toast-s]');
  var promiseIndex = 0;
  if (promiseTitle && !reduceMotion) {
    setInterval(function () {
      promiseIndex = (promiseIndex + 1) % promises.length;
      var card = promiseTitle.closest('.widget');
      var swap = function () {
        promiseTitle.textContent = promises[promiseIndex][0];
        promiseText.textContent = promises[promiseIndex][1];
      };
      if (!hasGsap) { swap(); return; }
      gsap.to(card, { y: 10, opacity: 0, duration: 0.3, onComplete: function () {
        swap();
        gsap.to(card, { y: 0, opacity: 1, duration: 0.5, ease: 'expo.out' });
      } });
    }, 3400);
  }

  /* ===== 8. Countries: local times and the globe ===== */
  function updateLocalTimes() {
    $$('[data-tz]').forEach(function (el) {
      try {
        el.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: el.getAttribute('data-tz') }).format(new Date());
      } catch (err) { el.textContent = ''; }
    });
  }
  updateLocalTimes();
  setInterval(updateLocalTimes, 30000);

  var globe = $('[data-globe]');
  if (globe && window.SM_LAND) {
    var canvas = $('canvas', globe);
    var ctx = canvas.getContext('2d');
    var land = window.SM_LAND; // flat list: lon, lat, lon, lat ...
    var cities = { MY: [102.0, 4.2], SG: [103.8, 1.35], SA: [45.0, 24.0], QA: [51.2, 25.3], OM: [56.1, 20.6], GB: [-3.4, 55.4], US: [-98.6, 39.8], CA: [-106.3, 56.1], AU: [133.8, -25.3] };
    var cityNames = { MY: 'Malaysia', SG: 'Singapore', SA: 'Saudi Arabia', QA: 'Qatar', OM: 'Oman', GB: 'United Kingdom', US: 'United States', CA: 'Canada', AU: 'Australia' };
    var codes = Object.keys(cities);
    var rotation = { lon: -60, lat: -18 };
    var RAD = Math.PI / 180;
    var size = 0, dpr = 1, active = 'MY', spin = 0, dragging = false, inView = false;

    var resizeGlobe = function () {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      size = globe.getBoundingClientRect().width;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
    };

    // Project a lon/lat point onto the rotated sphere: returns [x, y, depth]
    var project = function (lon, lat) {
      var l = (lon + rotation.lon) * RAD, p = lat * RAD, t = rotation.lat * RAD;
      var x = Math.cos(p) * Math.sin(l), y = Math.sin(p), z = Math.cos(p) * Math.cos(l);
      return [x, -(y * Math.cos(t) - z * Math.sin(t)), y * Math.sin(t) + z * Math.cos(t)];
    };

    // Point along the great-circle arc between two cities, lifted above the surface
    var arcPoint = function (a, b, s) {
      var A = [Math.cos(a[1] * RAD) * Math.cos(a[0] * RAD), Math.cos(a[1] * RAD) * Math.sin(a[0] * RAD), Math.sin(a[1] * RAD)];
      var B = [Math.cos(b[1] * RAD) * Math.cos(b[0] * RAD), Math.cos(b[1] * RAD) * Math.sin(b[0] * RAD), Math.sin(b[1] * RAD)];
      var d = Math.acos(Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2]));
      var sd = Math.sin(d) || 1;
      var k1 = Math.sin((1 - s) * d) / sd, k2 = Math.sin(s * d) / sd;
      var P = [A[0] * k1 + B[0] * k2, A[1] * k1 + B[1] * k2, A[2] * k1 + B[2] * k2];
      return {
        lon: Math.atan2(P[1], P[0]) / RAD,
        lat: Math.asin(Math.max(-1, Math.min(1, P[2]))) / RAD,
        lift: 1 + Math.sin(s * Math.PI) * Math.min(0.22, d * 0.12)
      };
    };

    var drawGlobe = function (time) {
      var R = size * dpr * 0.42, cx = size * dpr / 2, cy = size * dpr / 2;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Outline and land dots
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(154,163,199,.25)'; ctx.lineWidth = dpr; ctx.stroke();
      ctx.fillStyle = '#9AA3C7';
      for (var i = 0; i < land.length; i += 2) {
        var q = project(land[i], land[i + 1]);
        if (q[2] <= 0) continue;
        ctx.globalAlpha = 0.25 + q[2] * 0.6;
        ctx.beginPath(); ctx.arc(cx + q[0] * R, cy + q[1] * R, 1.6 * dpr, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Arcs from Malaysia to every country, each with a travelling dot
      codes.forEach(function (code, n) {
        if (code === 'MY') return;
        ctx.beginPath();
        var drawing = false;
        for (var s = 0; s <= 1.0001; s += 0.04) {
          var pt = arcPoint(cities.MY, cities[code], s), q = project(pt.lon, pt.lat);
          if (q[2] <= -0.05) { drawing = false; continue; }
          var X = cx + q[0] * R * pt.lift, Y = cy + q[1] * R * pt.lift;
          if (drawing) ctx.lineTo(X, Y); else { ctx.moveTo(X, Y); drawing = true; }
        }
        ctx.strokeStyle = code === active ? 'rgba(254,60,0,1)' : 'rgba(254,60,0,.45)';
        ctx.lineWidth = (code === active ? 2 : 1.2) * dpr;
        ctx.stroke();
        var mp = arcPoint(cities.MY, cities[code], ((time / 2600) + n * 0.17) % 1), mq = project(mp.lon, mp.lat);
        if (mq[2] > 0) {
          ctx.fillStyle = '#FE3C00';
          ctx.beginPath(); ctx.arc(cx + mq[0] * R * mp.lift, cy + mq[1] * R * mp.lift, 2.4 * dpr, 0, Math.PI * 2); ctx.fill();
        }
      });

      // Country pins with a pulse; labels for Malaysia and the selected market
      var pulse = (time / 1400) % 1;
      codes.forEach(function (code) {
        var q = project(cities[code][0], cities[code][1]);
        if (q[2] <= 0) return;
        var X = cx + q[0] * R, Y = cy + q[1] * R, isActive = code === active;
        ctx.beginPath(); ctx.arc(X, Y, (6 + pulse * 14) * dpr, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(254,60,0,' + (0.35 * (1 - pulse)) + ')'; ctx.fill();
        ctx.beginPath(); ctx.arc(X, Y, (isActive ? 6 : 4.5) * dpr, 0, Math.PI * 2);
        ctx.fillStyle = code === 'MY' ? '#EEF0F7' : '#FE3C00'; ctx.fill();
        if (isActive || code === 'MY') {
          ctx.font = '600 ' + (13 * dpr) + 'px Outfit, sans-serif';
          ctx.fillStyle = '#EEF0F7';
          ctx.fillText(cityNames[code], X + 10 * dpr, Y - 10 * dpr);
        }
      });
    };

    var renderLoop = function (time) {
      if (inView) {
        if (!dragging && !reduceMotion) { rotation.lon += spin + 0.06; spin *= 0.94; }
        drawGlobe(time || 0);
      }
      requestAnimationFrame(renderLoop);
    };

    resizeGlobe();
    window.addEventListener('resize', resizeGlobe);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) { inView = entries[0].isIntersecting; }).observe(globe);
    } else {
      inView = true;
    }

    // Drag to spin
    var lastX = 0;
    globe.addEventListener('pointerdown', function (event) { dragging = true; lastX = event.clientX; globe.setPointerCapture(event.pointerId); });
    globe.addEventListener('pointermove', function (event) {
      if (!dragging) return;
      var delta = (event.clientX - lastX) * 0.35;
      rotation.lon += delta; spin = delta * 0.3; lastX = event.clientX;
    });
    var stopDrag = function () { dragging = false; };
    globe.addEventListener('pointerup', stopDrag);
    globe.addEventListener('pointercancel', stopDrag);

    // Country buttons turn the globe to that country
    $$('.cbtn[data-c]').forEach(function (btn, _, all) {
      btn.addEventListener('click', function () {
        all.forEach(function (b) { b.classList.toggle('is-on', b === btn); });
        active = btn.getAttribute('data-c');
        var turn = ((-cities[active][0] - rotation.lon) % 360 + 540) % 360 - 180;
        var tilt = -Math.max(-40, Math.min(40, cities[active][1] * 0.6));
        if (animate) gsap.to(rotation, { lon: rotation.lon + turn, lat: tilt, duration: 1.4, ease: 'power3.inOut' });
        else { rotation.lon += turn; rotation.lat = tilt; drawGlobe(0); }
      });
    });

    if (reduceMotion) { inView = true; drawGlobe(0); }
    requestAnimationFrame(renderLoop);
  }

  /* ===== 9. Why choose us: lines from the hub to each promise card ===== */
  var hub = $('[data-hub]');
  var drawHubLines = function () {};
  if (hub) {
    var linesSvg = $('[data-hub-lines]', hub);
    var hubCenter = $('.hub__center', hub);
    var promiseCards = $$('[data-pr]', hub);
    var SVG_NS = 'http://www.w3.org/2000/svg';
    var lines = [];
    var autoHighlight = !reduceMotion;
    var highlightIndex = 0;

    drawHubLines = function () {
      if (window.innerWidth < 1040) return; // lines only on the 3-column desktop layout
      var box = hub.getBoundingClientRect(), c = hubCenter.getBoundingClientRect();
      var cx = c.left + c.width / 2 - box.left, cy = c.top + c.height / 2 - box.top, r = c.width / 2;
      linesSvg.setAttribute('viewBox', '0 0 ' + box.width + ' ' + box.height);
      linesSvg.innerHTML = '';
      lines = promiseCards.map(function (card) {
        var rect = card.getBoundingClientRect();
        var onLeft = rect.left - box.left < cx;
        var x = onLeft ? rect.right - box.left : rect.left - box.left;
        var y = rect.top + rect.height / 2 - box.top;
        var angle = Math.atan2(y - cy, x - cx);
        var sx = cx + Math.cos(angle) * r, sy = cy + Math.sin(angle) * r, mx = (sx + x) / 2;
        var path = doc.createElementNS(SVG_NS, 'path');
        path.setAttribute('d', 'M' + sx + ' ' + sy + ' C' + mx + ' ' + sy + ' ' + mx + ' ' + y + ' ' + x + ' ' + y);
        var dot = doc.createElementNS(SVG_NS, 'circle');
        dot.setAttribute('r', '4'); dot.setAttribute('cx', x); dot.setAttribute('cy', y);
        linesSvg.appendChild(path);
        linesSvg.appendChild(dot);
        return path;
      });
    };

    var highlight = function (i) {
      promiseCards.forEach(function (card, k) { card.classList.toggle('is-on', k === i); });
      lines.forEach(function (line, k) { line.classList.toggle('is-on', k === i); });
    };

    promiseCards.forEach(function (card, i) {
      card.addEventListener('pointerenter', function () { autoHighlight = false; highlight(i); });
    });
    hub.addEventListener('pointerleave', function () { autoHighlight = !reduceMotion; });
    setInterval(function () {
      if (!autoHighlight || window.innerWidth < 1040) return;
      highlight(highlightIndex % promiseCards.length);
      highlightIndex++;
    }, 1800);

    drawHubLines();
    window.addEventListener('resize', drawHubLines);
    window.addEventListener('load', drawHubLines);
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(drawHubLines);
  }

  /* ===== 10. Scroll animations (skipped when GSAP is missing or reduced motion is on) ===== */
  if (!animate) return;
  var ease = 'expo.out';

  // Banner entrance
  gsap.timeline({ defaults: { ease: ease } })
    .from('[data-in]', { y: 36, opacity: 0, duration: 1.1, stagger: 0.1 }, 0.1)
    .from('.collage > div:not(.widget)', { y: 60, opacity: 0, scale: 0.94, duration: 1.3, stagger: 0.12 }, 0.2)
    .from('[data-widget]', { scale: 0.5, opacity: 0, duration: 0.9, stagger: 0.15, ease: 'back.out(1.8)' }, 0.9);
  $$('.hl [data-draw]').forEach(function (path) {
    var length = path.getTotalLength();
    gsap.fromTo(path, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, duration: 1.4, ease: 'power3.inOut', delay: 0.9 });
  });
  gsap.to('.widget--promise', { y: -10, duration: 2.6, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 2 });
  gsap.to('.collage__a img', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });

  // Headings slide up word by word
  if (hasSplit) {
    $$('[data-split]').forEach(function (heading) {
      SplitText.create(heading, {
        type: 'words', mask: 'words', autoSplit: true,
        onSplit: function (split) {
          return gsap.from(split.words, { yPercent: 110, duration: 1, stagger: 0.035, ease: ease, scrollTrigger: { trigger: heading, start: 'top 88%', once: true } });
        }
      });
    });
  }

  // Generic reveals. Elements that also have a CSS transform transition use fromTo +
  // clearProps, otherwise the CSS transition stops them at the start offset.
  var reveal = function (targets, from, trigger, extra) {
    var start = Object.assign({ opacity: 0, transition: 'none' }, from);
    var end = Object.assign({ x: 0, y: 0, opacity: 1, duration: 1, ease: ease, clearProps: 'transform,opacity,transition', scrollTrigger: { trigger: trigger, start: 'top 90%', once: true } }, extra);
    return gsap.fromTo(targets, start, end);
  };
  $$('[data-reveal]').forEach(function (el) { reveal(el, { y: 40 }, el, { duration: 1.0 }); });
  $$('[data-stagger]').forEach(function (group) { reveal(group.children, { y: 30 }, group, { stagger: 0.06 }); });
  if ($('[data-gigs]')) reveal($$('[data-gigs] .gig'), { y: 40 }, '[data-gigs]', { stagger: 0.08 });

  // Safety fallback: ensure no element remains invisible if scroll trigger calculation desyncs
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  if (doc.fonts && doc.fonts.ready) { doc.fonts.ready.then(function () { ScrollTrigger.refresh(); }); }
  setTimeout(function () {
    ScrollTrigger.refresh();
    $$('[data-reveal], [data-stagger] > *, [data-in]').forEach(function (el) {
      if (getComputedStyle(el).opacity === '0') {
        gsap.to(el, { opacity: 1, y: 0, duration: 0.5, clearProps: 'transform,opacity' });
      }
    });
  }, 2000);

  // Counters
  $$('[data-count]').forEach(function (el) {
    var target = +el.getAttribute('data-count');
    var suffix = el.getAttribute('data-suffix') || '';
    var counter = { value: 0 };
    gsap.to(counter, {
      value: target, duration: 2, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 94%', once: true },
      onStart: function () { el.textContent = '0' + suffix; },
      onUpdate: function () { el.textContent = Math.round(counter.value).toLocaleString('en-US') + suffix; }
    });
  });

  // Two crossing marquees; they speed up while the page scrolls
  var marquees = [];
  $$('[data-marquee]').forEach(function (strip) {
    var track = $('.mq__track', strip);
    var direction = +strip.getAttribute('data-marquee');
    var items = Array.prototype.slice.call(track.children);
    for (var copy = 0; copy < 2; copy++) {
      items.forEach(function (item) {
        var clone = item.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
      });
    }
    marquees.push(gsap.fromTo(track, { xPercent: direction > 0 ? 0 : -33.333 }, { xPercent: direction > 0 ? -33.333 : 0, duration: 34, ease: 'none', repeat: -1 }));
  });
  ScrollTrigger.create({
    onUpdate: function (self) {
      var speed = Math.min(5, 1 + Math.abs(self.getVelocity()) / 700);
      marquees.forEach(function (tween) {
        gsap.to(tween, { timeScale: speed, duration: 0.25, overwrite: true, onComplete: function () { gsap.to(tween, { timeScale: 1, duration: 1.2 }); } });
      });
    }
  });

  // About: photo eases into place while scrolling
  $$('[data-zoom]').forEach(function (img) {
    gsap.fromTo(img, { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom 40%', scrub: true } });
  });

  // Services: earlier cards shrink and dim as the next card slides over them (desktop)
  gsap.matchMedia().add('(min-width: 960px)', function () {
    var cards = $$('[data-stack-card]');
    cards.forEach(function (card, i) {
      if (i === cards.length - 1) return;
      gsap.fromTo(card, { scale: 1, '--dim': 0 }, { scale: 0.94, '--dim': 0.35, ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top 85%', end: 'top 25%', scrub: true } });
    });
  });

  // Why choose us: cards come in from both sides, the hub pops in
  if (hub) {
    var done = function () { setTimeout(drawHubLines, 50); };
    reveal($$('.hub__col:first-of-type .pr', hub), { x: -60 }, hub, { stagger: 0.1, onComplete: done });
    reveal($$('.hub__col:last-of-type .pr', hub), { x: 60 }, hub, { stagger: 0.1, onComplete: done });
    gsap.from('.hub__core', { scale: 0.6, opacity: 0, duration: 1.2, ease: 'back.out(1.6)', scrollTrigger: { trigger: hub, start: 'top 80%', once: true } });
  }

  // Process: the line fills and each step lights up as you scroll
  var timeline = $('[data-tl]');
  if (timeline) {
    var fill = $('[data-tl-fill]', timeline);
    var dot = $('[data-tl-dot]', timeline);
    var steps = $$('.step', timeline);
    var progress = { value: 0 };
    fill.setAttribute('stroke-dasharray', '100');
    fill.setAttribute('stroke-dashoffset', '100');
    gsap.to(progress, {
      value: 1, ease: 'none',
      scrollTrigger: { trigger: timeline, start: 'top 70%', end: 'bottom 55%', scrub: 0.6 },
      onUpdate: function () {
        fill.setAttribute('stroke-dashoffset', String(100 - progress.value * 100));
        dot.style.left = 'calc(' + (progress.value * 100) + '% - 8px)';
        steps.forEach(function (step, i) { step.classList.toggle('is-on', progress.value >= i / (steps.length - 1) - 0.02); });
      }
    });
    reveal(steps, { y: 40 }, timeline, { stagger: 0.12 });
  }

  // Recalculate positions once fonts and images have loaded
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { ScrollTrigger.refresh(); });

  /* ===== 11. Testimonials Slider (ga-testi4) ===== */
  var testiCards = $$('.ga-testi4__card');
  if (testiCards.length > 0) {
    var testiCurrent = 0;
    function showTesti(index) {
      testiCards[testiCurrent].classList.remove('active');
      testiCurrent = (index + testiCards.length) % testiCards.length;
      testiCards[testiCurrent].classList.add('active');
    }
    var prevBtn = $('.ga-testi4__btn.prev');
    var nextBtn = $('.ga-testi4__btn.next');
    if (prevBtn) prevBtn.addEventListener('click', function () { showTesti(testiCurrent - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { showTesti(testiCurrent + 1); });
  }

})();
