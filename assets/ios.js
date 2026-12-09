(function () {
  'use strict';

  var APP_META = {
    services: { title: 'Services App Store', cta: 'Plan Scope', ctaApp: 'planner' },
    planner: { title: 'Growth Planner', cta: 'Book Call', ctaApp: 'booking' },
    markets: { title: 'Global Markets', cta: 'Start Project', ctaApp: 'booking' },
    packages: { title: 'Packages Wallet', cta: 'Custom Quote', ctaApp: 'booking' },
    lifecycle: { title: '5-Stage Lifecycle', cta: 'Run Planner', ctaApp: 'planner' },
    booking: { title: 'Book Consultation', cta: 'WhatsApp', ctaHref: 'https://wa.me/919944958020' },
    concierge: { title: 'Agency Concierge', cta: 'Book Slot', ctaApp: 'booking' },
    about: { title: 'Agency & FAQ', cta: 'Contact Desk', ctaApp: 'booking' }
  };

  var HASH_MAP = {
    '#services': 'services',
    '#diagnostic': 'planner',
    '#planner': 'planner',
    '#markets': 'markets',
    '#packages': 'packages',
    '#lifecycle': 'lifecycle',
    '#process': 'lifecycle',
    '#contact': 'booking',
    '#booking': 'booking',
    '#concierge': 'concierge',
    '#about': 'about',
    '#faq': 'about'
  };

  var STAGES = {
    1: {
      title: 'Stage 01 — Entity Registration & Regulatory Readiness',
      desc: 'Launch compliant legal entities in India, UAE, UK, USA, or Singapore without getting lost in cross-border paperwork. We coordinate incorporation, tax/GST registration, export IEC licenses, and commercial bank readiness.',
      chips: ['India Pvt Ltd / LLP / GST / IEC', 'UAE Dubai & Abu Dhabi Freezone', 'UK Ltd & US LLC', 'Singapore Pte Ltd'],
      timeline: '5–21 business days (jurisdiction-dependent)',
      bullets: [
        'Entity structure advisory & incorporation coordination',
        'GST, MSME, IEC, and cross-border compliance setup',
        'Available standalone or inside the Launch Package'
      ],
      href: '/services/business-registration',
      btn: 'Explore Registration Services'
    },
    2: {
      title: 'Stage 02 — Brand Positioning & Conversion Architecture',
      desc: 'Turn an unknown new venture into a high-trust international supplier or service brand with clear offer tiers, executive pitch decks, and conversion-focused web & funnel architecture.',
      chips: ['Commercial Positioning', 'Offer Tiers', 'Executive Pitch Decks', 'Animated Web UX'],
      timeline: '2–3 weeks',
      bullets: [
        'Buyer-aligned messaging across UAE, UK, USA & EU',
        'WhatsApp, CRM & live booking capture built in',
        'Included in Launch & Enterprise packages'
      ],
      href: '/services/brand-sales-growth',
      btn: 'Explore Brand & Sales Growth'
    },
    3: {
      title: 'Stage 03 — Manpower Staffing & Overseas Placement',
      desc: 'Source vetted production floors, back-office offshore pods in India, or permanent technical, supervisory, and executive hires placed directly into UAE/GCC, UK, Europe, and Singapore.',
      chips: ['Tiruppur Bulk Staffing', 'Offshore Back-Office Pods', 'GCC & UK Placements', 'Executive Search'],
      timeline: '3–14 days for shortlist',
      bullets: [
        'Skill-verified candidates screened for domestic & overseas roles',
        'Dedicated remote teams aligned to GST, GMT, CET, or EST',
        'Standalone hiring drives or bundled in Scale Package'
      ],
      href: '/services/placement-services',
      btn: 'Explore Placement Services'
    },
    4: {
      title: 'Stage 04 — International SEO & Technical Search Growth',
      desc: 'Capture high-intent B2B and buyer demand across country-specific Google markets using clean Core Web Vitals engineering, hreflang architecture, and structured JSON-LD schema.',
      chips: ['Multi-Country Hreflang', 'Schema.org JSON-LD', 'Core Web Vitals', 'Commercial Landing Hubs'],
      timeline: 'Foundation in 3 weeks · compounding growth',
      bullets: [
        'Targeted pages for UAE, UK, USA, EU, Singapore & Australia',
        'Built-in technical audits and semantic content roadmaps',
        'Core pillar of the Scale Package'
      ],
      href: '/services/seo-digital-growth',
      btn: 'Explore International SEO'
    },
    5: {
      title: 'Stage 05 — B2B Lead Generation, Export & Global Sales',
      desc: 'Convert market presence into predictable revenue via verified decision-maker prospect lists, multi-channel outbound campaigns, export buyer matching, and supply-chain operations.',
      chips: ['Verified B2B Prospects', 'Outbound Sequences', 'Tiruppur Factory Sourcing', 'Supply Chain SOPs'],
      timeline: 'Outbound live in 10–14 days',
      bullets: [
        'Human-verified buyer & importer outreach across 13+ countries',
        'On-ground Tiruppur factory vetting & export compliance',
        'Weekly executive scorecards & conversion tracking'
      ],
      href: '/services/lead-generation',
      btn: 'Explore B2B Lead Generation'
    }
  };

  var SPOTLIGHT_ITEMS = [
    { title: 'Services App Store', sub: 'Browse all 10 standalone & bundled capabilities', tag: 'App', app: 'services' },
    { title: 'Interactive Growth Planner', sub: '4-step roadmap & multi-currency estimate (USD, AED, GBP, INR...)', tag: 'App', app: 'planner' },
    { title: 'Global Markets & 3D Globe', sub: 'UAE/GCC, UK, USA, Europe, Singapore, Australia & India', tag: 'App', app: 'markets' },
    { title: 'Packages Wallet & Builder', sub: 'Launch, Scale, Enterprise or custom bundle savings', tag: 'App', app: 'packages' },
    { title: 'Agency Concierge (iMessage)', sub: 'Ask questions & get instant recommendations', tag: 'App', app: 'concierge' },
    { title: 'Book Consultation & Live Slots', sub: 'Check Tiruppur HQ IST desk status & reserve a 30-min call', tag: 'App', app: 'booking' },
    { title: '01. Business Registration & Compliance', sub: 'India Pvt Ltd/GST/IEC, UAE Freezone, UK Ltd, US LLC, Singapore', tag: 'Service', app: 'services', filter: 'launch' },
    { title: '02. International SEO & Digital Growth', sub: 'Technical SEO, hreflang, schema & animated websites', tag: 'Service', app: 'services', filter: 'growth' },
    { title: '03. Manpower & Staffing Solutions', sub: 'Domestic factory & corporate staffing + offshore teams', tag: 'Service', app: 'services', filter: 'people' },
    { title: '04. Domestic & Overseas Placement', sub: 'Permanent UAE/GCC, UK, Germany, Singapore & India hires', tag: 'Service', app: 'services', filter: 'people' },
    { title: '05. Brand & Sales Growth', sub: 'Positioning, pitch decks, conversion funnels & CRM', tag: 'Service', app: 'services', filter: 'growth' },
    { title: '06. International B2B Lead Generation', sub: 'Verified buyer lists & outbound outreach', tag: 'Service', app: 'services', filter: 'growth' },
    { title: '07. Export & International Trade', sub: 'Tiruppur knitwear sourcing, compliance & buyer matching', tag: 'Service', app: 'services', filter: 'operations' },
    { title: '08. Business Strategy & Market Entry', sub: 'Cross-border roadmaps & pricing frameworks', tag: 'Service', app: 'services', filter: 'launch' },
    { title: '09. Operations & Supply Chain', sub: 'SOP engineering, vendor SLAs & dispatch coordination', tag: 'Service', app: 'services', filter: 'operations' },
    { title: '10. Data & AI-Ready Operations', sub: 'Web research, CRM cleaning & AI annotation', tag: 'Service', app: 'services', filter: 'operations' },
    { title: 'UAE & GCC Corridor', sub: 'Dubai, Abu Dhabi, Riyadh, Doha · GST overlap', tag: 'Market', app: 'markets', country: 'uae' },
    { title: 'United Kingdom Corridor', sub: 'London, Manchester, Birmingham · GMT/BST', tag: 'Market', app: 'markets', country: 'uk' },
    { title: 'United States Corridor', sub: 'New York, Austin, SF · US LLC & SEO/Outbound', tag: 'Market', app: 'markets', country: 'usa' },
    { title: 'Europe & Scandinavia Corridor', sub: 'Germany, Netherlands, Sweden, Norway, Denmark', tag: 'Market', app: 'markets', country: 'eu' },
    { title: 'Singapore & APAC Corridor', sub: 'Singapore, Kuala Lumpur · SGT workday overlap', tag: 'Market', app: 'markets', country: 'sg' },
    { title: 'Australia Corridor', sub: 'Sydney, Melbourne, Brisbane · AEST overlap', tag: 'Market', app: 'markets', country: 'au' },
    { title: 'India (Tiruppur HQ)', sub: 'GST 33FOPPR0109H1ZW · Pan-India delivery', tag: 'Market', app: 'markets', country: 'in' },
    { title: 'Founder & FAQ', sub: 'Richerd Gabriel Parker · GSTIN · Timezones & Engagement', tag: 'About', app: 'about' }
  ];

  /* ---- DOM References ---- */
  var root = document.documentElement;
  var lockScreen = document.getElementById('lockScreen');
  var appViewport = document.getElementById('appViewport');
  var appNavTitle = document.getElementById('appNavTitle');
  var appNavAction = document.getElementById('appNavAction');
  var dynamicIsland = document.getElementById('dynamicIsland');
  var islandCompactText = document.getElementById('islandCompactText');
  var islandExpTitle = document.getElementById('islandExpTitle');
  var islandExpSub = document.getElementById('islandExpSub');
  var controlCenter = document.getElementById('controlCenter');
  var spotlightModal = document.getElementById('spotlightModal');
  var spotlightInput = document.getElementById('spotlightInput');
  var spotlightResults = document.getElementById('spotlightResults');

  var activeApp = null;
  var activeBlueprintId = '';
  var selectedSlotIso = '';
  var chatHistory = [];
  var islandTimer = null;
  var globeMounted = false;
  var globeSelectCountry = null;

  /* ---- Saved Preferences ---- */
  function applyTheme(theme) {
    var val = theme === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', val);
    try { localStorage.setItem('rr_ios_theme', val); } catch (e) {}
    var themeTile = document.getElementById('ccThemeToggle');
    var themeState = document.getElementById('ccThemeState');
    if (themeTile) themeTile.classList.toggle('active', val === 'light');
    if (themeState) themeState.textContent = val === 'light' ? 'Light Mode' : 'Dark Mode';
  }

  function applyWallpaper(wp) {
    var allowed = { aurora: 1, sunset: 1, titanium: 1, pacific: 1 };
    var val = allowed[wp] ? wp : 'aurora';
    root.setAttribute('data-wallpaper', val);
    try { localStorage.setItem('rr_ios_wp', val); } catch (e) {}
    document.querySelectorAll('.cc-swatch').forEach(function (sw) {
      sw.classList.toggle('active', sw.getAttribute('data-wp') === val);
    });
  }

  function applyMotion(reduced) {
    root.setAttribute('data-motion', reduced ? 'reduced' : 'full');
    try { localStorage.setItem('rr_ios_motion', reduced ? 'reduced' : 'full'); } catch (e) {}
    var tile = document.getElementById('ccMotionToggle');
    var state = document.getElementById('ccMotionState');
    if (tile) tile.classList.toggle('active', !!reduced);
    if (state) state.textContent = reduced ? 'Reduced' : 'Smooth 60fps';
  }

  try {
    applyTheme(localStorage.getItem('rr_ios_theme') || 'dark');
    applyWallpaper(localStorage.getItem('rr_ios_wp') || 'aurora');
    var prefReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    applyMotion((localStorage.getItem('rr_ios_motion') || (prefReduced ? 'reduced' : 'full')) === 'reduced');
  } catch (e) {}

  /* ---- Clocks & World Clock (12-Hour AM/PM Mode) ---- */
  function formatTimeInZone(date, timeZone, withSeconds) {
    try {
      return new Intl.DateTimeFormat('en-US', {
        timeZone: timeZone,
        hour: 'numeric',
        minute: '2-digit',
        second: withSeconds ? '2-digit' : undefined,
        hour12: true
      }).format(date);
    } catch (e) {
      return '--:--';
    }
  }

  function updateAllClocks() {
    var now = new Date();
    var localTime = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    var digitsStr = localTime;
    var ampmStr = '';
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      }).formatToParts(now);
      var hr = '', mn = '', dp = '';
      parts.forEach(function (p) {
        if (p.type === 'hour') hr = p.value;
        else if (p.type === 'minute') mn = p.value;
        else if (p.type === 'dayPeriod') dp = p.value.toUpperCase();
      });
      if (hr && mn) digitsStr = hr + ':' + mn;
      if (dp) ampmStr = dp;
    } catch (e) {}

    var localDate = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    var monthShort = now.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
    var dayNum = String(now.getDate());

    var statusClock = document.getElementById('statusClock');
    var lockTimeDigits = document.getElementById('lockTimeDigits');
    var lockTimeAmPm = document.getElementById('lockTimeAmPm');
    var lockDate = document.getElementById('lockDate');
    var calMonth = document.getElementById('calIconMonth');
    var calDay = document.getElementById('calIconDay');

    if (statusClock) statusClock.textContent = localTime;
    if (lockTimeDigits) lockTimeDigits.textContent = digitsStr;
    if (lockTimeAmPm) lockTimeAmPm.textContent = ampmStr;
    if (lockDate) lockDate.textContent = localDate;
    if (calMonth) calMonth.textContent = monthShort;
    if (calDay) calDay.textContent = dayNum;

    var istTime = formatTimeInZone(now, 'Asia/Kolkata', false);
    var zones = {
      wcIst: istTime,
      wcGst: formatTimeInZone(now, 'Asia/Dubai', false),
      wcGmt: formatTimeInZone(now, 'Europe/London', false),
      wcEst: formatTimeInZone(now, 'America/New_York', false),
      wcSgt: formatTimeInZone(now, 'Asia/Singapore', false)
    };
    Object.keys(zones).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.textContent = zones[id];
    });

    var ccIst = document.getElementById('ccIstTime');
    if (ccIst) ccIst.textContent = istTime + ' IST';
  }
  updateAllClocks();
  setInterval(updateAllClocks, 15000);

  /* ---- Dynamic Island ---- */
  function showIslandToast(title, subtitle) {
    if (!dynamicIsland) return;
    if (islandCompactText) islandCompactText.textContent = title;
    if (islandExpTitle) islandExpTitle.textContent = title;
    if (islandExpSub) islandExpSub.textContent = subtitle || 'Tiruppur HQ · Global Operations';
    clearTimeout(islandTimer);
    islandTimer = setTimeout(function () {
      if (islandCompactText) islandCompactText.textContent = 'HQ Live · 13+ Markets';
    }, 4500);
  }

  if (dynamicIsland) {
    dynamicIsland.addEventListener('click', function (e) {
      if (e.target.closest('button')) return;
      var willOpen = !dynamicIsland.classList.contains('expanded');
      dynamicIsland.classList.toggle('expanded', willOpen);
      dynamicIsland.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    document.querySelectorAll('[data-island-open]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var appId = btn.getAttribute('data-island-open');
        dynamicIsland.classList.remove('expanded');
        dynamicIsland.setAttribute('aria-expanded', 'false');
        unlockDevice();
        openApp(appId);
      });
    });
  }

  /* ---- Control Center ---- */
  function setControlCenter(open) {
    if (!controlCenter) return;
    controlCenter.classList.toggle('open', open);
    var btn = document.getElementById('ccTriggerBtn');
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  var ccBtn = document.getElementById('ccTriggerBtn');
  if (ccBtn) {
    ccBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      setControlCenter(!controlCenter.classList.contains('open'));
    });
  }

  var ccThemeToggle = document.getElementById('ccThemeToggle');
  if (ccThemeToggle) {
    ccThemeToggle.addEventListener('click', function () {
      var cur = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(cur);
      showIslandToast(cur === 'light' ? 'Light Mode' : 'Dark Mode', 'Appearance updated');
    });
  }

  var lockThemeBtn = document.getElementById('lockThemeBtn');
  if (lockThemeBtn) {
    lockThemeBtn.addEventListener('click', function () {
      var cur = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(cur);
    });
  }

  var ccMotionToggle = document.getElementById('ccMotionToggle');
  if (ccMotionToggle) {
    ccMotionToggle.addEventListener('click', function () {
      var cur = root.getAttribute('data-motion') === 'reduced';
      applyMotion(!cur);
    });
  }

  document.querySelectorAll('.cc-swatch').forEach(function (sw) {
    sw.addEventListener('click', function () {
      applyWallpaper(sw.getAttribute('data-wp'));
      showIslandToast('Wallpaper Changed', sw.textContent.trim() + ' Liquid Glass');
    });
  });

  var ccLockBtn = document.getElementById('ccLockBtn');
  if (ccLockBtn) {
    ccLockBtn.addEventListener('click', function () {
      setControlCenter(false);
      closeApp();
      lockDevice();
    });
  }

  var ccSpotlightBtn = document.getElementById('ccSpotlightBtn');
  if (ccSpotlightBtn) {
    ccSpotlightBtn.addEventListener('click', function () {
      setControlCenter(false);
      unlockDevice();
      openSpotlight();
    });
  }

  var ccCopyUrlBtn = document.getElementById('ccCopyUrlBtn');
  if (ccCopyUrlBtn) {
    ccCopyUrlBtn.addEventListener('click', function () {
      if (navigator.clipboard) {
        navigator.clipboard.writeText('https://www.richieandrichie.com').catch(function () {});
      }
      setControlCenter(false);
      showIslandToast('Link Copied', 'https://www.richieandrichie.com');
    });
  }

  /* ---- Lock Screen ---- */
  function unlockDevice() {
    if (!lockScreen) return;
    lockScreen.classList.add('unlocked');
    lockScreen.setAttribute('aria-hidden', 'true');
    document.body.classList.add('device-unlocked');
    try { sessionStorage.setItem('rr_ios_unlocked', '1'); } catch (e) {}
  }

  function lockDevice() {
    if (!lockScreen) return;
    lockScreen.classList.remove('unlocked');
    lockScreen.setAttribute('aria-hidden', 'false');
    document.body.classList.remove('device-unlocked');
    try { sessionStorage.removeItem('rr_ios_unlocked'); } catch (e) {}
  }

  var unlockBtn = document.getElementById('unlockBtn');
  if (unlockBtn) {
    unlockBtn.addEventListener('click', unlockDevice);
  }

  document.querySelectorAll('[data-unlock-open]').forEach(function (el) {
    el.addEventListener('click', function () {
      var target = el.getAttribute('data-unlock-open');
      unlockDevice();
      if (target) openApp(target);
    });
  });

  if (lockScreen) {
    var startY = null;
    lockScreen.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button, a')) return;
      startY = e.clientY;
    });
    lockScreen.addEventListener('pointerup', function (e) {
      if (startY === null) return;
      if (startY - e.clientY > 45) unlockDevice();
      startY = null;
    });
  }

  /* ---- App Window Manager ---- */
  function openApp(appId, options) {
    if (!APP_META[appId]) return;
    unlockDevice();
    activeApp = appId;
    document.body.classList.add('app-open');
    if (appViewport) {
      appViewport.classList.add('open');
      appViewport.setAttribute('aria-hidden', 'false');
    }

    document.querySelectorAll('.app-panel').forEach(function (p) {
      p.classList.toggle('active', p.getAttribute('data-panel') === appId);
    });

    document.querySelectorAll('.dock-item').forEach(function (d) {
      d.classList.toggle('active', d.getAttribute('data-open-app') === appId);
    });

    var meta = APP_META[appId];
    if (appNavTitle) appNavTitle.textContent = meta.title;
    if (appNavAction) {
      appNavAction.textContent = meta.cta;
      appNavAction.onclick = function () {
        if (meta.ctaApp) openApp(meta.ctaApp);
        else if (meta.ctaHref) {
          if (meta.ctaHref.indexOf('http') === 0) window.open(meta.ctaHref, '_blank', 'noopener');
          else window.location.href = meta.ctaHref;
        }
      };
    }

    var scrollBody = document.getElementById('appScrollBody');
    if (scrollBody) scrollBody.scrollTop = 0;

    if (appId === 'markets' && !globeMounted) {
      mountGlobe();
    }
    if (options && options.country && globeSelectCountry) {
      globeSelectCountry(options.country);
    }
    if (options && options.filter) {
      applyServiceFilter(options.filter);
    }
    if (options && options.scrollToFaq) {
      var faqEl = document.getElementById('iosFaqHeading');
      if (faqEl) setTimeout(function () { faqEl.scrollIntoView({ behavior: 'smooth' }); }, 80);
    }

    showIslandToast(meta.title, 'Richie&Richie Agency');
  }

  function closeApp() {
    activeApp = null;
    document.body.classList.remove('app-open');
    if (appViewport) {
      appViewport.classList.remove('open');
      appViewport.setAttribute('aria-hidden', 'true');
    }
    document.querySelectorAll('.dock-item').forEach(function (d) {
      d.classList.remove('active');
    });
  }

  document.querySelectorAll('[data-open-app]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var appId = btn.getAttribute('data-open-app');
      var extra = btn.getAttribute('data-open-stage');
      openApp(appId);
      if (extra) setLifecycleStage(extra);
    });
  });

  var appBackBtn = document.getElementById('appBackBtn');
  var appHomeFooter = document.getElementById('appHomeFooter');
  if (appBackBtn) appBackBtn.addEventListener('click', closeApp);
  if (appHomeFooter) appHomeFooter.addEventListener('click', closeApp);

  if (appViewport) {
    appViewport.addEventListener('click', function (e) {
      if (e.target === appViewport) closeApp();
    });
  }

  /* ---- Spotlight Search ---- */
  function renderSpotlight(query) {
    if (!spotlightResults) return;
    var q = (query || '').trim().toLowerCase();
    var matches = SPOTLIGHT_ITEMS.filter(function (item) {
      if (!q) return true;
      return item.title.toLowerCase().indexOf(q) !== -1 ||
        item.sub.toLowerCase().indexOf(q) !== -1 ||
        item.tag.toLowerCase().indexOf(q) !== -1;
    }).slice(0, 12);

    spotlightResults.innerHTML = '';
    if (!matches.length) {
      spotlightResults.innerHTML = '<div style="padding:18px;text-align:center;color:var(--ink-tertiary);font-size:13px;">No matching apps, services, or countries.</div>';
      return;
    }

    matches.forEach(function (item) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'spotlight-item';
      btn.innerHTML = '<div class="spotlight-item-main"><strong></strong><span></span></div><span class="spotlight-tag"></span>';
      btn.querySelector('strong').textContent = item.title;
      btn.querySelector('span').textContent = item.sub;
      btn.querySelector('.spotlight-tag').textContent = item.tag;
      btn.addEventListener('click', function () {
        closeSpotlight();
        openApp(item.app, { filter: item.filter, country: item.country });
      });
      spotlightResults.appendChild(btn);
    });
  }

  function openSpotlight() {
    if (!spotlightModal) return;
    spotlightModal.classList.add('open');
    spotlightModal.setAttribute('aria-hidden', 'false');
    renderSpotlight(spotlightInput ? spotlightInput.value : '');
    if (spotlightInput) setTimeout(function () { spotlightInput.focus(); }, 40);
  }

  function closeSpotlight() {
    if (!spotlightModal) return;
    spotlightModal.classList.remove('open');
    spotlightModal.setAttribute('aria-hidden', 'true');
  }

  var homeSpotlightBtn = document.getElementById('homeSpotlightBtn');
  if (homeSpotlightBtn) homeSpotlightBtn.addEventListener('click', openSpotlight);

  if (spotlightInput) {
    spotlightInput.addEventListener('input', function () {
      renderSpotlight(spotlightInput.value);
    });
  }
  if (spotlightModal) {
    spotlightModal.addEventListener('click', function (e) {
      if (e.target === spotlightModal) closeSpotlight();
    });
  }

  /* ---- Global Keyboard & Outside Clicks ---- */
  document.addEventListener('click', function (e) {
    if (controlCenter && controlCenter.classList.contains('open')) {
      if (!controlCenter.contains(e.target) && (!ccBtn || !ccBtn.contains(e.target))) {
        setControlCenter(false);
      }
    }
    if (dynamicIsland && dynamicIsland.classList.contains('expanded')) {
      if (!dynamicIsland.contains(e.target)) {
        dynamicIsland.classList.remove('expanded');
        dynamicIsland.setAttribute('aria-expanded', 'false');
      }
    }
  });

  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      unlockDevice();
      if (spotlightModal && spotlightModal.classList.contains('open')) closeSpotlight();
      else openSpotlight();
      return;
    }
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
      e.preventDefault();
      unlockDevice();
      openSpotlight();
      return;
    }
    if (e.key === 'Escape') {
      if (spotlightModal && spotlightModal.classList.contains('open')) closeSpotlight();
      else if (controlCenter && controlCenter.classList.contains('open')) setControlCenter(false);
      else if (dynamicIsland && dynamicIsland.classList.contains('expanded')) {
        dynamicIsland.classList.remove('expanded');
        dynamicIsland.setAttribute('aria-expanded', 'false');
      } else if (activeApp) closeApp();
    }
  });

  /* ---- App 1: Services App Store ---- */
  function applyServiceFilter(cat) {
    document.querySelectorAll('[data-sfilter]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-sfilter') === cat);
    });
    document.querySelectorAll('.store-card').forEach(function (card) {
      var cats = card.getAttribute('data-category') || '';
      var show = cat === 'all' || cats.indexOf(cat) !== -1;
      card.classList.toggle('is-hidden', !show);
    });
  }

  document.querySelectorAll('[data-sfilter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyServiceFilter(btn.getAttribute('data-sfilter'));
    });
  });

  document.querySelectorAll('[data-inquire-service]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var srv = btn.getAttribute('data-inquire-service');
      prefillBooking({ engagement: 'Single Service (Standalone)', services: srv });
      openApp('booking');
    });
  });

  /* ---- App 2: Growth Planner ---- */
  var plannerState = {
    stage: 'Expanding Internationally',
    countries: ['UAE & GCC (Dubai / Saudi / Qatar)'],
    services: ['Business Registration & Compliance', 'International SEO & Digital Growth'],
    urgency: 'Within 30 days',
    currency: 'USD'
  };

  function setWizardStep(stepNum) {
    document.querySelectorAll('[data-wstep]').forEach(function (pill) {
      pill.classList.toggle('active', parseInt(pill.getAttribute('data-wstep'), 10) === stepNum);
    });
    document.querySelectorAll('.wizard-pane').forEach(function (pane) {
      pane.classList.toggle('active', parseInt(pane.getAttribute('data-pane'), 10) === stepNum);
    });
  }

  document.querySelectorAll('[data-wstep]').forEach(function (pill) {
    pill.addEventListener('click', function () {
      setWizardStep(parseInt(pill.getAttribute('data-wstep'), 10));
    });
  });

  document.querySelectorAll('[data-wnext]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = parseInt(btn.getAttribute('data-wnext'), 10);
      if (next === 5) generateRoadmap();
      else setWizardStep(next);
    });
  });

  document.querySelectorAll('[data-wprev]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setWizardStep(parseInt(btn.getAttribute('data-wprev'), 10));
    });
  });

  document.querySelectorAll('.w-option[data-single]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-single');
      var val = btn.getAttribute('data-val');
      plannerState[key] = val;
      document.querySelectorAll('.w-option[data-single="' + key + '"]').forEach(function (sib) {
        sib.classList.toggle('selected', sib === btn);
      });
    });
  });

  document.querySelectorAll('.w-option[data-multi]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-multi');
      var val = btn.getAttribute('data-val');
      var arr = plannerState[key];
      var idx = arr.indexOf(val);
      if (idx === -1) arr.push(val);
      else if (arr.length > 1) arr.splice(idx, 1);
      btn.classList.toggle('selected', arr.indexOf(val) !== -1);
    });
  });

  document.querySelectorAll('.curr-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      plannerState.currency = btn.getAttribute('data-curr');
      document.querySelectorAll('.curr-btn').forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      var resEl = document.getElementById('blueprintResult');
      if (resEl && resEl.style.display === 'block') generateRoadmap();
    });
  });

  function computeFallbackRoadmap(payload) {
    var currencies = {
      USD: { symbol: '$', rate: 1, roundTo: 50 },
      GBP: { symbol: '£', rate: 0.79, roundTo: 50 },
      EUR: { symbol: '€', rate: 0.92, roundTo: 50 },
      AED: { symbol: 'AED ', rate: 3.67, roundTo: 100 },
      SGD: { symbol: 'S$', rate: 1.35, roundTo: 50 },
      AUD: { symbol: 'A$', rate: 1.54, roundTo: 50 },
      INR: { symbol: '₹', rate: 84, roundTo: 1000 }
    };
    var rates = {
      'Business Registration & Compliance': [650, 1600],
      'International SEO & Digital Growth': [950, 2400],
      'Manpower & Staffing Solutions': [800, 2200],
      'Domestic & Overseas Placement Services': [1100, 2800],
      'Brand & Sales Growth': [900, 2200],
      'International B2B Lead Generation': [850, 2100],
      'Export & International Trade': [950, 2500],
      'Business Strategy & Market Entry': [750, 1900],
      'Operations & Supply Chain Management': [900, 2400],
      'Data & AI-Ready Operations': [600, 1600]
    };
    var cfg = currencies[payload.currency] || currencies.USD;
    var minUsd = 0, maxUsd = 0;
    payload.services.forEach(function (s) {
      var p = rates[s] || [800, 2000];
      minUsd += p[0]; maxUsd += p[1];
    });
    var mult = 1 + Math.min(0.4, Math.max(0, payload.countries.length - 1) * 0.1);
    var savings = payload.services.length >= 4 ? 20 : payload.services.length >= 2 ? 12 : 0;
    var disc = 1 - savings / 100;
    var minVal = Math.max(cfg.roundTo, Math.round((minUsd * mult * disc * cfg.rate) / cfg.roundTo) * cfg.roundTo);
    var maxVal = Math.max(cfg.roundTo, Math.round((maxUsd * mult * disc * cfg.rate) / cfg.roundTo) * cfg.roundTo);
    var model = payload.services.length === 1 ? 'Single Service (Standalone)' : payload.services.length >= 6 ? 'Enterprise Full-Lifecycle Package' : payload.services.length >= 2 ? 'Scale / Launch Bundle' : 'Custom Bundle';
    var weeks = payload.services.length === 1 ? 3 : payload.services.length <= 3 ? 6 : 10;
    var cText = payload.countries.join(', ');
    return {
      blueprintId: 'BP-2026-' + Math.floor(1000 + Math.random() * 9000),
      formattedRange: cfg.symbol + minVal.toLocaleString('en-US') + ' – ' + cfg.symbol + maxVal.toLocaleString('en-US'),
      bundleSavingsPercent: savings,
      recommendedModel: model,
      estimatedWeeks: weeks,
      countries: payload.countries,
      services: payload.services,
      timeline: [
        { phase: 'Phase 01 · Diagnostic & Architecture', weeks: 'Week 1', deliverables: 'Audit readiness for ' + cText + ' and lock KPIs across ' + payload.services.length + ' service(s).' },
        { phase: 'Phase 02 · Foundation & Setup', weeks: 'Weeks 1–3', deliverables: 'Execute registrations, brand assets, and technical setup for ' + cText + '.' },
        { phase: 'Phase 03 · Talent & Demand Activation', weeks: 'Weeks 2–' + Math.max(4, weeks - 1), deliverables: 'Deploy staffing/placements, technical SEO, and verified B2B buyer outreach.' },
        { phase: 'Phase 04 · Scale & Compounding ROI', weeks: 'Week ' + weeks + '+', deliverables: 'Weekly scorecard reporting across ' + cText + '.' }
      ]
    };
  }

  function renderBlueprint(data) {
    var box = document.getElementById('blueprintResult');
    if (!box) return;
    activeBlueprintId = data.blueprintId || '';
    box.style.display = 'block';

    var phasesHtml = (data.timeline || []).map(function (t) {
      return '<div class="bp-phase"><small>' + t.phase + ' · ' + t.weeks + '</small><p>' + t.deliverables + '</p></div>';
    }).join('');

    box.innerHTML =
      '<div class="bp-header">' +
        '<div>' +
          '<span class="ios-chip">Blueprint ' + data.blueprintId + '</span>' +
          '<h3 style="margin-top:8px;font-size:20px;">' + data.recommendedModel + '</h3>' +
          '<p style="font-size:13px;color:var(--ink-secondary);margin-top:2px;">Markets: ' + (data.countries || []).join(', ') + ' · ~' + data.estimatedWeeks + ' weeks</p>' +
        '</div>' +
        '<div style="text-align:right;">' +
          '<div class="bp-price tabular">' + data.formattedRange + '</div>' +
          '<div style="font-size:12px;color:var(--ink-secondary);">' + (data.bundleSavingsPercent > 0 ? data.bundleSavingsPercent + '% multi-service bundle savings applied' : 'Standalone scope estimate') + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="bp-timeline">' + phasesHtml + '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:10px;">' +
        '<button type="button" class="ios-btn ios-btn-primary" id="bpReserveBtn">Reserve Slot with Blueprint &rarr;</button>' +
        '<button type="button" class="ios-btn" id="bpResetBtn">Edit Selections</button>' +
      '</div>';

    var reserveBtn = document.getElementById('bpReserveBtn');
    if (reserveBtn) {
      reserveBtn.addEventListener('click', function () {
        prefillBooking({
          country: (data.countries && data.countries[0]) || '',
          engagement: (data.services && data.services.length === 1) ? 'Single Service (Standalone)' : 'Custom Multi-Service Package',
          services: (data.services || []).join(', '),
          message: 'Blueprint ' + data.blueprintId + ' (' + data.recommendedModel + ')\nMarkets: ' + (data.countries || []).join(', ') + '\nEst. Budget: ' + data.formattedRange + '\nStage: ' + plannerState.stage + '\nUrgency: ' + plannerState.urgency
        });
        openApp('booking');
      });
    }

    var resetBtn = document.getElementById('bpResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        setWizardStep(1);
      });
    }

    showIslandToast('Blueprint ' + data.blueprintId, data.formattedRange);
  }

  function generateRoadmap() {
    var box = document.getElementById('blueprintResult');
    if (box) {
      box.style.display = 'block';
      box.innerHTML = '<p style="font-size:13.5px;color:var(--ink-secondary);">Generating live multi-currency roadmap…</p>';
    }

    fetch('/api/roadmap', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(plannerState)
    })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (data) {
        renderBlueprint(data);
      })
      .catch(function () {
        renderBlueprint(computeFallbackRoadmap(plannerState));
      });
  }

  /* ---- App 3: Global Markets & 3D Globe ---- */
  function selectCountryTab(code) {
    document.querySelectorAll('.country-tab').forEach(function (t) {
      var on = t.getAttribute('data-country') === code;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    document.querySelectorAll('.country-panel').forEach(function (p) {
      p.classList.toggle('active', p.getAttribute('data-panel') === code);
    });
  }
  globeSelectCountry = selectCountryTab;

  document.querySelectorAll('.country-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      selectCountryTab(tab.getAttribute('data-country'));
    });
  });

  document.querySelectorAll('[data-market-cta]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      prefillBooking({
        country: btn.getAttribute('data-market-cta'),
        engagement: 'All-in-One Package'
      });
      openApp('booking');
    });
  });

  function mountGlobe() {
    var canvas = document.getElementById('iosGlobeCanvas');
    if (!canvas || !canvas.getContext) return;
    globeMounted = true;
    var ctx = canvas.getContext('2d');
    var size = 280;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var hubs = [
      { id: 'in', name: 'Tiruppur HQ', lat: 11.1, lon: 77.3, hq: true },
      { id: 'uae', name: 'Dubai', lat: 25.2, lon: 55.3 },
      { id: 'uk', name: 'London', lat: 51.5, lon: -0.1 },
      { id: 'usa', name: 'New York', lat: 40.7, lon: -74.0 },
      { id: 'eu', name: 'Berlin', lat: 52.5, lon: 13.4 },
      { id: 'sg', name: 'Singapore', lat: 1.35, lon: 103.8 },
      { id: 'au', name: 'Sydney', lat: -33.8, lon: 151.2 }
    ];

    var rotY = -0.9;
    var rotX = 0.24;
    var dragging = false;
    var lastX = 0, lastY = 0;
    var screenHubs = [];

    function toVec(lat, lon) {
      var phi = (90 - lat) * Math.PI / 180;
      var theta = (lon + 180) * Math.PI / 180;
      return [
        -Math.sin(phi) * Math.cos(theta),
        Math.cos(phi),
        Math.sin(phi) * Math.sin(theta)
      ];
    }

    function rotatePt(v) {
      var x = v[0], y = v[1], z = v[2];
      var cy = Math.cos(rotY), sy = Math.sin(rotY);
      var x1 = x * cy - z * sy;
      var z1 = x * sy + z * cy;
      var cx = Math.cos(rotX), sx = Math.sin(rotX);
      var y2 = y * cx - z1 * sx;
      var z2 = y * sx + z1 * cx;
      return [x1, y2, z2];
    }

    function draw() {
      ctx.clearRect(0, 0, size, size);
      var cx = size / 2, cy = size / 2, r = 104;

      // Sphere base
      var grad = ctx.createRadialGradient(cx - 34, cy - 34, 18, cx, cy, r);
      grad.addColorStop(0, 'rgba(56, 189, 248, 0.34)');
      grad.addColorStop(0.65, 'rgba(10, 132, 255, 0.14)');
      grad.addColorStop(1, 'rgba(15, 23, 42, 0.4)');
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(100, 210, 255, 0.4)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Latitude / Longitude rings
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.11)';
      ctx.lineWidth = 0.8;
      for (var lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        for (var lon = -180; lon <= 180; lon += 12) {
          var pt = rotatePt(toVec(lat, lon));
          var sx = cx + pt[0] * r;
          var sy = cy - pt[1] * r;
          if (lon === -180) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }
      for (var ln = -150; ln <= 180; ln += 45) {
        ctx.beginPath();
        for (var lt = -85; lt <= 85; lt += 10) {
          var p2 = rotatePt(toVec(lt, ln));
          var sx2 = cx + p2[0] * r;
          var sy2 = cy - p2[1] * r;
          if (lt === -85) ctx.moveTo(sx2, sy2);
          else ctx.lineTo(sx2, sy2);
        }
        ctx.stroke();
      }

      // Arcs from Tiruppur HQ
      var hqPt = rotatePt(toVec(hubs[0].lat, hubs[0].lon));
      var hqX = cx + hqPt[0] * r;
      var hqY = cy - hqPt[1] * r;

      screenHubs = [];
      hubs.forEach(function (hub) {
        var pt = rotatePt(toVec(hub.lat, hub.lon));
        var sx = cx + pt[0] * r;
        var sy = cy - pt[1] * r;
        var front = pt[2] > -0.15;
        screenHubs.push({ hub: hub, x: sx, y: sy, front: front });

        if (!hub.hq && front && hqPt[2] > -0.3) {
          ctx.beginPath();
          ctx.moveTo(hqX, hqY);
          ctx.quadraticCurveTo((hqX + sx) / 2, (hqY + sy) / 2 - 22, sx, sy);
          ctx.strokeStyle = 'rgba(48, 209, 88, 0.65)';
          ctx.lineWidth = 1.3;
          ctx.stroke();
        }
      });

      screenHubs.forEach(function (item) {
        ctx.beginPath();
        ctx.arc(item.x, item.y, item.hub.hq ? 5.5 : 4, 0, Math.PI * 2);
        ctx.fillStyle = item.hub.hq ? '#30d158' : (item.front ? '#64d2ff' : 'rgba(100,210,255,0.28)');
        ctx.fill();
        if (item.front) {
          ctx.font = '600 10.5px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillStyle = '#f8fafc';
          ctx.fillText(item.hub.name, item.x + 7, item.y + 3);
        }
      });

      if (!dragging && root.getAttribute('data-motion') !== 'reduced') {
        rotY += 0.004;
      }
      requestAnimationFrame(draw);
    }

    canvas.addEventListener('pointerdown', function (e) {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    });
    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      rotY += (e.clientX - lastX) * 0.008;
      rotX = Math.max(-0.9, Math.min(0.9, rotX + (e.clientY - lastY) * 0.006));
      lastX = e.clientX;
      lastY = e.clientY;
    });
    window.addEventListener('pointerup', function () { dragging = false; });
    canvas.addEventListener('click', function (e) {
      var rect = canvas.getBoundingClientRect();
      var scaleX = rect.width ? (size / rect.width) : 1;
      var scaleY = rect.height ? (size / rect.height) : 1;
      var x = (e.clientX - rect.left) * scaleX;
      var y = (e.clientY - rect.top) * scaleY;
      for (var i = 0; i < screenHubs.length; i++) {
        var h = screenHubs[i];
        if (Math.hypot(h.x - x, h.y - y) < 20) {
          selectCountryTab(h.hub.id);
          break;
        }
      }
    });

    draw();
  }

  /* ---- App 4: Packages Wallet & Custom Builder ---- */
  document.querySelectorAll('[data-pkg-mode]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var mode = btn.getAttribute('data-pkg-mode');
      document.querySelectorAll('[data-pkg-mode]').forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      var presets = document.getElementById('walletPresetsView');
      var builder = document.getElementById('walletBuilderView');
      if (presets) presets.style.display = mode === 'packages' ? 'grid' : 'none';
      if (builder) builder.style.display = mode === 'builder' ? 'block' : 'none';
    });
  });

  document.querySelectorAll('[data-select-package]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      prefillBooking({
        engagement: 'All-in-One Package',
        services: btn.getAttribute('data-select-package')
      });
      openApp('booking');
    });
  });

  function updateBuilderSummary() {
    var selected = [];
    document.querySelectorAll('#builderPills .service-pill.selected').forEach(function (p) {
      selected.push(p.getAttribute('data-service'));
    });
    var countrySel = document.getElementById('builderCountry');
    var country = countrySel ? countrySel.value : 'UAE & GCC (Dubai / Saudi / Qatar)';
    var titleEl = document.getElementById('builderSummaryTitle');
    var descEl = document.getElementById('builderSummaryDesc');
    if (titleEl) {
      titleEl.textContent = selected.length === 1 ? 'Standalone Service (1 Service)' : 'Custom Package (' + selected.length + ' Services)';
    }
    if (descEl) {
      descEl.textContent = 'Target market: ' + country + ' · ' + (selected.length ? selected.join(', ') : 'Pick at least 1 service');
    }
  }

  document.querySelectorAll('#builderPills .service-pill').forEach(function (pill) {
    pill.addEventListener('click', function () {
      pill.classList.toggle('selected');
      updateBuilderSummary();
    });
  });

  var builderCountry = document.getElementById('builderCountry');
  if (builderCountry) builderCountry.addEventListener('change', updateBuilderSummary);

  var builderApplyBtn = document.getElementById('builderApplyBtn');
  if (builderApplyBtn) {
    builderApplyBtn.addEventListener('click', function () {
      var selected = [];
      document.querySelectorAll('#builderPills .service-pill.selected').forEach(function (p) {
        selected.push(p.getAttribute('data-service'));
      });
      if (!selected.length) selected.push('Business Registration & Compliance');
      prefillBooking({
        country: builderCountry ? builderCountry.value : 'UAE & GCC (Dubai / Saudi / Qatar)',
        engagement: selected.length === 1 ? 'Single Service (Standalone)' : 'Custom Multi-Service Package',
        services: selected.join(', ')
      });
      openApp('booking');
    });
  }

  /* ---- App 5: Lifecycle ---- */
  function setLifecycleStage(stageId) {
    var data = STAGES[stageId];
    if (!data) return;
    document.querySelectorAll('.stage-btn').forEach(function (b) {
      var on = b.getAttribute('data-stage') === String(stageId);
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var detail = document.getElementById('lifecycleDetail');
    if (!detail) return;
    var chips = data.chips.map(function (c) { return '<span class="ios-chip">' + c + '</span>'; }).join('');
    var bullets = data.bullets.map(function (li) { return '<li>' + li + '</li>'; }).join('');
    detail.innerHTML =
      '<h3 style="font-size:19px;margin-bottom:8px;">' + data.title + '</h3>' +
      '<p style="font-size:14px;line-height:1.55;color:var(--ink-secondary);margin-bottom:12px;">' + data.desc + '</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;">' + chips + '</div>' +
      '<div style="font-size:12px;font-weight:700;color:var(--ios-blue);margin-bottom:8px;">Timeline: ' + data.timeline + '</div>' +
      '<ul class="wallet-list">' + bullets + '</ul>' +
      '<div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:8px;">' +
        '<a class="ios-btn ios-btn-primary ios-btn-sm" href="' + data.href + '">' + data.btn + ' &rarr;</a>' +
        '<button type="button" class="ios-btn ios-btn-sm" id="lcQuickBookBtn">Book Stage ' + stageId + ' Call</button>' +
      '</div>';

    var qBtn = document.getElementById('lcQuickBookBtn');
    if (qBtn) {
      qBtn.addEventListener('click', function () {
        prefillBooking({ services: data.title });
        openApp('booking');
      });
    }
  }

  document.querySelectorAll('.stage-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setLifecycleStage(btn.getAttribute('data-stage'));
    });
  });

  /* ---- App 6: Book Call / Inquiry Studio ---- */
  function prefillBooking(opts) {
    if (!opts) return;
    var cEl = document.getElementById('cf-country');
    var eEl = document.getElementById('cf-engagement');
    var sEl = document.getElementById('cf-services');
    var mEl = document.getElementById('cf-message');
    if (opts.country && cEl) {
      for (var i = 0; i < cEl.options.length; i++) {
        if (cEl.options[i].value === opts.country) { cEl.selectedIndex = i; break; }
      }
    }
    if (opts.engagement && eEl) {
      for (var j = 0; j < eEl.options.length; j++) {
        if (eEl.options[j].value === opts.engagement) { eEl.selectedIndex = j; break; }
      }
    }
    if (opts.services && sEl) sEl.value = opts.services;
    if (opts.message && mEl && !mEl.value.trim()) mEl.value = opts.message;
  }

  function renderBookingSlots(days) {
    var dayRow = document.getElementById('slotDayRow');
    var timeRow = document.getElementById('slotTimeRow');
    if (!dayRow || !timeRow || !days || !days.length) return;

    function drawTimes(dayIndex) {
      var day = days[dayIndex];
      timeRow.innerHTML = '';
      day.slots.forEach(function (iso) {
        var d = new Date(iso);
        var label = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'slot-pill' + (selectedSlotIso === iso ? ' active' : '');
        btn.textContent = label;
        btn.addEventListener('click', function () {
          selectedSlotIso = selectedSlotIso === iso ? '' : iso;
          timeRow.querySelectorAll('.slot-pill').forEach(function (p) {
            p.classList.toggle('active', p === btn && selectedSlotIso === iso);
          });
        });
        timeRow.appendChild(btn);
      });
    }

    dayRow.innerHTML = '';
    days.forEach(function (day, idx) {
      var d = new Date(day.dateUtc + 'T12:00:00Z');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slot-pill' + (idx === 0 ? ' active' : '');
      btn.textContent = d.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
      btn.addEventListener('click', function () {
        dayRow.querySelectorAll('.slot-pill').forEach(function (p) { p.classList.remove('active'); });
        btn.classList.add('active');
        drawTimes(idx);
      });
      dayRow.appendChild(btn);
    });
    drawTimes(0);
  }

  function loadInquiryAvailability() {
    var statusEl = document.getElementById('deskStatusText');
    var tzEl = document.getElementById('deskTimezoneText');
    var visitorTz = '';
    try { visitorTz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local'; } catch (e) { visitorTz = 'Local'; }
    if (tzEl) tzEl.textContent = 'Times shown in ' + visitorTz;

    fetch('/api/inquiry')
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (data) {
        if (statusEl) {
          statusEl.textContent = (data.isDeskOpen ? '● Tiruppur HQ Online' : '○ Async Desk Active') + ' · ' + data.hqTimeIst + ' (' + data.deskHours + ')';
        }
        if (data.days && data.days.length) renderBookingSlots(data.days);
      })
      .catch(function () {
        if (statusEl) statusEl.textContent = '● Tiruppur HQ Desk · Mon–Sat 09:00–21:00 IST';
        var now = new Date();
        var fallbackDays = [];
        for (var off = 1; off <= 4; off++) {
          var base = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + off));
          if (base.getUTCDay() === 0) continue;
          var dateUtc = base.toISOString().slice(0, 10);
          fallbackDays.push({
            dateUtc: dateUtc,
            slots: [
              dateUtc + 'T05:00:00.000Z',
              dateUtc + 'T09:00:00.000Z',
              dateUtc + 'T12:00:00.000Z',
              dateUtc + 'T14:30:00.000Z'
            ]
          });
        }
        renderBookingSlots(fallbackDays);
      });
  }
  loadInquiryAvailability();

  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var notice = document.getElementById('formNotice');
      var confirmCard = document.getElementById('inquiryConfirmCard');
      var submitBtn = document.getElementById('cfSubmitBtn');
      var payload = {
        name: (document.getElementById('cf-name').value || '').trim(),
        email: (document.getElementById('cf-email').value || '').trim(),
        company: (document.getElementById('cf-company').value || '').trim(),
        country: document.getElementById('cf-country').value,
        engagement: document.getElementById('cf-engagement').value,
        services: (document.getElementById('cf-services').value || '').trim(),
        message: (document.getElementById('cf-message').value || '').trim(),
        slotIso: selectedSlotIso,
        blueprintId: activeBlueprintId,
        visitorTimezone: (Intl.DateTimeFormat && Intl.DateTimeFormat().resolvedOptions().timeZone) || 'UTC'
      };

      if (!payload.name || !payload.email || !payload.message) {
        if (notice) {
          notice.className = 'form-notice show error';
          notice.textContent = 'Please fill in your name, email address, and project brief.';
        }
        return;
      }

      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Submitting…'; }

      function renderConfirmation(res) {
        if (notice) {
          notice.className = 'form-notice show ok';
          notice.textContent = res.summary;
        }
        if (confirmCard) {
          confirmCard.style.display = 'block';
          confirmCard.innerHTML =
            '<div style="font-size:12px;font-weight:700;color:var(--ios-green);margin-bottom:4px;">Confirmed · Ref ' + res.referenceId + '</div>' +
            '<p style="font-size:13.5px;color:var(--ink-secondary);margin-bottom:12px;">' + res.summary + '</p>' +
            '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
              '<a class="ios-btn ios-btn-green ios-btn-sm" href="' + res.whatsappUrl + '" target="_blank" rel="noopener">Open in WhatsApp &rarr;</a>' +
              (res.icsContent ? '<button type="button" class="ios-btn ios-btn-sm" id="downloadIcsBtn">Download .ics Calendar Invite</button>' : '') +
            '</div>';

          var dlBtn = document.getElementById('downloadIcsBtn');
          if (dlBtn && res.icsContent) {
            dlBtn.addEventListener('click', function () {
              var blob = new Blob([res.icsContent], { type: 'text/calendar;charset=utf-8' });
              var url = URL.createObjectURL(blob);
              var a = document.createElement('a');
              a.href = url;
              a.download = res.referenceId + '.ics';
              a.click();
              URL.revokeObjectURL(url);
            });
          }
        }
        showIslandToast('Brief Logged · ' + res.referenceId, payload.country);
      }

      fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(renderConfirmation)
        .catch(function () {
          var ref = 'RR-2026-' + Math.floor(1000 + Math.random() * 9000);
          var waText = 'Hello Richie&Richie Agency (Ref: ' + ref + ')\nName: ' + payload.name + '\nEmail: ' + payload.email + '\nMarket: ' + payload.country + '\nServices: ' + (payload.services || payload.engagement) + '\n\n' + payload.message;
          renderConfirmation({
            ok: true,
            referenceId: ref,
            summary: 'Brief prepared (' + ref + ') for ' + payload.country + '. Send directly via WhatsApp or email.',
            whatsappUrl: 'https://wa.me/919944958020?text=' + encodeURIComponent(waText)
          });
        })
        .finally(function () {
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'Submit Brief & Lock Slot →'; }
        });
    });
  }

  var copyBriefBtn = document.getElementById('copyBriefBtn');
  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', function () {
      var text = [
        'Richie&Richie Agency — Project Brief',
        'Name: ' + (document.getElementById('cf-name').value || ''),
        'Email: ' + (document.getElementById('cf-email').value || ''),
        'Market: ' + document.getElementById('cf-country').value,
        'Engagement: ' + document.getElementById('cf-engagement').value,
        'Services: ' + (document.getElementById('cf-services').value || ''),
        'Brief: ' + (document.getElementById('cf-message').value || '')
      ].join('\n');
      if (navigator.clipboard) navigator.clipboard.writeText(text).catch(function () {});
      showIslandToast('Brief Copied', 'Ready to paste into email or WhatsApp');
    });
  }

  /* ---- App 7: iMessage Concierge ---- */
  var imsgThread = document.getElementById('imsgThread');
  var imsgInput = document.getElementById('imsgInput');
  var imsgForm = document.getElementById('imsgForm');

  function appendImsgBubble(role, text, actions) {
    if (!imsgThread) return;
    var b = document.createElement('div');
    b.className = 'imsg-bubble ' + (role === 'user' ? 'user' : 'bot');
    b.textContent = text;
    imsgThread.appendChild(b);

    if (actions && actions.length) {
      var row = document.createElement('div');
      row.className = 'imsg-actions-row';
      actions.forEach(function (act) {
        var chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'ios-btn ios-btn-sm';
        chip.textContent = act.label;
        chip.addEventListener('click', function () {
          if (act.type === 'wizard') openApp('planner');
          else if (act.type === 'book') openApp('booking');
          else if (act.type === 'link') window.location.href = act.value;
          else if (act.type === 'whatsapp') window.open(act.value, '_blank', 'noopener');
        });
        row.appendChild(chip);
      });
      imsgThread.appendChild(row);
    }

    var body = document.getElementById('appScrollBody');
    if (body) body.scrollTop = body.scrollHeight;
  }

  function sendConciergeMessage(text) {
    var msg = (text || '').trim();
    if (!msg) return;
    appendImsgBubble('user', msg);
    chatHistory.push({ role: 'user', content: msg });

    var typing = document.createElement('div');
    typing.className = 'imsg-bubble bot';
    typing.textContent = '•••';
    if (imsgThread) imsgThread.appendChild(typing);

    fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: msg, history: chatHistory, currentPage: '/' })
    })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (data) {
        if (typing.parentNode) typing.parentNode.removeChild(typing);
        chatHistory.push({ role: 'assistant', content: data.reply });
        appendImsgBubble('bot', data.reply, data.suggestedActions);
      })
      .catch(function () {
        if (typing.parentNode) typing.parentNode.removeChild(typing);
        var reply = 'You can engage any of our 10 services standalone or bundle them for 12%–20% savings across UAE, UK, USA, Europe, Singapore, Australia, and India. Open the Growth Planner for an instant multi-currency quote or pick a live call slot.';
        appendImsgBubble('bot', reply, [
          { label: 'Open Growth Planner', type: 'wizard', value: '#diagnostic' },
          { label: 'Book Live Time Slot', type: 'book', value: '#contact' }
        ]);
      });
  }

  if (imsgForm) {
    imsgForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = imsgInput ? imsgInput.value : '';
      if (imsgInput) imsgInput.value = '';
      sendConciergeMessage(val);
    });
  }

  document.querySelectorAll('[data-quick-chat]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      sendConciergeMessage(btn.getAttribute('data-quick-chat'));
    });
  });

  /* ---- Mobile Widget Stack Pagination Dots ---- */
  var widgetsRow = document.getElementById('widgetsRow');
  var widgetDots = document.querySelectorAll('[data-widget-dot]');
  if (widgetsRow && widgetDots.length) {
    function syncWidgetDots() {
      var cards = widgetsRow.querySelectorAll('.ios-widget');
      if (!cards.length) return;
      var center = widgetsRow.scrollLeft + widgetsRow.clientWidth / 2;
      var bestIdx = 0;
      var bestDist = Infinity;
      cards.forEach(function (card, idx) {
        var cardCenter = card.offsetLeft + card.offsetWidth / 2;
        var dist = Math.abs(cardCenter - center);
        if (dist < bestDist) { bestDist = dist; bestIdx = idx; }
      });
      widgetDots.forEach(function (dot, idx) {
        dot.classList.toggle('active', idx === bestIdx);
      });
    }

    widgetsRow.addEventListener('scroll', function () {
      requestAnimationFrame(syncWidgetDots);
    }, { passive: true });

    widgetDots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var idx = parseInt(dot.getAttribute('data-widget-dot'), 10);
        var cards = widgetsRow.querySelectorAll('.ios-widget');
        if (cards[idx]) {
          cards[idx].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      });
    });
  }

  /* ---- Pointer-Reactive Specular Sheen (MacBook / Desktop) ---- */
  if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.ios-widget, .store-card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  /* ---- Apple-Style Power-On Boot Screen ---- */
  var bootScreen = document.getElementById('bootScreen');
  var bootProgressFill = document.getElementById('bootProgressFill');
  var bootTimers = [];

  function finishBoot() {
    bootTimers.forEach(function (t) { clearTimeout(t); });
    bootTimers = [];
    if (bootProgressFill) bootProgressFill.style.width = '100%';
    if (bootScreen) {
      bootScreen.classList.add('done');
      bootScreen.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.add('boot-ready');
  }

  function runBootSequence(forceReplay) {
    if (!bootScreen) {
      document.body.classList.add('boot-ready');
      return;
    }
    var reducedMotion = root.getAttribute('data-motion') === 'reduced' ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    if (!forceReplay && window.location.hash && HASH_MAP[window.location.hash.toLowerCase()]) {
      finishBoot();
      return;
    }

    bootTimers.forEach(function (t) { clearTimeout(t); });
    bootTimers = [];
    document.body.classList.remove('boot-ready');
    bootScreen.classList.remove('done');
    bootScreen.setAttribute('aria-hidden', 'false');
    if (bootProgressFill) bootProgressFill.style.width = '8%';

    if (reducedMotion) {
      bootTimers.push(setTimeout(finishBoot, 300));
      return;
    }

    bootTimers.push(setTimeout(function () { if (bootProgressFill) bootProgressFill.style.width = '38%'; }, 220));
    bootTimers.push(setTimeout(function () { if (bootProgressFill) bootProgressFill.style.width = '76%'; }, 900));
    bootTimers.push(setTimeout(function () { if (bootProgressFill) bootProgressFill.style.width = '100%'; }, 1550));
    bootTimers.push(setTimeout(finishBoot, 2050));
  }

  if (bootScreen) {
    bootScreen.addEventListener('click', finishBoot);
    document.addEventListener('keydown', function (e) {
      if (!bootScreen.classList.contains('done') && e.key !== 'Tab') finishBoot();
    });
  }

  var ccReplayBootBtn = document.getElementById('ccReplayBootBtn');
  if (ccReplayBootBtn) {
    ccReplayBootBtn.addEventListener('click', function () {
      setControlCenter(false);
      closeApp();
      lockDevice();
      runBootSequence(true);
    });
  }

  /* ---- Initial Session / Hash Routing ---- */
  function handleHash() {
    var h = (window.location.hash || '').toLowerCase();
    if (HASH_MAP[h]) {
      openApp(HASH_MAP[h], { scrollToFaq: h === '#faq' });
      return true;
    }
    return false;
  }

  window.addEventListener('hashchange', handleHash);

  var hadHash = handleHash();
  try {
    if (!hadHash && sessionStorage.getItem('rr_ios_unlocked') === '1') {
      unlockDevice();
    }
  } catch (e) {}
  runBootSequence(false);
})();


/* Vercel Web Analytics — Automatic WhatsApp, Whop & Form Conversion Tracking */
(function () {
  document.addEventListener('click', function (e) {
    var link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!link || typeof window.va !== 'function') return;
    var href = link.getAttribute('href') || '';
    if (href.indexOf('wa.me') !== -1 || href.indexOf('api.whatsapp.com') !== -1) {
      window.va('event', {
        name: 'whatsapp_click',
        data: { page: window.location.pathname, label: (link.textContent || '').trim().slice(0, 60) }
      });
    } else if (href.indexOf('whop.com/checkout') !== -1) {
      window.va('event', {
        name: 'whop_checkout_click',
        data: { page: window.location.pathname }
      });
    }
  });
  document.addEventListener('submit', function (e) {
    if (typeof window.va !== 'function') return;
    var form = e.target;
    window.va('event', {
      name: 'form_submit',
      data: { page: window.location.pathname, formId: (form && form.id) || 'unknown' }
    });
  });
})();
