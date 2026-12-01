/* HEISS Data Business Solutions — i18n (ES/EN), menu, savings calculator, reveal on scroll. Vanilla JS, no build. */
(function () {
  'use strict';

  // Enlaces pendientes (TODO). Mientras estén vacíos, los enlaces con data-todo se ocultan.
  var LINKS = {
    linkedin: '', // TODO: URL de LinkedIn
    upwork: ''    // TODO: URL de Upwork
  };

  var STORAGE_KEY = 'heiss-lang';

  // English strings. Spanish is the source text already in the HTML (same key in data-i18n*).
  var EN = {
    'meta.title': 'HEISS Data Business Solutions — AI and automation for small businesses',
    'meta.description': 'Software and artificial intelligence startup from León, Mexico. AI assistant for WhatsApp, dashboards, automation and HEISS CRM for micro and small businesses. Get your free assessment.',
    'a11y.skip': 'Skip to content',
    'a11y.nav': 'Main',
    'a11y.homeSuffix': ', home',
    'a11y.lang': 'Language',
    'a11y.menu': 'Open menu',
    'a11y.menuClose': 'Close menu',
    'a11y.wa': 'WhatsApp +52 479 456 6009',
    'a11y.footer': 'Footer links',

    'nav.solutions': 'Solutions',
    'nav.diag': 'Free assessment',
    'nav.faq': 'FAQ',

    'hero.pill': 'Made in León, Mexico, for businesses like yours',
    'hero.title': 'While you run your business, artificial intelligence takes care of your customers.',
    'hero.lead': 'We answer your WhatsApp, put your numbers in order and automate the repetitive work. You focus on selling.',
    'hero.cta': 'Get my free assessment',
    'hero.calc': 'See how much time you lose ↓',
    'hero.note': 'No commitment · No technical skills needed · Start small',
    'hero.phoneAlt': 'Phone showing a WhatsApp chat answered by the business’s AI assistant',
    'phone.name': 'Your business',
    'phone.status': 'AI assistant · replies instantly',
    'phone.m1': 'Hi, do you have this model in size 9?',
    'phone.m2': 'Hi! Yes, in black and brown. Shall I hold one for you or ship it?',
    'phone.m3': 'Please hold the black one',
    'phone.m4': 'Done ✓ It’s on hold under your name. See you tomorrow.',
    'phone.badge': 'Sale logged in your CRM',

    'pain.title': 'Every unanswered message is a customer <span class="accent">walking over to the competition.</span>',
    'pain.p1': 'You’re answering WhatsApp late into the night.',
    'pain.p2': 'You’re not sure how much you sold or what you actually made.',
    'pain.p3': 'You spend hours copying data between spreadsheets and notebooks.',

    'calc.eyebrow': 'CALCULATE YOUR SAVINGS',
    'calc.title': 'How many hours a week go into repetitive tasks?',
    'calc.lead': 'Entering orders, building reports, answering the same questions, moving data from one file to another. Move the slider.',
    'calc.label': 'Hours per week',
    'calc.month': 'Per month that’s',
    'calc.hours': 'hours',
    'calc.year': 'Per year that’s',
    'calc.days': 'days',
    'calc.days8': 'of 8-hour workdays',
    'calc.q': 'What would you do with that time? Sell more, rest, grow?',
    'calc.cta': 'I want that time back',
    'calc.foot': 'A reference estimate based on your input. In the free assessment we look at how much can be automated in your case.',

    'diag.tag': 'FREE · NO COMMITMENT',
    'diag.title': 'Start with a free assessment of your business',
    'diag.lead': 'In a 30-minute call we tell you what to automate first, how much time you could save and what it would cost. You decide whether we move forward.',
    'diag.cta': 'Book my assessment',
    'diag.t1': 'We review how you work today',
    'diag.p1': 'Sales, orders, customers and the files you use.',
    'diag.t2': 'We find where you lose time and sales',
    'diag.p2': 'And what is worth automating first.',
    'diag.t3': 'We hand you a plan with a clear price',
    'diag.p3': 'In stages, so you can start small.',

    'sol.eyebrow': 'SOLUTIONS',
    'sol.title': 'Big-company technology, tailored to yours',
    'sol.t1': 'AI assistant for WhatsApp',
    'sol.p1': 'Answers, quotes, holds items and books appointments 24/7. No customer is left waiting.',
    'sol.k1': 'MOST REQUESTED',
    'sol.t2': 'Dashboards and reports',
    'sol.p2': 'Clear sales, inventory and profit on your phone every morning. In Power BI or Excel.',
    'sol.t3': 'Process automation',
    'sol.p3': 'Data entry, reports and alerts that run on their own. No more copy and paste.',
    'sol.t4': 'Tailored CRM',
    'sol.p4': 'All your customers, quotes and follow-ups in one place. No sale gets forgotten.',
    'sol.t5': 'Your data in order',
    'sol.p5': 'We merge and clean your scattered spreadsheets into one reliable database.',
    'sol.t6': 'Market intelligence',
    'sol.p6': 'Competitor prices and new leads, ready to contact.',

    'ind.eyebrow': 'FOR YOUR INDUSTRY',
    'ind.title': 'For the business that started with a dream and wants to go further',
    'ind.t1': 'Footwear and leather',
    'ind.p1': 'Orders, production and leather inventory on one dashboard.',
    'ind.t2': 'Shops and retail',
    'ind.p2': 'Up-to-date inventory and a WhatsApp that sells on its own.',
    'ind.t3': 'Services',
    'ind.p3': 'Booked appointments and automatic reminders.',
    'ind.t4': 'Restaurants',
    'ind.p4': 'Orders and reservations over WhatsApp, daily sales on your phone.',
    'ind.anyTitle': 'Don’t see your industry? This is for you too.',
    'ind.anyText': 'Behind every micro and small business is someone who gets up early, knows their customers by name and dreams of seeing what they built grow. If that’s you, whatever your industry or size, we put technology to work for your dream.',
    'ind.cta': 'Tell us about your business',

    'crm.tag': 'OUR PLATFORM · EARLY ACCESS',
    'crm.title': 'HEISS CRM, your salesperson that never rests',
    'crm.lead': 'A CRM built around your business, with an AI assistant that answers, quotes and logs every customer. In the cloud, with your data kept private.',
    'crm.cta': 'Save my spot',
    'crm.alt': 'Sample HEISS CRM screen with a menu, sales pipeline and assistant chat',
    'app.biz': 'Your business',
    'app.funnel': 'Pipeline',
    'app.clients': 'Customers',
    'app.convs': 'Conversations',
    'app.reports': 'Reports',
    'app.new': 'New',
    'app.quoted': 'Quoted',
    'app.won': 'Won',
    'app.c1': 'Customer · WhatsApp',
    'app.c2': 'Customer · Web',
    'app.closed': 'Sale closed ✓',
    'app.ai': 'AI assistant',
    'app.q': 'Can you send me the quote?',
    'app.a': 'Sure, here it is. Shall I book you in for this week?',
    'app.logged': 'Logged in the CRM automatically',

    'steps.title': 'Getting started is this easy',
    'steps.t1': 'You tell us',
    'steps.p1': 'A free 30-minute assessment of your business.',
    'steps.t2': 'We build it',
    'steps.p2': 'Clear price, you pay in stages and see progress from the first one.',
    'steps.t3': 'You sell more',
    'steps.p3': 'And we keep it running.',

    'faq.title': 'What business owners ask us',
    'faq.q1': 'Is it expensive?',
    'faq.a1': 'We start with whatever saves you the most time and grow with you. The assessment is free and we tell you the price before we begin.',
    'faq.q2': 'Do I need to know about technology?',
    'faq.a2': 'No. We set everything up and show you how to use it in minutes.',
    'faq.q3': 'Is my data safe?',
    'faq.a3': 'Yes. Each business has its own private space in the cloud, and your data is yours.',
    'faq.q4': 'How long does it take?',
    'faq.a4': 'It depends on the project. We work in stages so you see results from the first delivery.',

    'cta.title': 'Contact',
    'cta.quote': '“We created HEISS so that the technology big companies use also works for small businesses.”',
    'cta.by': 'The HEISS Data Business Solutions team · Startup from León, Mexico',
    'cta.note': 'We work with only a few businesses at a time so we can stay close to each one.',
    'cta.wa': 'Get my free assessment',

    'footer.tag': 'Software and AI startup · León, Gto., Mexico',
    'footer.privacy': 'Privacy notice',

    // Privacy notice page
    'legal.metaTitle': 'Privacy notice — HEISS Data Business Solutions',
    'legal.metaDesc': 'HEISS Data Business Solutions privacy notice under Mexico’s Federal Law on the Protection of Personal Data Held by Private Parties.',
    'legal.back': 'Back to home',
    'legal.home': 'Home',

    // 404 page
    'nf.metaTitle': 'Page not found — HEISS Data Business Solutions',
    'nf.metaDesc': 'The page you are looking for does not exist. Go back to the HEISS Data Business Solutions home page.',
    'nf.title': 'This page doesn’t exist',
    'nf.lead': 'The link may be mistyped or the page may have moved. From the home page you’ll find everything we do for your business.',
    'nf.home': 'Back to home',
    'nf.wa': 'Message us on WhatsApp',

    // Calculator (JS only)
    'calc.valuetext': '{h} hours per week',

    // WhatsApp message per section (BRIEF 4b). Spanish lives in each link's href in the HTML.
    'wa.nav': 'Hi, I saw your website and I’d like more information.',
    'wa.hero': 'Hi, I’m coming from your website and I’d like my free assessment.',
    'wa.calc': 'Hi, I calculated my savings on your website and I want to get that time back.',
    'wa.diag': 'Hi, I’d like to book my free assessment.',
    'wa.ind': 'Hi, I’d like to tell you about my business.',
    'wa.crm': 'Hi, I’d like to save my spot in HEISS CRM.',
    'wa.cta': 'Hi, I’d like to request my free assessment.'
  };

  var WA_BASE = 'https://wa.me/524794566009';

  // Spanish strings that exist only in JS (not in the HTML).
  var ES_EXTRA = {
    'a11y.menu': 'Abrir menú',
    'a11y.menuClose': 'Cerrar menú',
    'calc.valuetext': '{h} horas a la semana'
  };

  var esCache = {}; // original Spanish captured from the DOM
  var current = 'es';

  function safeGet(key) { try { return window.localStorage.getItem(key); } catch (e) { return null; } }
  function safeSet(key, val) { try { window.localStorage.setItem(key, val); } catch (e) { /* ignore */ } }

  function detectLang() {
    var q = null;
    try { q = new URLSearchParams(window.location.search).get('lang'); } catch (e) { q = null; }
    if (q === 'en' || q === 'es') return { lang: q, forced: true };
    var saved = safeGet(STORAGE_KEY);
    if (saved === 'en' || saved === 'es') return { lang: saved, forced: false };
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'es';
    return { lang: /^en\b/i.test(nav) ? 'en' : 'es', forced: false };
  }

  function t(key, lang) {
    if (lang === 'en' && Object.prototype.hasOwnProperty.call(EN, key)) return EN[key];
    if (Object.prototype.hasOwnProperty.call(esCache, key)) return esCache[key];
    return ES_EXTRA[key];
  }

  function eachAttr(el, fn) {
    el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
      var p = pair.split(':');
      fn(p[0].trim(), p.slice(1).join(':').trim());
    });
  }

  function captureSpanish() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (!(k in esCache)) esCache[k] = el.textContent;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-html');
      if (!(k in esCache)) esCache[k] = el.innerHTML;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      eachAttr(el, function (attr, k) { if (!(k in esCache)) esCache[k] = el.getAttribute(attr); });
    });
    // Spanish WhatsApp messages, read from the href already in the HTML.
    document.querySelectorAll('[data-wa]').forEach(function (el) {
      var k = 'wa.' + el.getAttribute('data-wa');
      if (k in esCache) return;
      try { esCache[k] = new URL(el.href).searchParams.get('text'); } catch (e) { /* keep HTML href */ }
    });
  }

  function applyWhatsApp(lang) {
    document.querySelectorAll('[data-wa]').forEach(function (el) {
      var msg = t('wa.' + el.getAttribute('data-wa'), lang);
      if (msg) el.setAttribute('href', WA_BASE + '?text=' + encodeURIComponent(msg));
    });
  }

  function applyLang(lang) {
    current = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n'), lang); if (v != null) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-html'), lang); if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      eachAttr(el, function (attr, k) { var v = t(k, lang); if (v != null) el.setAttribute(attr, v); });
    });
    applyWhatsApp(lang);
    document.querySelectorAll('[data-lang-block]').forEach(function (el) {
      el.hidden = el.getAttribute('data-lang-block') !== lang;
    });
    var og = document.querySelector('meta[property="og:locale"]');
    if (og) og.setAttribute('content', lang === 'en' ? 'en_US' : 'es_MX');
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    var toggle = document.querySelector('.menu-toggle');
    if (toggle) {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-label', t(open ? 'a11y.menuClose' : 'a11y.menu', lang));
    }
    updateCalc();
  }

  // Savings calculator: hours/week -> hours/month (x4) and 8-hour days per year (x52/8).
  function updateCalc() {
    var r = document.getElementById('horas');
    if (!r) return;
    var h = parseInt(r.value, 10) || 0;
    document.getElementById('out-horas').textContent = h;
    document.getElementById('out-mes').textContent = h * 4;
    document.getElementById('out-dias').textContent = Math.round(h * 52 / 8);
    r.setAttribute('aria-valuetext', String(t('calc.valuetext', current)).replace('{h}', h));
  }

  function setupCalc() {
    var r = document.getElementById('horas');
    if (r) r.addEventListener('input', updateCalc);
  }

  function setupTodoLinks() {
    document.querySelectorAll('[data-todo]').forEach(function (a) {
      var url = LINKS[a.getAttribute('data-todo')];
      if (url) { a.href = url; a.rel = 'noopener'; } else { a.hidden = true; a.style.display = 'none'; }
    });
  }

  function setupYear() {
    var y = String(new Date().getFullYear());
    document.querySelectorAll('.js-year').forEach(function (el) { el.textContent = y; });
  }

  function setupMenu() {
    var toggle = document.querySelector('.menu-toggle');
    var links = document.getElementById('nav-links');
    if (!toggle || !links) return;
    function set(open) {
      toggle.setAttribute('aria-expanded', String(open));
      links.classList.toggle('is-open', open);
      toggle.setAttribute('aria-label', t(open ? 'a11y.menuClose' : 'a11y.menu', current));
    }
    toggle.addEventListener('click', function () { set(toggle.getAttribute('aria-expanded') !== 'true'); });
    links.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { set(false); toggle.focus(); }
    });
  }

  function setupLangSwitch() {
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.addEventListener('click', function () {
        var lang = b.getAttribute('data-lang');
        safeSet(STORAGE_KEY, lang);
        applyLang(lang);
        try {
          var url = new URL(window.location.href);
          if (url.searchParams.has('lang')) { url.searchParams.set('lang', lang); window.history.replaceState(null, '', url); }
        } catch (e) { /* ignore */ }
      });
    });
  }

  function setupReveal() {
    var els = document.querySelectorAll('.reveal:not(.is-visible)');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }

  captureSpanish();
  setupTodoLinks();
  setupYear();
  setupMenu();
  setupLangSwitch();
  setupCalc();
  var d = detectLang();
  if (d.forced) safeSet(STORAGE_KEY, d.lang);
  applyLang(d.lang);
  setupReveal();
})();
