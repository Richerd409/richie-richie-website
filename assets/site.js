(function () {
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Scroll progress & sticky header ---- */
  var progressBar = document.getElementById('scrollProgress');
  var siteHeader = document.getElementById('siteHeader');
  var ticking = false;

  function updateScrollUI() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', y > 24);
    }
    if (progressBar) {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0;
      progressBar.style.width = pct.toFixed(2) + '%';
    }
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });
  updateScrollUI();

  /* ---- Desktop Services dropdown ---- */
  var dropdown = document.getElementById('servicesDropdown');
  var dropdownBtn = document.getElementById('servicesDropdownBtn');
  if (dropdown && dropdownBtn) {
    function setDropdown(open) {
      dropdown.classList.toggle('open', open);
      dropdownBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    dropdownBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      setDropdown(!dropdown.classList.contains('open'));
    });
    document.addEventListener('click', function (e) {
      if (!dropdown.contains(e.target)) setDropdown(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setDropdown(false);
    });
  }

  /* ---- Mobile drawer ---- */
  var menuToggle = document.getElementById('menuToggle');
  var mobileDrawer = document.getElementById('mobileDrawer');
  if (menuToggle && mobileDrawer) {
    function setMobileMenu(open) {
      mobileDrawer.classList.toggle('open', open);
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    }
    menuToggle.addEventListener('click', function () {
      setMobileMenu(!mobileDrawer.classList.contains('open'));
    });
    mobileDrawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMobileMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMobileMenu(false);
    });
  }

  /* ---- Scroll reveals ---- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if (reduced || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach(function (el) { revealIO.observe(el); });
  }

  /* ---- Animated counters ---- */
  var countEls = document.querySelectorAll('[data-count]');
  if (countEls.length) {
    if (reduced || !('IntersectionObserver' in window)) {
      countEls.forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
    } else {
      var countIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          countIO.unobserve(entry.target);
          var el = entry.target;
          var target = parseInt(el.getAttribute('data-count'), 10);
          var start = null;
          function step(ts) {
            if (!start) start = ts;
            var p = Math.min((ts - start) / 1100, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased);
            if (p < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        });
      }, { threshold: 0.4 });
      countEls.forEach(function (el) { countIO.observe(el); });
    }
  }

  /* ---- Global Network Hero Canvas ---- */
  var canvas = document.getElementById('heroCanvas');
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var hubs = [
      { label: 'USA · New York', x: 0.18, y: 0.34 },
      { label: 'UK · London', x: 0.42, y: 0.24 },
      { label: 'Germany · Berlin', x: 0.50, y: 0.28 },
      { label: 'Sweden · Stockholm', x: 0.53, y: 0.17 },
      { label: 'UAE · Dubai', x: 0.62, y: 0.46 },
      { label: 'India · Tiruppur HQ', x: 0.72, y: 0.55, primary: true },
      { label: 'Singapore', x: 0.82, y: 0.63 },
      { label: 'Australia · Sydney', x: 0.90, y: 0.79 }
    ];
    var routes = [
      [5, 4], [5, 1], [5, 0], [5, 2], [5, 3], [5, 6], [5, 7],
      [4, 1], [1, 0], [6, 7]
    ];
    var pulses = routes.map(function (r, idx) {
      return { from: hubs[r[0]], to: hubs[r[1]], t: (idx * 0.17) % 1, speed: 0.0028 + (idx % 3) * 0.0008 };
    });

    var cw = 0, ch = 0, dpr = 1, rafId = null, heroInView = true;

    function resizeCanvas() {
      var rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = rect.width;
      ch = rect.height;
      canvas.width = Math.max(1, Math.floor(cw * dpr));
      canvas.height = Math.max(1, Math.floor(ch * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawNetwork(animate) {
      if (!cw || !ch) return;
      ctx.clearRect(0, 0, cw, ch);

      // Subtle arcs
      routes.forEach(function (r) {
        var a = hubs[r[0]], b = hubs[r[1]];
        var ax = a.x * cw, ay = a.y * ch;
        var bx = b.x * cw, by = b.y * ch;
        var mx = (ax + bx) / 2;
        var my = Math.min(ay, by) - Math.abs(bx - ax) * 0.14;

        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.quadraticCurveTo(mx, my, bx, by);
        ctx.strokeStyle = 'rgba(223, 178, 76, 0.14)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Traveling pulses
      if (animate) {
        pulses.forEach(function (p) {
          p.t = (p.t + p.speed) % 1;
          var ax = p.from.x * cw, ay = p.from.y * ch;
          var bx = p.to.x * cw, by = p.to.y * ch;
          var mx = (ax + bx) / 2;
          var my = Math.min(ay, by) - Math.abs(bx - ax) * 0.14;
          var u = 1 - p.t;
          var px = u * u * ax + 2 * u * p.t * mx + p.t * p.t * bx;
          var py = u * u * ay + 2 * u * p.t * my + p.t * p.t * by;

          ctx.beginPath();
          ctx.arc(px, py, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(212, 92, 67, 0.85)';
          ctx.fill();
        });
      }

      // Nodes & labels
      hubs.forEach(function (h) {
        var hx = h.x * cw, hy = h.y * ch;
        ctx.beginPath();
        ctx.arc(hx, hy, h.primary ? 5 : 3.2, 0, Math.PI * 2);
        ctx.fillStyle = h.primary ? '#d45c43' : '#dfb24c';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(hx, hy, h.primary ? 12 : 8, 0, Math.PI * 2);
        ctx.strokeStyle = h.primary ? 'rgba(212, 92, 67, 0.35)' : 'rgba(223, 178, 76, 0.22)';
        ctx.lineWidth = 1;
        ctx.stroke();

        if (cw >= 720) {
          ctx.font = '10px "Space Grotesk", sans-serif';
          ctx.fillStyle = 'rgba(242, 237, 226, 0.42)';
          ctx.fillText(h.label, hx + 10, hy + 3);
        }
      });
    }

    function frame() {
      if (heroInView && !document.hidden) {
        drawNetwork(true);
        rafId = requestAnimationFrame(frame);
      } else {
        rafId = null;
      }
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    if (reduced) {
      drawNetwork(false);
    } else {
      if ('IntersectionObserver' in window) {
        var cIO = new IntersectionObserver(function (entries) {
          heroInView = entries[0].isIntersecting;
          if (heroInView && !rafId) frame();
        }, { threshold: 0.05 });
        cIO.observe(canvas);
      }
      document.addEventListener('visibilitychange', function () {
        if (!document.hidden && heroInView && !rafId) frame();
      });
      frame();
    }
  }

  /* ---- Lifecycle Stage Switcher ---- */
  var stageButtons = document.querySelectorAll('.stage-btn');
  var lifecycleDetail = document.getElementById('lifecycleDetail');
  if (stageButtons.length && lifecycleDetail) {
    var stagesData = {
      '1': {
        title: 'Stage 01 — Entity Registration & Regulatory Readiness',
        desc: 'Launch compliant legal entities in India, UAE, UK, USA, or Singapore without getting lost in cross-border paperwork. We coordinate incorporation, tax/GST registration, export IEC licenses, and commercial bank readiness.',
        tags: ['India Pvt Ltd / LLP / GST / IEC', 'UAE Dubai & Abu Dhabi Freezone', 'UK Ltd & US LLC', 'Singapore Pte Ltd'],
        meta: 'Timeline: 5–21 business days (jurisdiction-dependent)',
        points: [
          'Entity structure advisory & incorporation coordination',
          'GST, MSME, IEC, and cross-border compliance setup',
          'Available standalone or inside the Launch Package'
        ],
        link: '/services/business-registration',
        linkText: 'Explore Registration Services'
      },
      '2': {
        title: 'Stage 02 — Brand Positioning, Animated Web & Offer Architecture',
        desc: 'Before spending a dollar on traffic or outreach, your digital presence must win instant international buyer trust. We build fast, SEO-architected, professionally animated websites and commercial sales decks.',
        tags: ['International Web Architecture', 'Core Web Vitals & Schema', 'Offer & Pricing Positioning', 'Sales Collateral'],
        meta: 'Timeline: 2–4 weeks',
        points: [
          'Conversion-focused design for US, UK, EU & GCC buyers',
          'Multi-region structured data & clean URL taxonomy',
          'Available standalone or inside Launch & Scale Packages'
        ],
        link: '/services/brand-sales-growth',
        linkText: 'Explore Brand & Sales Growth'
      },
      '3': {
        title: 'Stage 03 — Manpower Staffing & Overseas Placement',
        desc: 'Scale operations with vetted talent. Whether you need factory floor teams in Tiruppur, remote back-office analysts in India, or executive and skilled-trade placements for UAE, Saudi Arabia, UK, and Europe.',
        tags: ['Domestic & Offshore Staffing', 'GCC & Europe Placements', 'Factory & Corporate Roles', 'Screened Shortlists'],
        meta: 'Timeline: 3–14 days for vetted shortlists',
        points: [
          'Pre-screened, reference-checked candidate pipelines',
          'Bulk production staffing + specialized permanent placement',
          'Available standalone or bundled with Operations'
        ],
        link: '/services/placement-services',
        linkText: 'Explore Placement & Staffing'
      },
      '4': {
        title: 'Stage 04 — International SEO & Organic Demand Capture',
        desc: 'Rank for high-intent buyer searches across the USA, UK, UAE, Germany, Scandinavia, Singapore, and Australia. Technical SEO, hreflang setup, authority content, and regional search dominance.',
        tags: ['Technical & Hreflang SEO', 'Country Landing Pages', 'High-Intent Keyword Maps', 'AI Search / Schema Readiness'],
        meta: 'Timeline: Technical fixes week 1 · Compounding growth 60–120 days',
        points: [
          'Multi-country keyword & search-intent engineering',
          'Clean semantic HTML, schema.org graphs & speed audits',
          'Available standalone or inside the Scale Package'
        ],
        link: '/services/seo-digital-growth',
        linkText: 'Explore International SEO'
      },
      '5': {
        title: 'Stage 05 — B2B Lead Generation, Export & Revenue Scale',
        desc: 'Turn operational readiness into signed contracts. Targeted B2B prospect research, decision-maker outreach, export buyer-seller matching, and ongoing data/operations pipelines.',
        tags: ['Verified B2B Prospecting', 'Outbound Email & LinkedIn', 'Export Buyer Matching', 'CRM & Pipeline Ops'],
        meta: 'Timeline: Active pipeline in 10–14 days',
        points: [
          'Country-specific decision-maker research & outreach',
          'Export market entry across EU, UK, US, GCC & APAC',
          'Full-funnel reporting from first reply to closed order'
        ],
        link: '/services/lead-generation',
        linkText: 'Explore Lead Gen & Sales'
      }
    };

    function renderStage(id) {
      var d = stagesData[id];
      if (!d) return;
      stageButtons.forEach(function (b) {
        var active = b.getAttribute('data-stage') === id;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      lifecycleDetail.innerHTML =
        '<div>' +
          '<h3>' + d.title + '</h3>' +
          '<p>' + d.desc + '</p>' +
          '<div class="detail-tags">' +
            d.tags.map(function (t) { return '<span class="chip">' + t + '</span>'; }).join('') +
          '</div>' +
        '</div>' +
        '<div class="lifecycle-cta-box">' +
          '<div class="meta-lbl">' + d.meta + '</div>' +
          '<ul>' + d.points.map(function (pt) { return '<li>' + pt + '</li>'; }).join('') + '</ul>' +
          '<a class="btn btn-primary btn-sm" href="' + d.link + '">' + d.linkText + ' &rarr;</a>' +
        '</div>';
    }

    stageButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderStage(btn.getAttribute('data-stage'));
      });
    });
  }

  /* ---- Service Catalog Filter ---- */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var serviceCards = document.querySelectorAll('.service-card[data-category]');
  if (filterBtns.length && serviceCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) { b.classList.toggle('active', b === btn); });
        serviceCards.forEach(function (card) {
          var cats = card.getAttribute('data-category') || '';
          var show = cat === 'all' || cats.indexOf(cat) !== -1;
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  /* ---- Package Mode Switcher & Custom Bundle Builder ---- */
  var modeBtns = document.querySelectorAll('.mode-btn');
  var packagesGrid = document.getElementById('packagesGrid');
  var builderPanel = document.getElementById('builderPanel');

  if (modeBtns.length && packagesGrid && builderPanel) {
    modeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mode = btn.getAttribute('data-mode');
        modeBtns.forEach(function (b) { b.classList.toggle('active', b === btn); });
        packagesGrid.classList.toggle('hidden', mode !== 'packages');
        builderPanel.classList.toggle('active', mode === 'builder');
      });
    });
  }

  var servicePills = document.querySelectorAll('.service-pill');
  var builderSummaryTitle = document.getElementById('builderSummaryTitle');
  var builderSummaryDesc = document.getElementById('builderSummaryDesc');
  var builderCountry = document.getElementById('builderCountry');
  var builderApplyBtn = document.getElementById('builderApplyBtn');

  function getSelectedServices() {
    var list = [];
    servicePills.forEach(function (p) {
      if (p.classList.contains('selected')) list.push(p.getAttribute('data-service'));
    });
    return list;
  }

  function updateBuilderSummary() {
    if (!builderSummaryTitle || !builderSummaryDesc) return;
    var chosen = getSelectedServices();
    var c = builderCountry ? builderCountry.value : 'International';
    if (chosen.length === 0) {
      builderSummaryTitle.textContent = 'Select 1 or more services';
      builderSummaryDesc.textContent = 'Pick a single standalone service or combine several into a custom package.';
    } else if (chosen.length === 1) {
      builderSummaryTitle.textContent = 'Single Service: ' + chosen[0];
      builderSummaryDesc.textContent = 'Target market: ' + c + ' · Delivered as a dedicated standalone engagement.';
    } else {
      builderSummaryTitle.textContent = 'Custom Package (' + chosen.length + ' Services)';
      builderSummaryDesc.textContent = 'Target market: ' + c + ' · ' + chosen.join(', ');
    }
  }

  if (servicePills.length) {
    servicePills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        pill.classList.toggle('selected');
        updateBuilderSummary();
      });
    });
    if (builderCountry) builderCountry.addEventListener('change', updateBuilderSummary);
    updateBuilderSummary();
  }

  /* ---- Pre-fill Contact Form helper ---- */
  function applyInquirySelection(engagementType, servicesText, countryText) {
    var form = document.getElementById('contactForm');
    if (!form) return;
    var engEl = document.getElementById('cf-engagement');
    var srvEl = document.getElementById('cf-services');
    var ctyEl = document.getElementById('cf-country');
    var noticeEl = document.getElementById('formNotice');

    if (engEl && engagementType) engEl.value = engagementType;
    if (srvEl && servicesText) srvEl.value = servicesText;
    if (ctyEl && countryText) {
      for (var i = 0; i < ctyEl.options.length; i++) {
        if (ctyEl.options[i].value === countryText || ctyEl.options[i].text === countryText) {
          ctyEl.selectedIndex = i;
          break;
        }
      }
    }
    if (noticeEl) {
      noticeEl.textContent = 'Pre-filled: ' + (servicesText || engagementType) + (countryText ? ' (' + countryText + ')' : '') + '. Add your details below to send.';
      noticeEl.classList.add('show');
    }
    var contactSec = document.getElementById('contact');
    if (contactSec) contactSec.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }

  document.querySelectorAll('[data-select-package]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var pkg = btn.getAttribute('data-select-package');
      applyInquirySelection('All-in-One Package', pkg, '');
    });
  });

  if (builderApplyBtn) {
    builderApplyBtn.addEventListener('click', function () {
      var chosen = getSelectedServices();
      var country = builderCountry ? builderCountry.value : '';
      var mode = chosen.length <= 1 ? 'Single Service (Standalone)' : 'Custom Multi-Service Package';
      var srvText = chosen.length ? chosen.join(', ') : 'General International Growth Inquiry';
      applyInquirySelection(mode, srvText, country);
    });
  }

  /* ---- Global Markets Country Tabs ---- */
  var countryTabs = document.querySelectorAll('.country-tab');
  var countryPanels = document.querySelectorAll('.country-panel');
  if (countryTabs.length && countryPanels.length) {
    countryTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.getAttribute('data-country');
        countryTabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        countryPanels.forEach(function (p) {
          p.classList.toggle('active', p.getAttribute('data-panel') === target);
        });
      });
    });
  }

  document.querySelectorAll('[data-market-cta]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var mkt = btn.getAttribute('data-market-cta');
      applyInquirySelection('Custom Multi-Service Package', 'Market Entry & Growth', mkt);
    });
  });

  /* ---- Contact Form → WhatsApp + Copy Brief ---- */
  var contactForm = document.getElementById('contactForm');
  var copyBriefBtn = document.getElementById('copyBriefBtn');

  function buildBriefText(form) {
    var name = form.name ? form.name.value.trim() : '';
    var email = form.email ? form.email.value.trim() : '';
    var company = form.company ? form.company.value.trim() : '';
    var country = form.country ? form.country.value : '';
    var engagement = form.engagement ? form.engagement.value : '';
    var services = form.services ? form.services.value.trim() : '';
    var message = form.message ? form.message.value.trim() : '';

    return 'Hello Richie&Richie Agency,\n\n'
      + 'Name: ' + name + '\n'
      + 'Email: ' + email + '\n'
      + (company ? 'Company: ' + company + '\n' : '')
      + (country ? 'Target Country / Market: ' + country + '\n' : '')
      + (engagement ? 'Engagement Model: ' + engagement + '\n' : '')
      + (services ? 'Requested Services / Package: ' + services + '\n' : '')
      + '\nProject Brief:\n' + message;
  }

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = buildBriefText(contactForm);
      if (window.whop && typeof window.whop.track === 'function') {
        try {
          window.whop.track('lead_inquiry', {
            engagement: contactForm.engagement ? contactForm.engagement.value : 'unknown',
            country: contactForm.country ? contactForm.country.value : 'unknown'
          });
        } catch (err) {}
      }
      window.open('https://wa.me/919944958020?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }

  if (copyBriefBtn && contactForm) {
    copyBriefBtn.addEventListener('click', function () {
      var text = buildBriefText(contactForm);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          var orig = copyBriefBtn.textContent;
          copyBriefBtn.textContent = 'Brief Copied!';
          setTimeout(function () { copyBriefBtn.textContent = orig; }, 2200);
        });
      }
    });
  }
})();
