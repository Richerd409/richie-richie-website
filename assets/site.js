(function () {
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var activeBlueprintId = '';
  var selectedSlotIso = '';

  /* ---- Scroll progress & sticky header ---- */
  var progressBar = document.getElementById('scrollProgress');
  var siteHeader = document.getElementById('siteHeader');
  var ticking = false;

  function updateScrollUI() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (siteHeader) siteHeader.classList.toggle('scrolled', y > 24);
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

  /* ---- Cursor Spotlight on Cards ---- */
  if (!reduced && window.matchMedia && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.service-card, .pkg-card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  /* ---- Global Markets Country Tabs (defined early so Hero Hub clicks can trigger it) ---- */
  var countryTabs = document.querySelectorAll('.country-tab');
  var countryPanels = document.querySelectorAll('.country-panel');
  function selectCountryTab(target) {
    if (!countryTabs.length) return;
    countryTabs.forEach(function (t) {
      var active = t.getAttribute('data-country') === target;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    countryPanels.forEach(function (p) {
      p.classList.toggle('active', p.getAttribute('data-panel') === target);
    });
  }
  if (countryTabs.length && countryPanels.length) {
    countryTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        selectCountryTab(tab.getAttribute('data-country'));
      });
    });
  }

  /* ---- Interactive Global Network Hero Canvas ---- */
  var canvas = document.getElementById('heroCanvas');
  var heroSection = canvas ? canvas.closest('.hero') : null;
  var hubTooltip = document.getElementById('heroHubTooltip');

  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var hubs = [
      { label: 'USA · New York', tab: 'usa', focus: 'US LLC, Technical SEO & B2B Leads', x: 0.18, y: 0.34 },
      { label: 'UK · London', tab: 'uk', focus: 'UK Ltd, en-GB SEO & Offshore Teams', x: 0.42, y: 0.24 },
      { label: 'Germany · Berlin', tab: 'eu', focus: 'EU Export, Placements & DACH Leads', x: 0.50, y: 0.28 },
      { label: 'Sweden · Stockholm', tab: 'eu', focus: 'Nordic Buyer Matching & Apparel Trade', x: 0.53, y: 0.17 },
      { label: 'UAE · Dubai', tab: 'uae', focus: 'Freezone Setup, Placements & Local SEO', x: 0.62, y: 0.46 },
      { label: 'India · Tiruppur HQ', tab: 'in', focus: 'Pvt Ltd/GST/IEC, Staffing & Export Hub', x: 0.72, y: 0.55, primary: true },
      { label: 'Singapore', tab: 'sg', focus: 'APAC Setup, Trade & Regional SEO', x: 0.82, y: 0.63 },
      { label: 'Australia · Sydney', tab: 'au', focus: 'AU SEO, Remote Ops & Sourcing', x: 0.90, y: 0.79 }
    ];
    var routes = [
      [5, 4], [5, 1], [5, 0], [5, 2], [5, 3], [5, 6], [5, 7],
      [4, 1], [1, 0], [6, 7]
    ];
    var pulses = routes.map(function (r, idx) {
      return { from: hubs[r[0]], to: hubs[r[1]], t: (idx * 0.17) % 1, speed: 0.0028 + (idx % 3) * 0.0008 };
    });

    var cw = 0, ch = 0, dpr = 1, rafId = null, heroInView = true, hoveredHubIdx = -1;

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

      routes.forEach(function (r) {
        var a = hubs[r[0]], b = hubs[r[1]];
        var isLit = hoveredHubIdx === r[0] || hoveredHubIdx === r[1];
        var ax = a.x * cw, ay = a.y * ch;
        var bx = b.x * cw, by = b.y * ch;
        var mx = (ax + bx) / 2;
        var my = Math.min(ay, by) - Math.abs(bx - ax) * 0.14;

        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.quadraticCurveTo(mx, my, bx, by);
        ctx.strokeStyle = isLit ? 'rgba(212, 92, 67, 0.55)' : 'rgba(223, 178, 76, 0.15)';
        ctx.lineWidth = isLit ? 1.8 : 1;
        ctx.stroke();
      });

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

      hubs.forEach(function (h, idx) {
        var hx = h.x * cw, hy = h.y * ch;
        var isHovered = idx === hoveredHubIdx;
        ctx.beginPath();
        ctx.arc(hx, hy, isHovered ? 7 : h.primary ? 5 : 3.2, 0, Math.PI * 2);
        ctx.fillStyle = isHovered || h.primary ? '#d45c43' : '#dfb24c';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(hx, hy, isHovered ? 18 : h.primary ? 12 : 8, 0, Math.PI * 2);
        ctx.strokeStyle = isHovered ? 'rgba(212, 92, 67, 0.7)' : h.primary ? 'rgba(212, 92, 67, 0.35)' : 'rgba(223, 178, 76, 0.22)';
        ctx.lineWidth = isHovered ? 1.5 : 1;
        ctx.stroke();

        if (cw >= 720) {
          ctx.font = (isHovered ? '500 11px' : '10px') + ' "Space Grotesk", sans-serif';
          ctx.fillStyle = isHovered ? 'rgba(242, 237, 226, 0.9)' : 'rgba(242, 237, 226, 0.44)';
          ctx.fillText(h.label, hx + 11, hy + 3);
        }
      });
    }

    if (heroSection && hubTooltip) {
      heroSection.addEventListener('mousemove', function (e) {
        var rect = canvas.getBoundingClientRect();
        var mx = e.clientX - rect.left;
        var my = e.clientY - rect.top;
        var found = -1;
        for (var i = 0; i < hubs.length; i++) {
          var dx = mx - hubs[i].x * cw;
          var dy = my - hubs[i].y * ch;
          if (Math.sqrt(dx * dx + dy * dy) < 28) {
            found = i;
            break;
          }
        }
        hoveredHubIdx = found;
        if (found !== -1 && !e.target.closest('a, button')) {
          var hub = hubs[found];
          hubTooltip.innerHTML = '<strong>' + hub.label + '</strong><span>' + hub.focus + '</span>';
          hubTooltip.style.left = Math.min(cw - 110, Math.max(110, hub.x * cw)) + 'px';
          hubTooltip.style.top = Math.max(85, hub.y * ch - 12) + 'px';
          hubTooltip.classList.add('show');
          heroSection.style.cursor = 'pointer';
        } else {
          hubTooltip.classList.remove('show');
          heroSection.style.cursor = '';
        }
        if (reduced) drawNetwork(false);
      });
      heroSection.addEventListener('mouseleave', function () {
        hoveredHubIdx = -1;
        hubTooltip.classList.remove('show');
        heroSection.style.cursor = '';
      });
      heroSection.addEventListener('click', function (e) {
        if (hoveredHubIdx !== -1 && !e.target.closest('a, button')) {
          var targetTab = hubs[hoveredHubIdx].tab;
          selectCountryTab(targetTab);
          var mktSec = document.getElementById('markets');
          if (mktSec) mktSec.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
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
        points: ['Entity structure advisory & incorporation coordination', 'GST, MSME, IEC, and cross-border compliance setup', 'Available standalone or inside the Launch Package'],
        link: '/services/business-registration',
        linkText: 'Explore Registration Services'
      },
      '2': {
        title: 'Stage 02 — Brand Positioning, Animated Web & Offer Architecture',
        desc: 'Before spending a dollar on traffic or outreach, your digital presence must win instant international buyer trust. We build fast, SEO-architected, professionally animated websites and commercial sales decks.',
        tags: ['International Web Architecture', 'Core Web Vitals & Schema', 'Offer & Pricing Positioning', 'Sales Collateral'],
        meta: 'Timeline: 2–4 weeks',
        points: ['Conversion-focused design for US, UK, EU & GCC buyers', 'Multi-region structured data & clean URL taxonomy', 'Available standalone or inside Launch & Scale Packages'],
        link: '/services/brand-sales-growth',
        linkText: 'Explore Brand & Sales Growth'
      },
      '3': {
        title: 'Stage 03 — Manpower Staffing & Overseas Placement',
        desc: 'Scale operations with vetted talent. Whether you need factory floor teams in Tiruppur, remote back-office analysts in India, or executive and skilled-trade placements for UAE, Saudi Arabia, UK, and Europe.',
        tags: ['Domestic & Offshore Staffing', 'GCC & Europe Placements', 'Factory & Corporate Roles', 'Screened Shortlists'],
        meta: 'Timeline: 3–14 days for vetted shortlists',
        points: ['Pre-screened, reference-checked candidate pipelines', 'Bulk production staffing + specialized permanent placement', 'Available standalone or bundled with Operations'],
        link: '/services/placement-services',
        linkText: 'Explore Placement & Staffing'
      },
      '4': {
        title: 'Stage 04 — International SEO & Organic Demand Capture',
        desc: 'Rank for high-intent buyer searches across the USA, UK, UAE, Germany, Scandinavia, Singapore, and Australia. Technical SEO, hreflang setup, authority content, and regional search dominance.',
        tags: ['Technical & Hreflang SEO', 'Country Landing Pages', 'High-Intent Keyword Maps', 'AI Search / Schema Readiness'],
        meta: 'Timeline: Technical fixes week 1 · Compounding growth 60–120 days',
        points: ['Multi-country keyword & search-intent engineering', 'Clean semantic HTML, schema.org graphs & speed audits', 'Available standalone or inside the Scale Package'],
        link: '/services/seo-digital-growth',
        linkText: 'Explore International SEO'
      },
      '5': {
        title: 'Stage 05 — B2B Lead Generation, Export & Revenue Scale',
        desc: 'Turn operational readiness into signed contracts. Targeted B2B prospect research, decision-maker outreach, export buyer-seller matching, and ongoing data/operations pipelines.',
        tags: ['Verified B2B Prospecting', 'Outbound Email & LinkedIn', 'Export Buyer Matching', 'CRM & Pipeline Ops'],
        meta: 'Timeline: Active pipeline in 10–14 days',
        points: ['Country-specific decision-maker research & outreach', 'Export market entry across EU, UK, US, GCC & APAC', 'Full-funnel reporting from first reply to closed order'],
        link: '/services/lead-generation',
        linkText: 'Explore Lead Gen & Sales'
      }
    };
    stageButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-stage');
        var d = stagesData[id];
        if (!d) return;
        stageButtons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        lifecycleDetail.innerHTML =
          '<div><h3>' + d.title + '</h3><p>' + d.desc + '</p><div class="detail-tags">' +
          d.tags.map(function (t) { return '<span class="chip">' + t + '</span>'; }).join('') +
          '</div></div><div class="lifecycle-cta-box"><div class="meta-lbl">' + d.meta + '</div><ul>' +
          d.points.map(function (pt) { return '<li>' + pt + '</li>'; }).join('') +
          '</ul><a class="btn btn-primary btn-sm" href="' + d.link + '">' + d.linkText + ' &rarr;</a></div>';
      });
    });
  }

  /* ---- Interactive 4-Step Growth Diagnostic Wizard (#diagnostic) ---- */
  var wizardShell = document.getElementById('wizardShell');
  if (wizardShell) {
    var wState = {
      step: 1,
      stage: 'Expanding Internationally',
      countries: ['UAE & GCC (Dubai / Saudi / Qatar)'],
      services: ['Business Registration & Compliance', 'International SEO & Digital Growth'],
      urgency: 'Within 30 days',
      currency: 'USD',
      lastBlueprint: null
    };

    var stepPills = wizardShell.querySelectorAll('.w-step-pill');
    var panes = wizardShell.querySelectorAll('.wizard-pane');
    var currBtns = wizardShell.querySelectorAll('.curr-btn');
    var blueprintBox = document.getElementById('blueprintResult');

    function showWizardStep(n) {
      wState.step = n;
      panes.forEach(function (p) {
        p.classList.toggle('active', parseInt(p.getAttribute('data-pane'), 10) === n);
      });
      stepPills.forEach(function (pill) {
        var s = parseInt(pill.getAttribute('data-wstep'), 10);
        pill.classList.toggle('active', s === n);
        pill.classList.toggle('done', s < n);
      });
      if (blueprintBox && n < 5) blueprintBox.style.display = 'none';
    }

    stepPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        var s = parseInt(pill.getAttribute('data-wstep'), 10);
        if (s <= 4) showWizardStep(s);
      });
    });

    wizardShell.querySelectorAll('.w-option[data-single]').forEach(function (opt) {
      opt.addEventListener('click', function () {
        var key = opt.getAttribute('data-single');
        wizardShell.querySelectorAll('.w-option[data-single="' + key + '"]').forEach(function (o) {
          o.classList.remove('selected');
        });
        opt.classList.add('selected');
        wState[key] = opt.getAttribute('data-val');
      });
    });

    wizardShell.querySelectorAll('.w-option[data-multi]').forEach(function (opt) {
      opt.addEventListener('click', function () {
        var key = opt.getAttribute('data-multi');
        opt.classList.toggle('selected');
        var list = [];
        wizardShell.querySelectorAll('.w-option[data-multi="' + key + '"].selected').forEach(function (o) {
          list.push(o.getAttribute('data-val'));
        });
        wState[key] = list;
      });
    });

    wizardShell.querySelectorAll('[data-wnext]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = parseInt(btn.getAttribute('data-wnext'), 10);
        if (next === 5) {
          generateLiveRoadmap();
        } else {
          showWizardStep(next);
        }
      });
    });

    wizardShell.querySelectorAll('[data-wprev]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        showWizardStep(parseInt(btn.getAttribute('data-wprev'), 10));
      });
    });

    function generateLiveRoadmap() {
      if (!blueprintBox) return;
      showWizardStep(5);
      blueprintBox.style.display = 'block';
      blueprintBox.innerHTML = '<div style="padding:20px;color:var(--gold);">Generating your tailored multi-country roadmap &amp; pricing estimate&hellip;</div>';

      var payload = {
        stage: wState.stage,
        countries: wState.countries.length ? wState.countries : ['UAE & GCC (Dubai / Saudi / Qatar)'],
        services: wState.services.length ? wState.services : ['International SEO & Digital Growth'],
        urgency: wState.urgency,
        currency: wState.currency
      };

      fetch('/api/roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
        .then(function (res) { return res.json(); })
        .then(function (data) {
          if (data.error) throw new Error(data.error);
          wState.lastBlueprint = data;
          activeBlueprintId = data.blueprintId || '';
          renderBlueprint(data);
        })
        .catch(function () {
          blueprintBox.innerHTML =
            '<h3>Custom Growth Blueprint Ready</h3><p>Scope: ' + payload.services.join(', ') + ' for ' + payload.countries.join(', ') + '.</p>' +
            '<button type="button" class="btn btn-primary btn-sm" id="fallbackLockBtn">Send Scope to Booking Desk &rarr;</button>';
          var fb = document.getElementById('fallbackLockBtn');
          if (fb) fb.addEventListener('click', function () {
            applyInquirySelection('Custom Multi-Service Package', payload.services.join(', '), payload.countries[0]);
          });
        });
    }

    function renderBlueprint(bp) {
      var savingsHtml = bp.bundleSavingsPercent > 0
        ? '<span class="chip chip-gold">' + bp.bundleSavingsPercent + '% Multi-Service Bundle Savings Applied</span>'
        : '<span class="chip">Standalone Single-Service Scope</span>';

      blueprintBox.innerHTML =
        '<div class="blueprint-head">' +
          '<div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;">' +
              '<span class="chip">Blueprint ' + bp.blueprintId + '</span>' +
              savingsHtml +
              '<span class="chip">Est. Launch: ~' + bp.estimatedWeeks + ' weeks</span>' +
            '</div>' +
            '<h3 style="font-family:var(--serif);font-size:32px;font-weight:400;margin-bottom:6px;">' + bp.recommendedModel + '</h3>' +
            '<p style="color:var(--ink-dim);font-size:14.5px;">Corridors: <strong style="color:var(--ink)">' + bp.countries.join(' · ') + '</strong> &mdash; Services: ' + bp.services.join(', ') + '</p>' +
          '</div>' +
          '<div class="blueprint-price">' +
            '<small>Indicative Investment (' + bp.currency + ')</small>' +
            '<strong>' + bp.formattedRange + '</strong>' +
          '</div>' +
        '</div>' +
        '<div class="blueprint-phases">' +
          bp.timeline.map(function (t) {
            return '<div class="bp-phase"><small>' + t.weeks + '</small><strong>' + t.phase + '</strong><p>' + t.deliverables + '</p></div>';
          }).join('') +
        '</div>' +
        '<div class="blueprint-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" id="lockBlueprintBtn">Lock Blueprint &amp; Book Live Call &rarr;</button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="printBlueprintBtn">Print / Save PDF Brief</button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="restartWizardBtn">Edit Selections</button>' +
        '</div>';

      var lockBtn = document.getElementById('lockBlueprintBtn');
      if (lockBtn) {
        lockBtn.addEventListener('click', function () {
          activeBlueprintId = bp.blueprintId;
          applyInquirySelection(
            bp.recommendedModel,
            bp.services.join(', ') + ' [' + bp.blueprintId + ' · ' + bp.formattedRange + ']',
            bp.countries[0]
          );
        });
      }
      var printBtn = document.getElementById('printBlueprintBtn');
      if (printBtn) printBtn.addEventListener('click', function () { window.print(); });
      var restartBtn = document.getElementById('restartWizardBtn');
      if (restartBtn) restartBtn.addEventListener('click', function () { showWizardStep(1); });
    }

    currBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        wState.currency = btn.getAttribute('data-curr');
        currBtns.forEach(function (b) { b.classList.toggle('active', b === btn); });
        if (wState.step === 5 || wState.lastBlueprint) {
          generateLiveRoadmap();
        }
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

    if (engEl && engagementType) {
      for (var j = 0; j < engEl.options.length; j++) {
        if (engEl.options[j].value === engagementType || engagementType.indexOf(engEl.options[j].value) !== -1) {
          engEl.selectedIndex = j;
          break;
        }
      }
    }
    if (srvEl && servicesText) srvEl.value = servicesText;
    if (ctyEl && countryText) {
      for (var i = 0; i < ctyEl.options.length; i++) {
        if (ctyEl.options[i].value === countryText || ctyEl.options[i].text.indexOf(countryText.split(' ')[0]) !== -1) {
          ctyEl.selectedIndex = i;
          break;
        }
      }
    }
    if (noticeEl) {
      noticeEl.textContent = 'Pre-filled: ' + (servicesText || engagementType) + (countryText ? ' (' + countryText + ')' : '') + '. Pick a slot or submit below.';
      noticeEl.classList.add('show');
    }
    var contactSec = document.getElementById('contact');
    if (contactSec) contactSec.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }

  document.querySelectorAll('[data-select-package]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyInquirySelection('All-in-One Package', btn.getAttribute('data-select-package'), '');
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

  document.querySelectorAll('[data-market-cta]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyInquirySelection('Custom Multi-Service Package', 'Market Entry & Growth', btn.getAttribute('data-market-cta'));
    });
  });

  /* ---- Live Timezone Desk & Slot Picker (#contact) ---- */
  var deskStatusText = document.getElementById('deskStatusText');
  var deskTimezoneText = document.getElementById('deskTimezoneText');
  var slotDayRow = document.getElementById('slotDayRow');
  var slotTimeRow = document.getElementById('slotTimeRow');
  var visitorTz = 'UTC';
  try {
    visitorTz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch (e) {}

  if (deskTimezoneText) {
    deskTimezoneText.textContent = 'Your timezone: ' + visitorTz;
  }

  if (slotDayRow && slotTimeRow) {
    fetch('/api/inquiry')
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (deskStatusText) {
          deskStatusText.innerHTML =
            '<span class="live-dot" style="background:' + (data.isDeskOpen ? 'var(--live)' : 'var(--gold)') + '"></span>' +
            (data.isDeskOpen ? 'Tiruppur Desk Online Now' : 'Async Intake Open · Next Live Shift 09:00 IST') +
            ' (' + data.hqTimeIst + ')';
        }
        var days = Array.isArray(data.days) ? data.days : [];
        if (!days.length) return;

        function renderTimesForDay(dayObj) {
          slotTimeRow.innerHTML = '';
          dayObj.slots.forEach(function (iso) {
            var d = new Date(iso);
            var localLabel = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'slot-btn' + (selectedSlotIso === iso ? ' active' : '');
            btn.textContent = localLabel;
            btn.addEventListener('click', function () {
              selectedSlotIso = selectedSlotIso === iso ? '' : iso;
              slotTimeRow.querySelectorAll('.slot-btn').forEach(function (b) {
                b.classList.toggle('active', b === btn && selectedSlotIso === iso);
              });
            });
            slotTimeRow.appendChild(btn);
          });
        }

        slotDayRow.innerHTML = '';
        days.forEach(function (dayObj, idx) {
          var labelDate = new Date(dayObj.dateUtc + 'T12:00:00Z').toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
          var dBtn = document.createElement('button');
          dBtn.type = 'button';
          dBtn.className = 'slot-btn' + (idx === 0 ? ' active' : '');
          dBtn.textContent = labelDate;
          dBtn.addEventListener('click', function () {
            slotDayRow.querySelectorAll('.slot-btn').forEach(function (b) { b.classList.remove('active'); });
            dBtn.classList.add('active');
            renderTimesForDay(dayObj);
          });
          slotDayRow.appendChild(dBtn);
        });
        renderTimesForDay(days[0]);
      })
      .catch(function () {
        if (deskStatusText) deskStatusText.textContent = 'Direct Desk · 09:00–21:00 IST (Mon–Sat)';
      });
  }

  /* ---- Live Contact Form Submission (/api/inquiry) + .ics Download + WhatsApp ---- */
  var contactForm = document.getElementById('contactForm');
  var copyBriefBtn = document.getElementById('copyBriefBtn');
  var confirmCard = document.getElementById('inquiryConfirmCard');
  var submitBtn = document.getElementById('cfSubmitBtn');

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
      + (selectedSlotIso ? 'Preferred Slot: ' + new Date(selectedSlotIso).toLocaleString() + ' (' + visitorTz + ')\n' : '')
      + '\nProject Brief:\n' + message;
  }

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var origLabel = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting Brief…';
      }

      var payload = {
        name: contactForm.name.value.trim(),
        email: contactForm.email.value.trim(),
        company: contactForm.company ? contactForm.company.value.trim() : '',
        country: contactForm.country ? contactForm.country.value : 'International',
        engagement: contactForm.engagement ? contactForm.engagement.value : 'Custom Inquiry',
        services: contactForm.services ? contactForm.services.value.trim() : '',
        message: contactForm.message.value.trim(),
        slotIso: selectedSlotIso,
        visitorTimezone: visitorTz,
        blueprintId: activeBlueprintId
      };

      if (window.whop && typeof window.whop.track === 'function') {
        try {
          window.whop.track('lead_inquiry', { engagement: payload.engagement, country: payload.country });
        } catch (err) {}
      }

      fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (!res.ok) throw new Error(res.error || 'Submission failed');
          if (confirmCard) {
            contactForm.style.display = 'none';
            confirmCard.classList.add('show');
            var icsBtnHtml = res.icsContent
              ? '<button type="button" class="btn btn-outline btn-sm" id="downloadIcsBtn">Download Calendar Invite (.ics)</button>'
              : '';
            confirmCard.innerHTML =
              '<span class="chip chip-gold" style="margin-bottom:12px;">Reference ID: ' + res.referenceId + '</span>' +
              '<h3>Brief Received &amp; Logged</h3>' +
              '<p>' + res.summary + '</p>' +
              '<div style="display:flex;flex-wrap:wrap;gap:10px;">' +
                '<a class="btn btn-primary btn-sm" href="' + res.whatsappUrl + '" target="_blank" rel="noopener">Open in WhatsApp Fast-Track &rarr;</a>' +
                icsBtnHtml +
                '<button type="button" class="btn btn-outline btn-sm" id="newInquiryBtn">Send Another Brief</button>' +
              '</div>';

            var dlBtn = document.getElementById('downloadIcsBtn');
            if (dlBtn && res.icsContent) {
              dlBtn.addEventListener('click', function () {
                var blob = new Blob([res.icsContent], { type: 'text/calendar;charset=utf-8' });
                var url = URL.createObjectURL(blob);
                var a = document.createElement('a');
                a.href = url;
                a.download = res.referenceId + '-consultation.ics';
                document.body.appendChild(a);
                a.click();
                a.remove();
                setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
              });
            }
            var resetBtn = document.getElementById('newInquiryBtn');
            if (resetBtn) {
              resetBtn.addEventListener('click', function () {
                confirmCard.classList.remove('show');
                contactForm.style.display = '';
                contactForm.reset();
              });
            }
          }
        })
        .catch(function () {
          window.open('https://wa.me/919944958020?text=' + encodeURIComponent(buildBriefText(contactForm)), '_blank', 'noopener');
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = origLabel;
          }
        });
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

  /* ---- Auto-Mounted Floating Live Growth Concierge (/api/chat) ---- */
  function mountLiveConcierge() {
    if (document.getElementById('conciergeFab')) return;

    var fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'conciergeFab';
    fab.className = 'concierge-fab';
    fab.setAttribute('aria-label', 'Open Live Growth Concierge');
    fab.innerHTML = '<span class="live-dot" aria-hidden="true"></span><span>Ask Agency Concierge</span>';

    var panel = document.createElement('aside');
    panel.id = 'conciergePanel';
    panel.className = 'concierge-panel';
    panel.setAttribute('aria-label', 'Live Growth Concierge Chat');
    panel.innerHTML =
      '<div class="concierge-head">' +
        '<div><strong>Richie&amp;Richie Live Concierge</strong><small><span class="live-dot" style="width:6px;height:6px;"></span> Online &middot; Instant Roadmap &amp; Service Advisor</small></div>' +
        '<button type="button" class="concierge-close" id="conciergeClose" aria-label="Close chat">&times;</button>' +
      '</div>' +
      '<div class="concierge-messages" id="conciergeMessages"></div>' +
      '<div class="c-quick-bar" id="conciergeQuickBar"></div>' +
      '<form class="concierge-form" id="conciergeForm">' +
        '<label class="sr-only" for="conciergeInput">Ask about registration, SEO, staffing, placement, or countries</label>' +
        '<input type="text" id="conciergeInput" placeholder="Ask about UAE, UK, SEO, placement, pricing…" autocomplete="off" required>' +
        '<button type="submit">Send</button>' +
      '</form>';

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    var msgsEl = document.getElementById('conciergeMessages');
    var quickBar = document.getElementById('conciergeQuickBar');
    var cForm = document.getElementById('conciergeForm');
    var cInput = document.getElementById('conciergeInput');
    var cClose = document.getElementById('conciergeClose');

    var storageKey = 'rr_concierge_history_v1';
    var history = [];
    try {
      var saved = sessionStorage.getItem(storageKey);
      if (saved) history = JSON.parse(saved);
    } catch (e) {}

    if (!Array.isArray(history) || history.length === 0) {
      history = [{
        role: 'assistant',
        content: 'Hi! Tell me your target country (UAE, UK, USA, Europe, Singapore, Australia, India) and whether you need company registration, SEO, staffing/placement, or B2B sales.',
        actions: [
          { label: 'Launch Growth Planner', type: 'wizard', value: '#diagnostic' },
          { label: 'Pick Consultation Slot', type: 'book', value: '#contact' }
        ]
      }];
    }

    var defaultQuick = ['Register + SEO package', 'Overseas placement for UAE', 'International SEO cost', 'Book a consultation'];

    function saveHistory() {
      try { sessionStorage.setItem(storageKey, JSON.stringify(history.slice(-14))); } catch (e) {}
    }

    function handleAction(act) {
      if (act.type === 'whatsapp') {
        window.open(act.value, '_blank', 'noopener');
      } else if (act.type === 'link') {
        window.location.href = act.value;
      } else if (act.type === 'wizard' || act.type === 'book') {
        var el = document.querySelector(act.value);
        if (el) {
          panel.classList.remove('open');
          el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
        } else {
          window.location.href = '/' + act.value;
        }
      }
    }

    function renderMessages() {
      msgsEl.innerHTML = '';
      history.forEach(function (m) {
        var div = document.createElement('div');
        div.className = 'c-msg ' + (m.role === 'user' ? 'user' : 'bot');
        div.textContent = m.content;
        if (m.role !== 'user' && Array.isArray(m.actions) && m.actions.length) {
          var actWrap = document.createElement('div');
          actWrap.className = 'c-actions';
          m.actions.forEach(function (act) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'c-action-btn';
            b.textContent = act.label + ' →';
            b.addEventListener('click', function () { handleAction(act); });
            actWrap.appendChild(b);
          });
          div.appendChild(actWrap);
        }
        msgsEl.appendChild(div);
      });
      msgsEl.scrollTop = msgsEl.scrollHeight;
    }

    function renderQuickReplies(list) {
      quickBar.innerHTML = '';
      (list && list.length ? list : defaultQuick).slice(0, 4).forEach(function (q) {
        var pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'c-quick-pill';
        pill.textContent = q;
        pill.addEventListener('click', function () { sendMessage(q); });
        quickBar.appendChild(pill);
      });
    }

    function sendMessage(text) {
      var clean = (text || '').trim();
      if (!clean) return;
      history.push({ role: 'user', content: clean });
      saveHistory();
      renderMessages();

      var typing = document.createElement('div');
      typing.className = 'c-msg bot';
      typing.textContent = 'Thinking…';
      msgsEl.appendChild(typing);
      msgsEl.scrollTop = msgsEl.scrollHeight;

      fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: clean,
          history: history.slice(-6),
          currentPage: window.location.pathname
        })
      })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (typing.parentNode) typing.remove();
          history.push({
            role: 'assistant',
            content: res.reply || 'Let us map your requirements together.',
            actions: res.suggestedActions || []
          });
          saveHistory();
          renderMessages();
          renderQuickReplies(res.quickReplies);
        })
        .catch(function () {
          if (typing.parentNode) typing.remove();
          history.push({
            role: 'assistant',
            content: 'Our live concierge had a brief hiccup — you can use the Growth Planner or message us directly on WhatsApp (+91 99449 58020).',
            actions: [{ label: 'WhatsApp Now', type: 'whatsapp', value: 'https://wa.me/919944958020' }]
          });
          renderMessages();
        });
    }

    fab.addEventListener('click', function () {
      panel.classList.toggle('open');
      if (panel.classList.contains('open') && cInput) cInput.focus();
    });
    cClose.addEventListener('click', function () {
      panel.classList.remove('open');
    });
    cForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = cInput.value;
      cInput.value = '';
      sendMessage(val);
    });

    renderMessages();
    renderQuickReplies(defaultQuick);

    window.openRichieConcierge = function () {
      panel.classList.add('open');
      if (cInput) cInput.focus();
    };
    document.querySelectorAll('[data-open-concierge]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.openRichieConcierge();
      });
    });
  }

  mountLiveConcierge();
})();
