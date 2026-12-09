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
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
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

  /* ---- 3D Interactive Card Tilt + Holographic Specular Sheen ---- */
  if (!reduced && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.service-card, .pkg-card, .process-card, .trust-card, .info-card, .stat-box').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        var rx = (0.5 - py) * 10; // ±5 deg
        var ry = (px - 0.5) * 12; // ±6 deg
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
        card.style.transform = 'perspective(1000px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(-4px)';
      });
      card.addEventListener('pointerleave', function () {
        card.style.transform = '';
      });
    });
  }

  /* ---- Ambient 3D Floating Wireframe Polyhedra Background ---- */
  function mountAmbient3D() {
    if (reduced || document.getElementById('ambient3dCanvas')) return;
    var amb = document.createElement('canvas');
    amb.id = 'ambient3dCanvas';
    amb.className = 'ambient-3d-canvas';
    amb.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(amb, document.body.firstChild);
    if (!amb.getContext) return;

    var ctx = amb.getContext('2d');
    var octaVerts = [
      [0, 1, 0], [1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1], [0, -1, 0]
    ];
    var octaEdges = [
      [0, 1], [0, 2], [0, 3], [0, 4],
      [5, 1], [5, 2], [5, 3], [5, 4],
      [1, 2], [2, 3], [3, 4], [4, 1]
    ];
    var shapes = [
      { x: 0.12, y: 0.22, size: 54, rx: 0.3, ry: 0.2, vx: 0.004, vy: 0.006, color: 'rgba(56, 189, 248, 0.16)' },
      { x: 0.88, y: 0.18, size: 68, rx: 0.8, ry: 0.4, vx: -0.003, vy: 0.005, color: 'rgba(167, 139, 250, 0.14)' },
      { x: 0.16, y: 0.78, size: 46, rx: 0.2, ry: 1.1, vx: 0.005, vy: -0.004, color: 'rgba(129, 140, 248, 0.14)' },
      { x: 0.84, y: 0.68, size: 60, rx: 1.0, ry: 0.7, vx: -0.004, vy: -0.005, color: 'rgba(56, 189, 248, 0.13)' },
      { x: 0.50, y: 0.48, size: 40, rx: 0.4, ry: 0.9, vx: 0.003, vy: 0.004, color: 'rgba(45, 212, 191, 0.10)' }
    ];

    var w = 0, h = 0, dpr = 1, raf = null;
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      amb.width = Math.max(1, Math.floor(w * dpr));
      amb.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function proj(v, rx, ry, cx, cy, sz) {
      var x = v[0], y = v[1], z = v[2];
      // Rotate Y
      var cosY = Math.cos(ry), sinY = Math.sin(ry);
      var x1 = x * cosY - z * sinY;
      var z1 = x * sinY + z * cosY;
      // Rotate X
      var cosX = Math.cos(rx), sinX = Math.sin(rx);
      var y2 = y * cosX - z1 * sinX;
      var z2 = y * sinX + z1 * cosX;
      var scale = 3.2 / (3.2 - z2);
      return [cx + x1 * sz * scale, cy + y2 * sz * scale];
    }

    function tick() {
      if (document.hidden) { raf = null; return; }
      ctx.clearRect(0, 0, w, h);
      shapes.forEach(function (s) {
        s.rx += s.vx;
        s.ry += s.vy;
        var cx = s.x * w;
        var cy = s.y * h;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        octaEdges.forEach(function (e) {
          var p1 = proj(octaVerts[e[0]], s.rx, s.ry, cx, cy, s.size);
          var p2 = proj(octaVerts[e[1]], s.rx, s.ry, cx, cy, s.size);
          ctx.moveTo(p1[0], p1[1]);
          ctx.lineTo(p2[0], p2[1]);
        });
        ctx.stroke();
      });
      raf = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && !raf) tick();
    });
    tick();
  }
  mountAmbient3D();

  /* ---- Global Markets Country Tabs (early for 3D Globe click handoff) ---- */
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

  /* ---- Interactive 3D Rotating Earth Globe (#heroCanvas) ---- */
  var canvas = document.getElementById('heroCanvas');
  var hubTooltip = document.getElementById('heroHubTooltip');

  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var hubs = [
      { label: 'USA · New York', tab: 'usa', focus: 'US LLC, Technical SEO & B2B Leads', lat: 40.7, lon: -74.0 },
      { label: 'UK · London', tab: 'uk', focus: 'UK Ltd, en-GB SEO & Offshore Teams', lat: 51.5, lon: -0.1 },
      { label: 'Germany · Berlin', tab: 'eu', focus: 'EU Export, Placements & DACH Leads', lat: 52.5, lon: 13.4 },
      { label: 'Sweden · Stockholm', tab: 'eu', focus: 'Nordic Buyer Matching & Apparel Trade', lat: 59.3, lon: 18.1 },
      { label: 'UAE · Dubai', tab: 'uae', focus: 'Freezone Setup, Placements & Local SEO', lat: 25.2, lon: 55.3 },
      { label: 'India · Tiruppur HQ', tab: 'in', focus: 'Pvt Ltd/GST/IEC, Staffing & Export Hub', lat: 11.1, lon: 77.3, primary: true },
      { label: 'Singapore', tab: 'sg', focus: 'APAC Setup, Trade & Regional SEO', lat: 1.3, lon: 103.8 },
      { label: 'Australia · Sydney', tab: 'au', focus: 'AU SEO, Remote Ops & Sourcing', lat: -33.9, lon: 151.2 }
    ];

    function latLonToVec(latDeg, lonDeg) {
      var lat = (latDeg * Math.PI) / 180;
      var lon = (lonDeg * Math.PI) / 180;
      return [
        Math.cos(lat) * Math.sin(lon),
        -Math.sin(lat),
        Math.cos(lat) * Math.cos(lon)
      ];
    }

    hubs.forEach(function (h) {
      h.vec = latLonToVec(h.lat, h.lon);
    });

    // Fibonacci sphere surface dots (~240 dots)
    var sphereDots = [];
    var totalDots = 240;
    var goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (var i = 0; i < totalDots; i++) {
      var y = 1 - (i / (totalDots - 1)) * 2;
      var rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      var theta = goldenAngle * i;
      sphereDots.push([Math.cos(theta) * rAtY, y, Math.sin(theta) * rAtY]);
    }

    // Geodesic 3D arcs from Tiruppur HQ (index 5) to all international hubs + Dubai<->London, London<->NYC
    var arcLinks = [[5, 4], [5, 1], [5, 0], [5, 2], [5, 3], [5, 6], [5, 7], [4, 1], [1, 0]];
    var arcPackets = arcLinks.map(function (pair, idx) {
      return { from: pair[0], to: pair[1], t: (idx * 0.14) % 1, speed: 0.0055 + (idx % 3) * 0.0014 };
    });

    var cw = 0, ch = 0, dpr = 1, rafId = null, globeInView = true;
    // Start facing India/UAE/Europe corridor
    var rotY = -1.05;
    var rotX = 0.24;
    var velY = 0.0032;
    var velX = 0;
    var dragging = false;
    var dragDistance = 0;
    var lastPx = 0, lastPy = 0;
    var hoveredHubIdx = -1;
    var projectedHubs = [];

    function resizeGlobe() {
      var rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = rect.width;
      ch = rect.height;
      canvas.width = Math.max(1, Math.floor(cw * dpr));
      canvas.height = Math.max(1, Math.floor(ch * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function rotateVec(v, rx, ry) {
      var cosY = Math.cos(ry), sinY = Math.sin(ry);
      var x1 = v[0] * cosY - v[2] * sinY;
      var z1 = v[0] * sinY + v[2] * cosY;
      var cosX = Math.cos(rx), sinX = Math.sin(rx);
      var y2 = v[1] * cosX - z1 * sinX;
      var z2 = v[1] * sinX + z1 * cosX;
      return [x1, y2, z2];
    }

    function project3D(v, cx, cy, radius) {
      var fov = 3.2;
      var scale = fov / (fov - v[2]);
      return {
        x: cx + v[0] * radius * scale,
        y: cy + v[1] * radius * scale,
        z: v[2],
        s: scale
      };
    }

    function slerpPoint(a, b, t, lift) {
      var x = a[0] * (1 - t) + b[0] * t;
      var y = a[1] * (1 - t) + b[1] * t;
      var z = a[2] * (1 - t) + b[2] * t;
      var len = Math.sqrt(x * x + y * y + z * z) || 1;
      var arcH = 1 + Math.sin(Math.PI * t) * lift;
      return [(x / len) * arcH, (y / len) * arcH, (z / len) * arcH];
    }

    function drawGlobe(animate) {
      if (!cw || !ch) return;
      ctx.clearRect(0, 0, cw, ch);

      var cx = cw * 0.5;
      var cy = ch * 0.5;
      var radius = Math.min(cw, ch) * 0.34;

      // Ambient 3D atmosphere halo
      var halo = ctx.createRadialGradient(cx, cy, radius * 0.3, cx, cy, radius * 1.45);
      halo.addColorStop(0, 'rgba(56, 189, 248, 0.16)');
      halo.addColorStop(0.6, 'rgba(129, 140, 248, 0.08)');
      halo.addColorStop(1, 'rgba(3, 6, 18, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // Core sphere rim
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.24)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Outer 3D orbital rings
      [0.35, -0.48].forEach(function (tilt, idx) {
        ctx.beginPath();
        for (var a = 0; a <= 64; a++) {
          var ang = (a / 64) * Math.PI * 2;
          var ov = [Math.cos(ang) * 1.24, Math.sin(ang) * 0.28 * (idx ? -1 : 1), Math.sin(ang) * 1.24];
          var rv = rotateVec(ov, rotX + tilt, rotY * 0.5);
          var p = project3D(rv, cx, cy, radius);
          if (a === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = idx === 0 ? 'rgba(56, 189, 248, 0.16)' : 'rgba(167, 139, 250, 0.14)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Surface Fibonacci dots
      for (var i = 0; i < sphereDots.length; i++) {
        var rv = rotateVec(sphereDots[i], rotX, rotY);
        var p = project3D(rv, cx, cy, radius);
        var alpha = rv[2] > 0 ? 0.18 + rv[2] * 0.55 : 0.07;
        ctx.fillStyle = 'rgba(125, 211, 252, ' + alpha.toFixed(2) + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, rv[2] > 0 ? 1.5 * p.s : 1.0, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3D Geodesic arcs + traveling light packets
      arcLinks.forEach(function (pair, idx) {
        var va = hubs[pair[0]].vec;
        var vb = hubs[pair[1]].vec;
        var isLit = hoveredHubIdx === pair[0] || hoveredHubIdx === pair[1];
        ctx.beginPath();
        for (var s = 0; s <= 24; s++) {
          var sp = slerpPoint(va, vb, s / 24, 0.24);
          var rsv = rotateVec(sp, rotX, rotY);
          var ps = project3D(rsv, cx, cy, radius);
          if (s === 0) ctx.moveTo(ps.x, ps.y);
          else ctx.lineTo(ps.x, ps.y);
        }
        ctx.strokeStyle = isLit ? 'rgba(56, 189, 248, 0.78)' : 'rgba(129, 140, 248, 0.34)';
        ctx.lineWidth = isLit ? 2 : 1.15;
        ctx.stroke();

        if (animate) {
          var pkt = arcPackets[idx];
          pkt.t = (pkt.t + pkt.speed) % 1;
          var pp = slerpPoint(va, vb, pkt.t, 0.24);
          var rpv = rotateVec(pp, rotX, rotY);
          if (rpv[2] > -0.25) {
            var p2d = project3D(rpv, cx, cy, radius);
            ctx.beginPath();
            ctx.arc(p2d.x, p2d.y, 2.8 * p2d.s, 0, Math.PI * 2);
            ctx.fillStyle = '#38bdf8';
            ctx.fill();
          }
        }
      });

      // Project & sort hubs back-to-front
      projectedHubs = hubs.map(function (h, idx) {
        var rv = rotateVec(h.vec, rotX, rotY);
        var p = project3D(rv, cx, cy, radius);
        return { idx: idx, hub: h, x: p.x, y: p.y, z: rv[2], s: p.s };
      });
      var sorted = projectedHubs.slice().sort(function (a, b) { return a.z - b.z; });

      sorted.forEach(function (item) {
        var front = item.z > -0.15;
        var isHov = item.idx === hoveredHubIdx;
        var h = item.hub;
        var dotR = (isHov ? 6.5 : h.primary ? 5.2 : 3.6) * (front ? item.s : 0.85);

        ctx.globalAlpha = front ? 1 : 0.25;
        ctx.beginPath();
        ctx.arc(item.x, item.y, dotR, 0, Math.PI * 2);
        ctx.fillStyle = h.primary ? '#2dd4bf' : isHov ? '#a78bfa' : '#38bdf8';
        ctx.fill();

        if (front) {
          ctx.beginPath();
          ctx.arc(item.x, item.y, dotR * 2.3, 0, Math.PI * 2);
          ctx.strokeStyle = h.primary ? 'rgba(45, 212, 191, 0.48)' : 'rgba(56, 189, 248, 0.35)';
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.font = (isHov || h.primary ? '500 11px' : '400 10px') + ' "Space Grotesk", sans-serif';
          ctx.fillStyle = isHov ? '#ffffff' : 'rgba(240, 246, 255, 0.85)';
          ctx.fillText(h.label, item.x + 10, item.y + 3);
        }
        ctx.globalAlpha = 1;
      });
    }

    // Pointer Drag-to-Spin + Hover Hub Tooltip + Click-to-Jump
    canvas.addEventListener('pointerdown', function (e) {
      dragging = true;
      dragDistance = 0;
      lastPx = e.clientX;
      lastPy = e.clientY;
      velY = 0;
      velX = 0;
      if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', function (e) {
      var rect = canvas.getBoundingClientRect();
      var mx = e.clientX - rect.left;
      var my = e.clientY - rect.top;

      if (dragging) {
        var dx = e.clientX - lastPx;
        var dy = e.clientY - lastPy;
        dragDistance += Math.abs(dx) + Math.abs(dy);
        rotY += dx * 0.0075;
        rotX = Math.max(-1.05, Math.min(1.05, rotX + dy * 0.0065));
        velY = dx * 0.004;
        velX = dy * 0.003;
        lastPx = e.clientX;
        lastPy = e.clientY;
        if (reduced) drawGlobe(false);
        return;
      }

      var found = -1;
      for (var i = 0; i < projectedHubs.length; i++) {
        var item = projectedHubs[i];
        if (item.z < -0.15) continue;
        var dist = Math.hypot(mx - item.x, my - item.y);
        if (dist < 24) {
          found = item.idx;
          break;
        }
      }
      hoveredHubIdx = found;
      if (hubTooltip) {
        if (found !== -1) {
          var h = hubs[found];
          var pItem = projectedHubs.find(function (x) { return x.idx === found; });
          hubTooltip.innerHTML = '<strong>' + h.label + '</strong><span>' + h.focus + '</span>';
          hubTooltip.style.left = Math.min(cw - 110, Math.max(110, pItem.x)) + 'px';
          hubTooltip.style.top = Math.max(70, pItem.y - 14) + 'px';
          hubTooltip.classList.add('show');
          canvas.style.cursor = 'pointer';
        } else {
          hubTooltip.classList.remove('show');
          canvas.style.cursor = 'grab';
        }
      }
      if (reduced) drawGlobe(false);
    });

    canvas.addEventListener('pointerup', function () {
      if (dragging && dragDistance < 6 && hoveredHubIdx !== -1) {
        selectCountryTab(hubs[hoveredHubIdx].tab);
        var mktSec = document.getElementById('markets');
        if (mktSec) mktSec.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      }
      dragging = false;
      if (velY === 0) velY = 0.0028;
    });

    canvas.addEventListener('pointerleave', function () {
      dragging = false;
      hoveredHubIdx = -1;
      if (hubTooltip) hubTooltip.classList.remove('show');
    });

    function globeFrame() {
      if (!globeInView || document.hidden) {
        rafId = null;
        return;
      }
      if (!dragging) {
        if (hoveredHubIdx === -1) {
          rotY += velY;
          rotX = Math.max(-1.05, Math.min(1.05, rotX + velX));
        }
        // Gently ease inertia back to steady orbit
        velY += (0.0028 - velY) * 0.03;
        velX *= 0.92;
      }
      drawGlobe(true);
      rafId = requestAnimationFrame(globeFrame);
    }

    resizeGlobe();
    window.addEventListener('resize', resizeGlobe);

    if (reduced) {
      drawGlobe(false);
    } else {
      if ('IntersectionObserver' in window) {
        var gIO = new IntersectionObserver(function (entries) {
          globeInView = entries[0].isIntersecting;
          if (globeInView && !rafId) globeFrame();
        }, { threshold: 0.05 });
        gIO.observe(canvas);
      }
      document.addEventListener('visibilitychange', function () {
        if (!document.hidden && globeInView && !rafId) globeFrame();
      });
      globeFrame();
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
        desc: 'Before spending a dollar on traffic or outreach, your digital presence must win instant international buyer trust. We build fast, SEO-architected, 3D-animated websites and commercial sales decks.',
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
        if (next === 5) generateLiveRoadmap();
        else showWizardStep(next);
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
      blueprintBox.innerHTML = '<div style="padding:20px;color:var(--accent);">Generating your tailored multi-country roadmap &amp; pricing estimate&hellip;</div>';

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
            '<h3 style="font-family:var(--serif);font-size:30px;font-weight:500;margin-bottom:6px;">' + bp.recommendedModel + '</h3>' +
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
            '<span class="live-dot" style="background:' + (data.isDeskOpen ? 'var(--live)' : 'var(--accent)') + '"></span>' +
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
