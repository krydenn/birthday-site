/* ═══════════════════════════════════════════════════════════════════
   PINK TULIP BIRTHDAY  ·  interactions & animation engine
   Vanilla JS, no libraries. Everything below is safe to host on
   GitHub Pages.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ✏️ EDIT ME — the five tulip notes ........................................
     A written note is { title, body }.
     A song note is { song: 'sure' } — the key points at a track in
     js/songs.js (title, artist, trimmed mp3, and real-time lyrics).
     Keep the array order in step with the data-note numbers in index.html.
     ═══════════════════════════════════════════════════════════════════════ */
  const NOTES = [
    {
      title: `Mi primer cumplido hacia ti.`,
      body: `En 2022 decía que me gustaban tus labios sin haberlos probado aún. Ahora que ya los probé, me encantan y siempre serán mi cosa favorita en el mundo.`
    },
    { song: `sure` },
    { song: `stuck` },
    { song: `cupid` },
    { song: `october` }
  ];

  const TULIP_SONGS = window.TULIP_SONGS || {};

  /* helpers – no dependencies */
  const doc = document;
  const root = doc.documentElement;
  const $ = (selector, scope = doc) => scope.querySelector(selector);
  const $$ = (selector, scope = doc) => Array.from(scope.querySelectorAll(selector));
  const pad2 = (n) => String(n).padStart(2, '0');
  const rand = (min, max) => min + Math.random() * (max - min);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // Motion is ON by default for this gift site — even if the device's system
  // "reduce motion" switch is enabled. A visible sparkle button (bottom right)
  // turns it off for anyone who prefers a calmer page; the choice is remembered.
  let motionOff = root.classList.contains('motion-off');

  const haptic = (pattern = 8) => {
    try {
      if (typeof navigator.vibrate === 'function') navigator.vibrate(pattern);
    } catch (_) { /* haptics are a bonus, never a requirement */ }
  };

  const store = {
    get(key) {
      try { return window.localStorage.getItem(key); } catch (_) { return null; }
    },
    set(key, value) {
      try { window.localStorage.setItem(key, value); } catch (_) { /* private mode etc. */ }
    }
  };

  /* ────────────────────────────────────────────────
     AMBIENCE  ·  stars, petals & fireflies are created in JS so the
     HTML stays readable and the fields can be paused off-screen.
     ──────────────────────────────────────────────── */
  function makeStars(container, count, className, options = {}) {
    if (!container) return;
    const { top = 80, minSize = 1.5, maxSize = 3.2, minDur = 2.8, maxDur = 5.5 } = options;
    const fragment = doc.createDocumentFragment();
    for (let i = 0; i < count; i += 1) {
      const star = doc.createElement('span');
      star.className = className;
      star.style.setProperty('--x', `${rand(2, 98).toFixed(2)}%`);
      star.style.setProperty('--y', `${rand(2, top).toFixed(2)}%`);
      star.style.setProperty('--s', `${rand(minSize, maxSize).toFixed(2)}px`);
      star.style.setProperty('--dur', `${rand(minDur, maxDur).toFixed(2)}s`);
      star.style.setProperty('--delay', `${(-rand(0, maxDur)).toFixed(2)}s`);
      fragment.appendChild(star);
    }
    container.appendChild(fragment);
  }

  function makePetals(container, count, colors) {
    if (!container) return;
    const fragment = doc.createDocumentFragment();
    for (let i = 0; i < count; i += 1) {
      const petal = doc.createElement('span');
      petal.className = 'petal';
      const duration = rand(11, 19);
      petal.style.setProperty('--x', `${rand(-4, 104).toFixed(2)}%`);
      petal.style.setProperty('--w', `${rand(8, 15).toFixed(1)}px`);
      petal.style.setProperty('--c', pick(colors));
      petal.style.setProperty('--dur', `${duration.toFixed(2)}s`);
      petal.style.setProperty('--delay', `${(-rand(0, duration)).toFixed(2)}s`);
      petal.style.setProperty('--drift', `${rand(-38, 56).toFixed(0)}px`);
      petal.style.setProperty('--o', rand(0.5, 0.86).toFixed(2));
      fragment.appendChild(petal);
    }
    container.appendChild(fragment);
  }

  function makeFireflies(container, count) {
    if (!container) return;
    const fragment = doc.createDocumentFragment();
    for (let i = 0; i < count; i += 1) {
      const firefly = doc.createElement('span');
      firefly.className = 'firefly';
      firefly.style.setProperty('--x', `${rand(6, 94).toFixed(2)}%`);
      firefly.style.setProperty('--y', `${rand(24, 82).toFixed(2)}%`);
      firefly.style.setProperty('--dur', `${rand(3.6, 7).toFixed(2)}s`);
      firefly.style.setProperty('--delay', `${(-rand(0, 7)).toFixed(2)}s`);
      fragment.appendChild(firefly);
    }
    container.appendChild(fragment);
  }

  // Pause decorative loops whenever they are far outside the viewport.
  function pauseWhenOffscreen(element, className = 'is-paused') {
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => element.classList.toggle(className, !entry.isIntersecting));
    }, { rootMargin: '120px 0px' });
    observer.observe(element);
  }

  /* ────────────────────────────────────────────────
     DOM HEARTS  ·  tiny, transform-only bursts from taps
     ──────────────────────────────────────────────── */
  const fxLayer = $('#fx');
  const heartColors = ['#ff7fac', '#ff9fc4', '#ffb7d1', '#f0568b', '#ffd3a1', '#ffffff'];
  let lastHeartBurst = 0;

  function spawnHeart(x, y, options = {}) {
    if (!fxLayer || motionOff) return;
    const {
      count = 1, dx = rand(-56, 56), dy = rand(-110, -60), spin = rand(-40, 40),
      size = rand(14, 24), duration = rand(0.8, 1.25), color = pick(heartColors)
    } = options;

    for (let i = 0; i < count; i += 1) {
      const node = doc.createElement('span');
      node.className = 'fx__heart';
      node.style.left = `${x}px`;
      node.style.top = `${y}px`;
      node.style.setProperty('--dx', `${dx + rand(-18, 18)}px`);
      node.style.setProperty('--dy', `${dy + rand(-20, 20)}px`);
      node.style.setProperty('--r', `${spin + rand(-22, 22)}deg`);
      node.style.setProperty('--s', rand(0.7, 1.3).toFixed(2));
      node.style.setProperty('--size', `${(size * rand(0.78, 1.12)).toFixed(1)}px`);
      node.style.setProperty('--dur', `${(duration * rand(0.85, 1.15)).toFixed(2)}s`);
      node.style.setProperty('--c', color);
      node.innerHTML = '<svg viewBox="0 0 24 24"><use href="#i-heart"></use></svg>';
      fxLayer.appendChild(node);
      window.setTimeout(() => node.remove(), 1600);
    }
  }

  function heartBurstAt(x, y, amount = 3) {
    if (motionOff) return;
    spawnHeart(x, y, { count: amount });
  }

  function bindBackgroundHearts(section, amount) {
    if (!section) return;
    section.addEventListener('pointerdown', (event) => {
      if (!event.isPrimary || motionOff) return;
      if (event.target.closest('a, button, [role="button"], input, textarea, select')) return;
      const now = performance.now();
      if (now - lastHeartBurst < 80) return;
      lastHeartBurst = now;
      heartBurstAt(event.clientX, event.clientY, amount);
    }, { passive: true });
  }

  /* ────────────────────────────────────────────────
     CONFETTI  ·  one shared canvas, capped at 2× DPR
     ──────────────────────────────────────────────── */
  const Confetti = (() => {
    const canvas = $('#confetti');
    const ctx = canvas ? canvas.getContext('2d') : null;
    const palette = ['#ff7fac', '#ff9fc4', '#ffb7d1', '#ffd9e6', '#fff5ea', '#ffd68a', '#f0568b', '#a9d2b2'];
    const shapes = ['petal', 'petal', 'ribbon', 'circle', 'petal'];
    let width = 0, height = 0, dpr = 1, particles = [], raf = 0, running = false, lastTime = 0;

    function resize() {
      if (!canvas || !ctx) return;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function burst(x, y, options = {}) {
      if (!ctx || motionOff) return;
      const { count = 70, spread = 1, lift = 1, force = true } = options;
      for (let i = 0; i < count; i += 1) {
        if (particles.length > 270) break;
        const angle = -Math.PI / 2 + rand(-0.95, 0.95) * spread;
        const speed = rand(260, 760) * lift;
        particles.push({
          x: x + rand(-12, 12),
          y: y + rand(-8, 8),
          vx: Math.cos(angle) * speed + rand(-70, 70),
          vy: Math.sin(angle) * speed,
          gravity: rand(760, 1060),
          rotation: rand(0, Math.PI * 2),
          spin: rand(-11, 11),
          size: rand(4.5, 10.5),
          ratio: rand(0.45, 0.9),
          color: pick(palette),
          shape: pick(shapes),
          life: rand(2.1, 3.4),
          age: 0,
          sway: rand(0, Math.PI * 2),
          swaySpeed: rand(1.2, 3)
        });
      }
      if (force) {
        // Drop particles that have drifted out of bounds when the screen resized.
        particles = particles.filter((p) => p.x > -60 && p.x < width + 60 && p.y < height + 80);
      }
      if (!running) {
        running = true;
        lastTime = performance.now();
        raf = window.requestAnimationFrame(tick);
      }
    }

    function tick(now) {
      const dt = Math.min(0.034, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      ctx.clearRect(0, 0, width, height);
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.age += dt;
        if (p.age >= p.life) { particles.splice(i, 1); continue; }
        p.vy += p.gravity * dt;
        p.vx *= Math.exp(-0.75 * dt);
        p.vy *= Math.exp(-0.32 * dt);
        p.x += p.vx * dt + Math.sin(p.age * p.swaySpeed + p.sway) * 0.55;
        p.y += p.vy * dt;
        p.rotation += p.spin * dt;
        const alpha = Math.min(1, (p.life - p.age) / 0.5);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        if (p.shape === 'petal') {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * p.ratio, 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'ribbon') {
          ctx.fillRect(-p.size * 0.55, -p.size * 0.22, p.size * 1.1, p.size * 0.44);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.36, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      if (particles.length) {
        raf = window.requestAnimationFrame(tick);
      } else {
        running = false;
        raf = 0;
        ctx.clearRect(0, 0, width, height);
      }
    }

    function clear() {
      particles = [];
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      running = false;
      if (ctx) ctx.clearRect(0, 0, width, height);
    }

    if (ctx) resize();
    window.addEventListener('resize', resize, { passive: true });
    return { burst, clear, resize };
  })();

  /* ────────────────────────────────────────────────
     MUSIC  ·  a tiny original music-box lullaby, synthesised live.
     No audio files to download and no copyright worries.
     ──────────────────────────────────────────────── */
  const Music = (() => {
    const AC = window.AudioContext || window.webkitAudioContext;
    const BPM = 82;
    const BEAT = 60 / BPM;
    const BEATS_PER_BAR = 3;
    const TOTAL_BEATS = 24;
    let ctx = null;
    let master = null;
    let delay = null;
    let timer = null;
    let playing = false;
    let nextLoop = 0;

    /* An original 3/4 music-box melody (F major). [beats, MIDI note | null] */
    const melody = [
      [1, 81], [.5, 84], [.5, 81], [1, 77],   // A  C  A  F
      [1, 79], [.5, 81], [.5, 79], [1, 77],   // G  A  G  F
      [1, 84], [.5, 86], [.5, 84], [1, 81],   // C  D  C  A
      [1, 79], [.5, 77], [.5, 79], [1, 84],   // G  F  G  C
      [1, 81], [.5, 84], [.5, 86], [1, 89],   // A  C  D  F
      [1, 86], [.5, 84], [.5, 81], [1, 84],   // D  C  A  C
      [1, 82], [.5, 84], [.5, 82], [1, 77],   // Bb C  Bb F
      [1.5, 79], [.5, 81], [1, 84]            // G  A  C
    ];
    /* Soft bass roots: F  F  C  C  Dm Dm Bb F */
    const bass = [53, 53, 48, 48, 50, 50, 46, 53];

    const events = [];
    let cursor = 0;
    melody.forEach(([beats, midi]) => {
      if (midi !== null) events.push({ beat: cursor, midi, beats, kind: 'melody' });
      cursor += beats;
    });
    bass.forEach((midi, index) => {
      events.push({ beat: index * BEATS_PER_BAR, midi, beats: 2.7, kind: 'bass' });
    });

    function makeBus() {
      const m = ctx.createGain();
      m.gain.value = 0.0001;
      m.connect(ctx.destination);

      const d = ctx.createDelay(1.2);
      d.delayTime.value = 0.32;
      const feedback = ctx.createGain();
      feedback.gain.value = 0.2;
      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 2500;
      const wet = ctx.createGain();
      wet.gain.value = 0.22;
      d.connect(lowpass);
      lowpass.connect(feedback);
      feedback.connect(d);
      lowpass.connect(wet);
      wet.connect(m);

      return { master: m, delay: d };
    }

    function scheduleNote(time, midi, beats, kind) {
      if (!ctx || !master) return;
      const frequency = 440 * Math.pow(2, (midi - 69) / 12);
      const hold = kind === 'bass' ? 2.2 : 1.72;
      const end = time + Math.max(0.55, beats * BEAT * hold);
      const gain = kind === 'bass' ? 0.042 : 0.095;
      const partials = kind === 'bass'
        ? [[1, 1], [2, 0.1]]
        : [[1, 1], [2, 0.24], [3, 0.07]];

      partials.forEach(([multiple, amount], index) => {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = frequency * multiple;
        env.gain.setValueAtTime(0.0001, time);
        env.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain * amount), time + 0.012);
        env.gain.exponentialRampToValueAtTime(0.0001, end + index * 0.08);
        osc.connect(env);
        env.connect(master);
        if (delay) env.connect(delay);
        osc.start(time);
        osc.stop(end + 0.2);
      });
    }

    function scheduleLoop(loopStart) {
      events.forEach((event) => {
        scheduleNote(loopStart + event.beat * BEAT, event.midi, event.beats, event.kind);
      });
    }

    function tick() {
      if (!ctx || !playing) return;
      const horizon = ctx.currentTime + 0.7;
      while (nextLoop < horizon) {
        scheduleLoop(nextLoop);
        nextLoop += TOTAL_BEATS * BEAT;
      }
    }

    function start() {
      if (!AC) return false;
      if (playing) return true;
      try {
        if (!ctx) ctx = new AC();
        if (ctx.state === 'suspended') ctx.resume();
        const bus = makeBus();
        master = bus.master;
        delay = bus.delay;
        const now = ctx.currentTime;
        master.gain.setValueAtTime(0.0001, now);
        master.gain.exponentialRampToValueAtTime(0.15, now + 0.7);
        playing = true;
        nextLoop = now + 0.12;
        tick();
        timer = window.setInterval(tick, 120);
        return true;
      } catch (_) {
        playing = false;
        return false;
      }
    }

    function stop() {
      if (!playing) return;
      playing = false;
      if (timer) { clearInterval(timer); timer = null; }
      const oldMaster = master;
      const oldDelay = delay;
      master = null;
      delay = null;
      if (ctx && oldMaster) {
        const now = ctx.currentTime;
        oldMaster.gain.cancelScheduledValues(now);
        oldMaster.gain.setTargetAtTime(0.0001, now, 0.06);
        window.setTimeout(() => {
          try { oldDelay && oldDelay.disconnect(); } catch (_) {}
          try { oldMaster.disconnect(); } catch (_) {}
        }, 750);
      }
    }

    /* Little sparkle gestures layered on top of the lullaby. */
    function chime(kind) {
      if (!playing || !ctx || !master) return;
      const recipes = {
        open: [77, 81, 84, 89],
        wish: [84, 88, 91, 96, 98],
        love: [84, 88, 91],
        note: [81, 84, 89],
        letter: [81, 84, 86, 89]
      };
      const notes = recipes[kind] || recipes.love;
      const startAt = ctx.currentTime + 0.03;
      notes.forEach((midi, index) => {
        scheduleNote(startAt + index * 0.09, midi, 1.1, 'melody');
      });
    }

    function handleVisibility() {
      if (!ctx) return;
      if (doc.hidden) {
        if (timer) { clearInterval(timer); timer = null; }
      } else if (playing) {
        if (ctx.state === 'suspended') ctx.resume();
        nextLoop = Math.max(nextLoop, ctx.currentTime + 0.16);
        if (!timer) {
          tick();
          timer = window.setInterval(tick, 120);
        }
      }
    }

    doc.addEventListener('visibilitychange', handleVisibility);

    return {
      get supported() { return Boolean(AC); },
      get playing() { return playing; },
      start,
      stop,
      chime
    };
  })();

  /* ────────────────────────────────────────────────
     GATE  ·  unwrap the surprise
     ──────────────────────────────────────────────── */
  const gate = $('#gate');
  const site = $('#site');
  const openGift = $('#openGift');
  const heroTitle = $('#hero-title');
  const soundToggle = $('#soundToggle');
  const motionToggle = $('#motionToggle');
  let gateOpened = false;
  let soundOn = store.get('tulip-birthday-sound') !== 'off';

  // Keep the story behind the gift out of the tab order until it is opened.
  // (The attributes live in JS so the <noscript> fallback still works.)
  if (gate && site) {
    site.setAttribute('inert', '');
    site.setAttribute('aria-hidden', 'true');
  }

  function syncSoundUI() {
    if (!soundToggle) return;
    const on = Music.playing;
    soundToggle.classList.toggle('is-muted', !on);
    soundToggle.setAttribute('aria-pressed', String(on));
    soundToggle.setAttribute('aria-label', on ? 'Pause music' : 'Play music');
    soundToggle.title = on ? 'Pause music' : 'Play music';
  }

  function syncMotionUI() {
    if (!motionToggle) return;
    motionToggle.classList.toggle('is-off', motionOff);
    motionToggle.setAttribute('aria-pressed', String(!motionOff));
    motionToggle.setAttribute('aria-label', motionOff ? 'Turn animations on' : 'Turn animations off');
    motionToggle.title = motionOff ? 'Turn animations on' : 'Turn animations off';
  }

  function setMotion(off) {
    const next = Boolean(off);
    if (next === motionOff) {
      syncMotionUI();
      return;
    }
    motionOff = next;
    root.classList.toggle('motion-off', motionOff);
    store.set('tulip-birthday-motion', motionOff ? 'off' : 'on');

    if (motionOff) {
      Confetti.clear();
      heroLayers.forEach((layer) => { layer.style.transform = 'translate3d(0, 0, 0)'; });
      $$('.reveal').forEach((el) => el.classList.add('is-visible'));
      if (hero) {
        hero.style.setProperty('--hero-p', '0');
        hero.classList.remove('is-parallax');
      }
      finishLightboxGhost(false);
      finishLightboxCloseGhost();
    } else {
      if (hero) {
        const rect = hero.getBoundingClientRect();
        hero.classList.toggle('is-parallax', rect.bottom > 0 && rect.top < window.innerHeight);
      }
      requestScrollFrame();
    }
    haptic(6);
    syncMotionUI();
  }

  function finishGate() {
    if (!gate) return;
    gate.classList.add('is-hidden');
    gate.setAttribute('inert', '');
    root.classList.remove('is-locked');
    // Kicks off the little "settle" of the meadow illustration.
    if (site) site.classList.add('is-revealed');
  }

  function openSite() {
    if (gateOpened || !gate) return;
    gateOpened = true;
    haptic(14);

    // Starting audio inside the click gesture keeps iOS happy.
    if (soundOn && Music.supported) {
      const started = Music.start();
      if (!started) soundOn = false;
    }
    syncSoundUI();

    site.removeAttribute('inert');
    site.removeAttribute('aria-hidden');
    site.classList.add('is-ready');
    // Move focus into the story before the gate becomes hidden from assistive tech.
    if (heroTitle) heroTitle.focus({ preventScroll: true });
    gate.classList.add('is-opening');
    gate.setAttribute('aria-hidden', 'true');
    gate.setAttribute('inert', '');

    // tiny pop of confetti around the gift
    const w = window.innerWidth;
    const h = window.innerHeight;
    Confetti.burst(w / 2, h * 0.58, { count: 54, spread: 0.8, lift: 1.05 });
    Music.chime('open');
    haptic([10, 35, 14]);

    const delay = motionOff ? 80 : 1260;
    window.setTimeout(finishGate, delay);
  }

  if (openGift) {
    openGift.addEventListener('click', openSite);
  }

  // Escape should not dismiss the birthday before it has been opened.
  if (gate) {
    gate.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') event.preventDefault();
    });
  }

  if (soundToggle) {
    if (!Music.supported) {
      soundToggle.hidden = true;
    } else {
      soundToggle.addEventListener('click', () => {
        if (Music.playing) {
          Music.stop();
          soundOn = false;
        } else {
          const started = Music.start();
          soundOn = started;
          if (started) haptic(8);
        }
        store.set('tulip-birthday-sound', soundOn ? 'on' : 'off');
        syncSoundUI();
      });
    }
  }

  if (motionToggle) {
    motionToggle.addEventListener('click', () => setMotion(!motionOff));
  }

  /* ────────────────────────────────────────────────
     SCROLL PROGRESS + HERO PARALLAX
     ──────────────────────────────────────────────── */
  const progressBar = $('#progressBar');
  const progressPetal = $('#progressPetal');
  const hero = $('.hero');
  const heroLayers = $$('.hero__layer', hero || doc);
  let scrollTicking = false;

  function updateScrollFrame() {
    scrollTicking = false;
    const y = window.scrollY || window.pageYOffset || 0;
    const max = Math.max(1, doc.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, y / max));
    if (progressBar) progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    if (progressPetal) {
      const travel = Math.max(0, window.innerWidth - 13);
      progressPetal.style.transform = `translate3d(${(progress * travel).toFixed(1)}px, 0, 0)`;
    }

    if (hero) {
      if (motionOff) {
        hero.style.setProperty('--hero-p', '0');
      } else {
        // Stays visible at the top, then lifts and fades as the next chapter arrives.
        const raw = Math.min(1, Math.max(0, y / Math.max(1, hero.offsetHeight * .86)));
        hero.style.setProperty('--hero-p', Math.pow(raw, 1.5).toFixed(3));
      }
    }

    if (hero && !motionOff && y < hero.offsetHeight) {
      // data-speed keeps distant layers slow and foreground layers lively.
      heroLayers.forEach((layer) => {
        const speed = parseFloat(layer.dataset.speed || '0');
        layer.style.transform = `translate3d(0, ${(y * speed).toFixed(2)}px, 0)`;
      });
    }
  }

  function requestScrollFrame() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateScrollFrame);
  }

  window.addEventListener('scroll', requestScrollFrame, { passive: true });
  window.addEventListener('resize', requestScrollFrame, { passive: true });
  if ('IntersectionObserver' in window && hero) {
    new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        hero.classList.toggle('is-parallax', entry.isIntersecting && !motionOff);
        if (!entry.isIntersecting) {
          heroLayers.forEach((layer) => { layer.style.transform = 'translate3d(0, 0, 0)'; });
        }
      });
    }, { rootMargin: '80px 0px' }).observe(hero);
  }

  /* ────────────────────────────────────────────────
     REVEAL-ON-SCROLL
     ──────────────────────────────────────────────── */
  function initReveals() {
    const reveals = $$('.reveal');
    if (!reveals.length) return;
    if (motionOff || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    reveals.forEach((el) => observer.observe(el));
  }

  /* ────────────────────────────────────────────────
     GALLERY  ·  snap rail, dots, keyboard + mouse drag
     ──────────────────────────────────────────────── */
  const rail = $('#memoryRail');
  const cards = rail ? $$('.memory-card', rail) : [];
  const dotsWrap = $('#memoryDots');
  const railPrev = $('#railPrev');
  const railNext = $('#railNext');
  const photoData = cards.map((card) => {
    const img = $('img', card);
    const cap = $('.memory-card__cap', card);
    const date = $('.memory-card__date', card);
    return {
      src: img ? img.getAttribute('src') : '',
      alt: img ? img.getAttribute('alt') : '',
      caption: cap ? cap.textContent.trim() : '',
      date: date ? date.textContent.trim() : ''
    };
  });
  let currentMemory = 0;
  let dots = [];
  let railRaf = 0;
  let suppressRailClickUntil = 0;

  function updateRailActive(index, force = false) {
    if (!cards.length) return;
    const next = Math.max(0, Math.min(cards.length - 1, index));
    if (!force && next === currentMemory) return;
    currentMemory = next;
    cards.forEach((card, i) => card.classList.toggle('is-current', i === next));
    dots.forEach((dot, i) => {
      if (i === next) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  }

  function measureRailActive() {
    railRaf = 0;
    if (!rail || !cards.length) return;
    const railRect = rail.getBoundingClientRect();
    const center = railRect.left + railRect.width / 2;
    let closest = 0;
    let closestDistance = Infinity;
    cards.forEach((card, i) => {
      const rect = card.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - center);
      if (distance < closestDistance) { closestDistance = distance; closest = i; }
    });
    updateRailActive(closest);
  }

  function initGallery() {
    if (!rail || !cards.length) return;
    if (dotsWrap && cards.length > 9) dotsWrap.classList.add('is-many');

    if (dotsWrap) {
      cards.forEach((_, i) => {
        const dot = doc.createElement('button');
        dot.type = 'button';
        dot.className = 'memory-dot';
        dot.setAttribute('aria-label', `Go to memory ${i + 1}`);
        dot.innerHTML = '<span></span>';
        dot.addEventListener('click', () => {
          goToMemory(i);
          haptic(6);
        });
        dotsWrap.appendChild(dot);
        dots.push(dot);
      });
    }
    updateRailActive(0, true);

    rail.addEventListener('scroll', () => {
      if (railRaf) return;
      railRaf = window.requestAnimationFrame(measureRailActive);
    }, { passive: true });

    if (railPrev) {
      railPrev.addEventListener('click', () => {
        goToMemory((currentMemory - 1 + cards.length) % cards.length);
        haptic(6);
      });
    }
    if (railNext) {
      railNext.addEventListener('click', () => {
        goToMemory((currentMemory + 1) % cards.length);
        haptic(6);
      });
    }

    rail.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToMemory(Math.min(cards.length - 1, currentMemory + 1));
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToMemory(Math.max(0, currentMemory - 1));
      } else if (event.key === 'Home') {
        event.preventDefault();
        goToMemory(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        goToMemory(cards.length - 1);
      }
    });

    // Mouse drag-to-scroll. Touch uses the browser's native, buttery scrolling.
    let drag = null;
    rail.addEventListener('pointerdown', (event) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      drag = {
        id: event.pointerId, startX: event.clientX, startScrollLeft: rail.scrollLeft,
        moved: false, captured: false
      };
    });
    rail.addEventListener('pointermove', (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = event.clientX - drag.startX;
      if (!drag.moved && Math.abs(dx) < 5) return;
      if (!drag.moved) {
        drag.moved = true;
        drag.captured = true;
        rail.classList.add('is-dragging');
        try { rail.setPointerCapture(event.pointerId); } catch (_) {}
      }
      rail.scrollLeft = drag.startScrollLeft - dx;
    });
    const endDrag = (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      const moved = drag.moved;
      if (drag.captured) {
        try { rail.releasePointerCapture(event.pointerId); } catch (_) {}
      }
      rail.classList.remove('is-dragging');
      drag = null;
      if (moved) suppressRailClickUntil = performance.now() + 180;
    };
    rail.addEventListener('pointerup', endDrag);
    rail.addEventListener('pointercancel', endDrag);
    rail.addEventListener('click', (event) => {
      if (performance.now() < suppressRailClickUntil) {
        event.preventDefault();
        event.stopPropagation();
      }
    }, true);
  }

  function goToMemory(index) {
    if (!rail || !cards.length) return;
    const next = Math.max(0, Math.min(cards.length - 1, index));
    const card = cards[next];
    const railRect = rail.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const target = rail.scrollLeft + (cardRect.left - railRect.left) - (railRect.width - cardRect.width) / 2;
    rail.scrollTo({ left: Math.max(0, target), behavior: motionOff ? 'auto' : 'smooth' });
    updateRailActive(next);
  }

  /* ────────────────────────────────────────────────
     PHOTO LIGHTBOX  ·  native <dialog>, swipe & keys
     ──────────────────────────────────────────────── */
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightboxImg');
  const lightboxCaption = $('#lightboxCaption');
  const lightboxCurrent = $('#lightboxCurrent');
  const lightboxTotal = $('#lightboxTotal');
  const lightboxClose = $('#lightboxClose');
  const lightboxPrev = $('#lightboxPrev');
  const lightboxNext = $('#lightboxNext');
  const lightboxStage = $('#lightboxStage');
  let lightboxIndex = 0;
  let lightboxClosing = false;
  let lightboxSwipe = null;
  let lightboxOpenToken = 0;

  function renderLightbox() {
    const item = photoData[lightboxIndex];
    if (!item) return;
    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt;
    }
    if (lightboxCaption) {
      lightboxCaption.textContent = item.date ? `${item.caption} · ${item.date}` : item.caption;
    }
    if (lightboxCurrent) lightboxCurrent.textContent = pad2(lightboxIndex + 1);
    if (lightboxTotal) lightboxTotal.textContent = pad2(photoData.length);
  }

  function preloadLightboxNeighbours() {
    if (photoData.length < 2) return;
    [1, -1].forEach((offset) => {
      const item = photoData[(lightboxIndex + offset + photoData.length) % photoData.length];
      const img = new Image();
      img.src = item.src;
    });
  }

  function makeLightboxGhost(item, rect) {
    const ghost = doc.createElement('img');
    ghost.className = 'lightbox__ghost';
    ghost.src = item.src;
    ghost.alt = '';
    ghost.setAttribute('aria-hidden', 'true');
    ghost.style.left = `${rect.left}px`;
    ghost.style.top = `${rect.top}px`;
    ghost.style.width = `${rect.width}px`;
    ghost.style.height = `${rect.height}px`;
    lightbox.appendChild(ghost);
    return ghost;
  }

  function finishLightboxGhost(keepHidden = false) {
    if (lightbox && lightbox._ghost) {
      const ghost = lightbox._ghost;
      lightbox._ghost = null;
      try { ghost.anim.cancel(); } catch (_) {}
      ghost.node.remove();
    }
    if (lightboxImg) lightboxImg.style.visibility = keepHidden ? 'hidden' : '';
  }

  function finishLightboxCloseGhost() {
    if (lightbox && lightbox._closeGhost) {
      const ghost = lightbox._closeGhost;
      lightbox._closeGhost = null;
      try { ghost.anim.cancel(); } catch (_) {}
      ghost.node.remove();
    }
  }

  function openLightbox(index, trigger) {
    if (!lightbox || !photoData.length || lightboxClosing || lightbox.open) return Promise.resolve();
    lightboxIndex = ((index % photoData.length) + photoData.length) % photoData.length;
    renderLightbox();
    preloadLightboxNeighbours();
    const token = ++lightboxOpenToken;
    const item = photoData[lightboxIndex];

    // The card is already showing this image, so decoding is usually instant.
    // Waiting for it means we can measure the lightbox image before the ghost flies.
    const ready = item.src ? (() => {
      const preloader = new Image();
      if (typeof preloader.decode === 'function') {
        preloader.src = item.src;
        return preloader.decode().catch(() => {});
      }
      return new Promise((resolve) => {
        preloader.onload = resolve;
        preloader.onerror = resolve;
        preloader.src = item.src;
        if (preloader.complete) resolve();
      });
    })() : Promise.resolve();

    return ready.then(() => {
      if (token !== lightboxOpenToken || lightboxClosing || !lightbox || lightbox.open) return;
      if (typeof lightbox.showModal === 'function') lightbox.showModal();
      else lightbox.setAttribute('open', '');
      root.classList.add('is-modal');

      const thumbnail = trigger ? trigger.querySelector('img') : null;
      let thumbRect = null;
      if (thumbnail) {
        const r = thumbnail.getBoundingClientRect();
        if (r.width > 8 && r.height > 8) {
          thumbRect = { left: r.left, top: r.top, width: r.width, height: r.height };
        }
      }
      const canFly = !motionOff && Boolean(thumbRect) && typeof Element.prototype.animate === 'function';
      if (canFly && lightboxImg) lightboxImg.style.visibility = 'hidden';

      // Force a style flush so the entrance transition has a starting point.
      void lightbox.offsetWidth;
      lightbox.classList.add('is-open');
      if (lightboxClose) window.setTimeout(() => lightboxClose.focus({ preventScroll: true }), 60);
      if (trigger) lightbox._returnTrigger = trigger;

      if (canFly && lightboxImg) {
        const targetRect = lightboxImg.getBoundingClientRect();
        if (targetRect.width > 2 && targetRect.height > 2) {
          const ghost = makeLightboxGhost(item, targetRect);
          const dx = thumbRect.left - targetRect.left;
          const dy = thumbRect.top - targetRect.top;
          const scale = Math.max(.05, thumbRect.width / targetRect.width);
          const anim = ghost.animate(
            [
              { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`, borderRadius: '6px', opacity: .9 },
              { transform: 'translate3d(0, 0, 0) scale(1)', borderRadius: '10px', opacity: 1 }
            ],
            { duration: 560, easing: 'cubic-bezier(.2, .8, .2, 1)' }
          );
          lightbox._ghost = { node: ghost, anim };
          anim.addEventListener('finish', () => {
            if (lightbox._ghost && lightbox._ghost.node === ghost) {
              lightbox._ghost = null;
              ghost.remove();
              if (lightboxImg) lightboxImg.style.visibility = '';
            }
          });
        } else {
          lightboxImg.style.visibility = '';
        }
      } else if (lightboxImg) {
        lightboxImg.style.visibility = '';
      }
    });
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.open || lightboxClosing) return;
    lightboxClosing = true;
    lightboxOpenToken += 1;

    let fromRect = null;
    let toRect = null;
    if (lightboxImg) {
      const r = lightboxImg.getBoundingClientRect();
      if (r.width > 8 && r.height > 8) fromRect = { left: r.left, top: r.top, width: r.width, height: r.height };
    }
    const triggerImg = lightbox._returnTrigger ? lightbox._returnTrigger.querySelector('img') : null;
    if (triggerImg) {
      const r = triggerImg.getBoundingClientRect();
      if (r.width > 8 && r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth) {
        toRect = { left: r.left, top: r.top, width: r.width, height: r.height };
      }
    }
    const canFly = !motionOff && fromRect && toRect && typeof Element.prototype.animate === 'function';

    let finished = false;
    let timer = 0;
    const finish = () => {
      if (finished) return;
      finished = true;
      window.clearTimeout(timer);
      finishLightboxCloseGhost();
      if (lightboxImg) lightboxImg.style.visibility = '';
      if (!lightbox.open) return;
      if (typeof lightbox.close === 'function') lightbox.close();
      else lightbox.removeAttribute('open');
      root.classList.remove('is-modal');
      lightboxClosing = false;
      if (lightbox._returnTrigger && lightbox._returnTrigger.isConnected) {
        lightbox._returnTrigger.focus({ preventScroll: true });
      }
      lightbox._returnTrigger = null;
    };

    lightbox.classList.remove('is-open');

    if (canFly) {
      finishLightboxGhost(true); // keep the real image hidden while the ghost flies home
      try {
        const ghost = makeLightboxGhost(photoData[lightboxIndex], fromRect);
        const dx = toRect.left - fromRect.left;
        const dy = toRect.top - fromRect.top;
        const scale = Math.max(.05, toRect.width / fromRect.width);
        const anim = ghost.animate(
          [
            { transform: 'translate3d(0, 0, 0) scale(1)', borderRadius: '10px', opacity: 1 },
            { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`, borderRadius: '6px', opacity: .86 }
          ],
          { duration: 340, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'both' }
        );
        lightbox._closeGhost = { node: ghost, anim };
        anim.addEventListener('finish', finish);
        timer = window.setTimeout(finish, 520);
      } catch (_) {
        finishLightboxCloseGhost();
        if (lightboxImg) lightboxImg.style.visibility = '';
        timer = window.setTimeout(finish, motionOff ? 0 : 380);
      }
    } else {
      finishLightboxGhost(false);
      timer = window.setTimeout(finish, motionOff ? 0 : 380);
    }
  }

  function stepLightbox(direction) {
    if (!lightbox || !lightbox.open || lightboxClosing || !photoData.length) return;
    finishLightboxGhost(false);
    lightboxIndex = (lightboxIndex + direction + photoData.length) % photoData.length;
    renderLightbox();
    preloadLightboxNeighbours();
    const dir = direction > 0 ? 1 : -1;
    if (lightboxImg && !motionOff && typeof Element.prototype.animate === 'function') {
      lightboxImg.animate(
        [
          { opacity: .35, transform: `translate3d(${dir * 24}px, 0, 0) scale(.985)` },
          { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' }
        ],
        { duration: 320, easing: 'cubic-bezier(.16, 1, .3, 1)' }
      );
    }
    if (lightboxCaption && !motionOff && typeof Element.prototype.animate === 'function') {
      lightboxCaption.animate(
        [
          { opacity: 0, transform: `translate3d(0, ${dir * 8}px, 0)` },
          { opacity: 1, transform: 'translate3d(0, 0, 0)' }
        ],
        { duration: 300, easing: 'cubic-bezier(.16, 1, .3, 1)' }
      );
    }
  }

  function initLightbox() {
    if (!lightbox) return;
    if (lightboxTotal) lightboxTotal.textContent = pad2(photoData.length);

    $$('[data-open-photo]').forEach((button) => {
      button.addEventListener('click', () => {
        openLightbox(Number(button.dataset.openPhoto) || 0, button);
        haptic(6);
      });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', () => stepLightbox(-1));
    if (lightboxNext) lightboxNext.addEventListener('click', () => stepLightbox(1));

    lightbox.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeLightbox();
    });
    lightbox.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') { event.preventDefault(); stepLightbox(1); }
      else if (event.key === 'ArrowLeft') { event.preventDefault(); stepLightbox(-1); }
    });

    if (lightboxStage) {
      lightboxStage.addEventListener('pointerdown', (event) => {
        if (event.pointerType === 'mouse') return;
        lightboxSwipe = { x: event.clientX, y: event.clientY, id: event.pointerId };
      });
      lightboxStage.addEventListener('pointerup', (event) => {
        if (!lightboxSwipe || lightboxSwipe.id !== event.pointerId) return;
        const dx = event.clientX - lightboxSwipe.x;
        const dy = event.clientY - lightboxSwipe.y;
        lightboxSwipe = null;
        if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          stepLightbox(dx < 0 ? 1 : -1);
          haptic(5);
        }
      });
      lightboxStage.addEventListener('pointercancel', () => { lightboxSwipe = null; });
    }
  }

  /* ────────────────────────────────────────────────
     TULIP NOTES  ·  bottom sheet with drag-to-dismiss
     ──────────────────────────────────────────────── */
  const noteSheet = $('#noteSheet');
  const sheetPanel = $('#sheetPanel');
  const sheetEyebrow = $('#sheetEyebrow');
  const sheetTitle = $('#sheetTitle');
  const sheetBody = $('#sheetBody');
  const sheetClose = $('#sheetClose');
  const sheetGrab = $('#sheetGrab');
  let sheetClosing = false;
  let sheetTrigger = null;
  let sheetDrag = null;
  let sheetLastDrag = 0;

  const sheetByline = $('#sheetByline');
  const sheetSong = $('#sheetSong');
  const songLyricsEl = $('#songLyrics');
  const songAudio = $('#tulipAudio');
  const songToggle = $('#songToggle');
  const songStopBtn = $('#songStop');
  const songReplayBtn = $('#songReplay');
  const songProgressFill = $('#songProgressFill');
  const songElapsed = $('#songElapsed');
  const songTotal = $('#songTotal');
  const songToggleUse = songToggle ? $('use', songToggle) : null;

  let activeSong = null;
  let songLineEls = [];
  let songActiveLine = -1;
  let songActiveWord = -1;
  let songLoopFrame = 0;
  let songAmbientWasPlaying = false;
  let songLoadedKey = '';

  function formatSongTime(seconds) {
    const safe = Number.isFinite(seconds) && seconds > 0 ? seconds : 0;
    const whole = Math.floor(safe);
    return `${Math.floor(whole / 60)}:${pad2(whole % 60)}`;
  }

  function centerSongLine(index, smooth = true) {
    if (!songLyricsEl) return;
    const entry = songLineEls[index];
    if (!entry) return;
    const target = entry.el.offsetTop - (songLyricsEl.clientHeight - entry.el.offsetHeight) / 2;
    const max = Math.max(0, songLyricsEl.scrollHeight - songLyricsEl.clientHeight);
    const top = Math.min(max, Math.max(0, target));
    if (smooth && !motionOff && typeof songLyricsEl.scrollTo === 'function') {
      songLyricsEl.scrollTo({ top, behavior: 'smooth' });
    } else {
      songLyricsEl.scrollTop = top;
    }
  }

  function setSongPlayButton() {
    if (!songAudio || !songToggle) return;
    const paused = songAudio.paused || songAudio.ended;
    const label = songAudio.ended ? 'Play the song again' : paused ? 'Play the song' : 'Pause the song';
    songToggle.setAttribute('aria-label', label);
    songToggle.title = label;
    songToggle.classList.toggle('is-playing', !paused);
    if (songToggleUse) songToggleUse.setAttribute('href', paused ? '#i-play' : '#i-pause');
  }

  function setSongProgress() {
    if (!activeSong || !songAudio) return;
    const duration = Number.isFinite(songAudio.duration) && songAudio.duration > 0
      ? songAudio.duration
      : activeSong.duration;
    const time = Math.min(duration, Math.max(0, songAudio.currentTime || 0));
    const ratio = duration > 0 ? Math.min(1, time / duration) : 0;
    if (songProgressFill) songProgressFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
    const elapsed = formatSongTime(time);
    const total = formatSongTime(duration);
    if (songElapsed && songElapsed.textContent !== elapsed) songElapsed.textContent = elapsed;
    if (songTotal && songTotal.textContent !== total) songTotal.textContent = total;
  }

  function activateSongLine(index, scroll = true) {
    if (!songLineEls.length) return;
    if (songActiveLine >= 0 && songLineEls[songActiveLine]) {
      const old = songLineEls[songActiveLine];
      old.el.classList.remove('is-active');
      old.wordEls.forEach((el) => el.classList.remove('is-sung'));
    }
    songActiveLine = Math.min(songLineEls.length - 1, Math.max(0, index));
    songActiveWord = -1;
    const next = songLineEls[songActiveLine];
    next.el.classList.add('is-active');
    if (scroll) centerSongLine(songActiveLine);
  }

  function resetSongLyrics(scroll = true) {
    songLineEls.forEach((entry) => {
      entry.el.classList.remove('is-active');
      entry.wordEls.forEach((el) => el.classList.remove('is-sung'));
    });
    songActiveLine = -1;
    songActiveWord = -1;
    if (songLineEls.length) activateSongLine(0, scroll);
  }

  function syncSongLyrics(time) {
    if (!songLineEls.length) return;
    let index = 0;
    for (let i = 0; i < songLineEls.length; i += 1) {
      if (time + 0.04 >= songLineEls[i].time) index = i;
      else break;
    }
    if (index !== songActiveLine) activateSongLine(index, true);

    const entry = songLineEls[songActiveLine];
    if (!entry) return;
    let wordIndex = -1;
    for (let i = 0; i < entry.wordTimes.length; i += 1) {
      if (time + 0.03 >= entry.wordTimes[i]) wordIndex = i;
      else break;
    }
    if (wordIndex !== songActiveWord) {
      entry.wordEls.forEach((el, i) => el.classList.toggle('is-sung', i <= wordIndex));
      songActiveWord = wordIndex;
    }
  }

  function buildSongLyrics(song) {
    if (!songLyricsEl) return;
    songLyricsEl.textContent = '';
    songLyricsEl.scrollTop = 0;
    songLineEls = [];

    if (!song.lines || !song.lines.length) {
      const empty = doc.createElement('p');
      empty.className = 'song__line is-active';
      empty.textContent = 'This little song has no lyrics yet.';
      songLyricsEl.appendChild(empty);
      songActiveLine = 0;
      songActiveWord = -1;
      return;
    }

    song.lines.forEach((line) => {
      const lineEl = doc.createElement('p');
      lineEl.className = 'song__line';
      const wordEls = [];
      const wordTimes = [];
      line.words.forEach((word) => {
        const wordEl = doc.createElement('span');
        wordEl.className = 'song__word';
        wordEl.textContent = word.text;
        lineEl.appendChild(wordEl);
        wordEls.push(wordEl);
        wordTimes.push(word.t);
      });
      songLineEls.push({ time: line.t, el: lineEl, wordEls, wordTimes });
      songLyricsEl.appendChild(lineEl);
    });

    songActiveLine = -1;
    songActiveWord = -1;
    activateSongLine(0, false);
    if (songElapsed) songElapsed.textContent = '0:00';
    if (songTotal) songTotal.textContent = formatSongTime(song.duration);
    if (songProgressFill) songProgressFill.style.transform = 'scaleX(0)';
  }

  function prepareSong(song) {
    activeSong = song;
    if (songLyricsEl) {
      songLyricsEl.setAttribute('aria-label', `Lyrics for ${song.title} by ${song.artist}`);
    }
    buildSongLyrics(song);
    setSongPlayButton();
  }

  function pauseAmbientForSong() {
    if (!Music.playing) return;
    songAmbientWasPlaying = true;
    Music.stop();
    syncSoundUI();
  }

  function resumeAmbientAfterSong() {
    const resume = songAmbientWasPlaying && soundOn && Music.supported;
    songAmbientWasPlaying = false;
    if (resume) Music.start();
    if (resume) syncSoundUI();
  }

  function resetSongPosition(scroll = true) {
    stopSongLoop();
    if (songAudio) {
      try { songAudio.pause(); } catch (_) {}
      try { songAudio.currentTime = 0; } catch (_) {}
    }
    resetSongLyrics(scroll);
    setSongProgress();
    setSongPlayButton();
  }

  function startSong(song) {
    if (!songAudio || !song) return;
    pauseAmbientForSong();
    if (songLoadedKey !== song.audio) {
      songLoadedKey = song.audio;
      songAudio.src = song.audio;
      songAudio.load();
    }
    try { songAudio.currentTime = 0; } catch (_) {}
    resetSongLyrics(false);
    setSongProgress();
    const started = songAudio.play();
    if (started && typeof started.catch === 'function') {
      started.catch(() => {
        setSongPlayButton();
      });
    }
  }

  function toggleSongPlayback() {
    if (!songAudio || !activeSong) return;
    const duration = Number.isFinite(songAudio.duration) && songAudio.duration > 0
      ? songAudio.duration
      : activeSong.duration;
    if (songAudio.ended || (duration > 0 && songAudio.currentTime >= duration - 0.06)) {
      resetSongPosition(true);
    }
    if (songAudio.paused) {
      const started = songAudio.play();
      if (started && typeof started.catch === 'function') started.catch(() => setSongPlayButton());
    } else {
      songAudio.pause();
    }
    haptic(5);
  }

  function replaySong() {
    if (!songAudio || !activeSong) return;
    resetSongPosition(true);
    const started = songAudio.play();
    if (started && typeof started.catch === 'function') started.catch(() => setSongPlayButton());
    haptic(5);
  }

  function stopSong() {
    if (!songAudio || !activeSong) return;
    resetSongPosition(true);
    haptic(6);
  }

  function startSongLoop() {
    if (songLoopFrame) return;
    songLoopFrame = window.requestAnimationFrame(drawSongFrame);
  }

  function stopSongLoop() {
    if (!songLoopFrame) return;
    window.cancelAnimationFrame(songLoopFrame);
    songLoopFrame = 0;
  }

  function drawSongFrame() {
    songLoopFrame = 0;
    if (!activeSong || !songAudio || songAudio.paused) return;
    updateSongFrame();
    songLoopFrame = window.requestAnimationFrame(drawSongFrame);
  }

  function updateSongFrame() {
    if (!activeSong || !songAudio) return;
    setSongProgress();
    syncSongLyrics(songAudio.currentTime || 0);
  }

  function initSongPlayer() {
    if (songAudio) {
      songAudio.addEventListener('play', () => {
        setSongPlayButton();
        startSongLoop();
      });
      songAudio.addEventListener('pause', () => {
        stopSongLoop();
        updateSongFrame();
        setSongPlayButton();
      });
      songAudio.addEventListener('ended', () => {
        stopSongLoop();
        updateSongFrame();
        setSongPlayButton();
      });
      songAudio.addEventListener('loadedmetadata', () => {
        updateSongFrame();
      });
      songAudio.addEventListener('error', () => {
        stopSongLoop();
        setSongPlayButton();
      });
    }
    if (songToggle) songToggle.addEventListener('click', toggleSongPlayback);
    if (songStopBtn) songStopBtn.addEventListener('click', stopSong);
    if (songReplayBtn) songReplayBtn.addEventListener('click', replaySong);
  }

  function fillSheet(index) {
    const note = NOTES[index];
    if (!note) return false;
    const song = note.song ? TULIP_SONGS[note.song] : null;
    if (note.song && !song) return false;
    if (sheetEyebrow) sheetEyebrow.textContent = `TULIP NOTE ${pad2(index + 1)}`;
    if (sheetTitle) sheetTitle.textContent = song ? song.title : note.title;
    if (sheetByline) {
      sheetByline.hidden = !song;
      sheetByline.textContent = song ? song.artist : '';
    }
    if (noteSheet) noteSheet.classList.toggle('is-song', Boolean(song));
    if (song) {
      if (sheetBody) { sheetBody.hidden = true; sheetBody.textContent = ''; }
      if (sheetSong) sheetSong.hidden = false;
      prepareSong(song);
    } else {
      activeSong = null;
      if (sheetSong) sheetSong.hidden = true;
      if (sheetBody) { sheetBody.hidden = false; sheetBody.textContent = note.body; }
    }
    return true;
  }

  function openSheet(index, trigger) {
    if (!noteSheet || sheetClosing) return;
    if (!fillSheet(index)) return;
    const note = NOTES[index];
    const song = note && note.song ? TULIP_SONGS[note.song] : null;
    sheetTrigger = trigger || null;
    if (typeof noteSheet.showModal === 'function') noteSheet.showModal();
    else noteSheet.setAttribute('open', '');
    root.classList.add('is-modal');
    void noteSheet.offsetWidth;
    noteSheet.classList.add('is-open');
    if (song && songAudio) {
      startSong(song);
      window.requestAnimationFrame(() => {
        if (activeSong) centerSongLine(0, false);
      });
    }
    if (sheetClose) window.setTimeout(() => sheetClose.focus({ preventScroll: true }), 60);
  }

  function closeSheet() {
    if (!noteSheet || !noteSheet.open || sheetClosing) return;
    sheetClosing = true;
    if (activeSong) {
      stopSongLoop();
      if (songAudio) {
        try { songAudio.pause(); } catch (_) {}
      }
      activeSong = null;
      resumeAmbientAfterSong();
    }
    noteSheet.classList.remove('is-open');
    const finish = () => {
      if (!noteSheet.open) return;
      if (typeof noteSheet.close === 'function') noteSheet.close();
      else noteSheet.removeAttribute('open');
      root.classList.remove('is-modal');
      sheetClosing = false;
      // Native dialog focus return is inconsistent with delayed closes,
      // so return to the tulip ourselves.
      if (sheetTrigger && sheetTrigger.isConnected) sheetTrigger.focus({ preventScroll: true });
      sheetTrigger = null;
    };
    if (motionOff) finish();
    else window.setTimeout(finish, 540);
  }

  function initNotes() {
    if (!noteSheet) return;
    initSongPlayer();
    $$('.tulip-pick').forEach((tulip, position) => {
      const noteIndex = Number(tulip.dataset.note ?? position) || 0;
      const note = NOTES[noteIndex];
      const song = note && note.song ? TULIP_SONGS[note.song] : null;
      if (note) {
        tulip.setAttribute('aria-label', song
          ? `Listen to ${song.title} by ${song.artist}: tulip note ${noteIndex + 1}`
          : `Read tulip note ${noteIndex + 1}: ${note.title}`);
      }

      tulip.addEventListener('click', () => {
        const index = Number(tulip.dataset.note) || 0;
        tulip.classList.remove('is-picked');
        void tulip.offsetWidth;
        tulip.classList.add('is-picked');
        window.setTimeout(() => tulip.classList.remove('is-picked'), 650);
        openSheet(index, tulip);
        haptic(8);
        if (!song) Music.chime('note');
      });
    });

    if (sheetClose) sheetClose.addEventListener('click', closeSheet);
    noteSheet.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeSheet();
    });
    noteSheet.addEventListener('click', (event) => {
      if (event.target === noteSheet) closeSheet();
    });

    if (sheetGrab) {
      sheetGrab.addEventListener('pointerdown', (event) => {
        if (!noteSheet.open || (event.pointerType === 'mouse' && event.button !== 0)) return;
        sheetDrag = { id: event.pointerId, startY: event.clientY, startTime: performance.now(), moved: 0 };
        sheetPanel.style.transition = 'none';
        try { sheetGrab.setPointerCapture(event.pointerId); } catch (_) {}
      });
      sheetGrab.addEventListener('pointermove', (event) => {
        if (!sheetDrag || event.pointerId !== sheetDrag.id) return;
        const dy = Math.max(0, event.clientY - sheetDrag.startY);
        sheetDrag.moved = Math.max(sheetDrag.moved, dy);
        sheetPanel.style.transform = `translate3d(-50%, ${dy.toFixed(1)}px, 0)`;
      });
      const endSheetDrag = (event) => {
        if (!sheetDrag || event.pointerId !== sheetDrag.id) return;
        const dy = Math.max(0, event.clientY - sheetDrag.startY);
        const elapsed = Math.max(1, performance.now() - sheetDrag.startTime);
        const velocity = dy / elapsed;
        if (sheetDrag.moved > 6) sheetLastDrag = performance.now();
        sheetPanel.style.transition = '';
        sheetPanel.style.transform = '';
        try { sheetGrab.releasePointerCapture(event.pointerId); } catch (_) {}
        sheetDrag = null;
        if (dy > 82 || (dy > 18 && velocity > 0.55)) closeSheet();
      };
      sheetGrab.addEventListener('pointerup', endSheetDrag);
      sheetGrab.addEventListener('pointercancel', () => {
        if (!sheetDrag) return;
        sheetPanel.style.transition = '';
        sheetPanel.style.transform = '';
        sheetDrag = null;
      });
      sheetGrab.addEventListener('click', (event) => {
        if (performance.now() - sheetLastDrag < 250) {
          event.preventDefault();
          return;
        }
        closeSheet();
      });
    }
  }

  /* ────────────────────────────────────────────────
     MAKE A WISH  ·  blow out each candle
     ──────────────────────────────────────────────── */
  const wishStage = $('#wishStage');
  const candles = $$('.candle');
  const wishStatus = $('#wishStatus');
  const wishMessage = $('#wishMessage');
  const relightBtn = $('#relightBtn');
  let candlesOut = 0;
  let wishMade = false;

  function blowCandle(button, index) {
    if (!button || button.classList.contains('is-out') || wishMade) return;
    button.classList.add('is-out');
    button.disabled = true;
    button.setAttribute('aria-label', `Candle ${index + 1} is blown out`);
    candlesOut += 1;
    haptic(9);

    const left = candles.length - candlesOut;
    if (left > 0) {
      if (wishStatus) {
        wishStatus.textContent = left === 1
          ? 'One little candle still glowing…'
          : `${left === 2 ? 'Two' : left} little candles still glowing…`;
      }
      return;
    }

    wishMade = true;
    if (wishStatus) wishStatus.textContent = 'Wish made. Now let it fly.';
    if (wishMessage) wishMessage.inert = false;
    if (relightBtn) relightBtn.hidden = false;
    if (wishStage) wishStage.classList.add('is-wished');

    haptic([12, 40, 18]);
    Music.chime('wish');
    const cake = $('.cake', wishStage || doc);
    if (cake) {
      const rect = cake.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height * 0.16;
      Confetti.burst(x, y, { count: 92, spread: 1.05, lift: 1.15 });
      Confetti.burst(x - 80, y + 28, { count: 32, spread: 0.8, lift: 0.95 });
      Confetti.burst(x + 80, y + 28, { count: 32, spread: 0.8, lift: 0.95 });
    }
  }

  function resetWish() {
    wishMade = false;
    candlesOut = 0;
    if (wishStage) wishStage.classList.remove('is-wished');
    if (wishMessage) wishMessage.inert = true;
    if (wishStatus) wishStatus.textContent = 'Three little candles, one big wish.';
    if (relightBtn) relightBtn.hidden = true;
    candles.forEach((button, index) => {
      button.classList.remove('is-out');
      button.disabled = false;
      button.setAttribute('aria-label', `Blow out candle ${index + 1}`);
    });
    if (candles[0]) candles[0].focus({ preventScroll: true });
    haptic(8);
  }

  function initWish() {
    candles.forEach((button, index) => {
      button.addEventListener('click', () => blowCandle(button, index));
    });
    if (relightBtn) relightBtn.addEventListener('click', resetWish);
  }

  /* ────────────────────────────────────────────────
     THE LETTER  ·  open & fold back
     ──────────────────────────────────────────────── */
  const envelope = $('#envelope');
  const letterReveal = $('#letterReveal');
  const envelopeHint = $('#envelopeHint');
  const letterCard = $('.letter-card');
  let letterTimer = 0;

  function setLetter(open) {
    if (!envelope || !letterReveal) return;
    envelope.classList.toggle('is-open', open);
    envelope.setAttribute('aria-expanded', String(open));
    envelope.setAttribute('aria-label', open ? 'Close the birthday letter' : 'Open the birthday letter');
    if (envelopeHint) envelopeHint.textContent = open ? 'tap to fold it back' : 'tap to open your letter';
    letterReveal.classList.toggle('is-open', open);
    letterReveal.inert = !open;

    window.clearTimeout(letterTimer);
    if (open) {
      haptic(8);
      Music.chime('letter');
      if (letterCard) {
        letterTimer = window.setTimeout(() => {
          if (envelope.classList.contains('is-open')) letterCard.focus({ preventScroll: true });
        }, motionOff ? 40 : 820);
      }
    }
  }

  function initLetter() {
    if (!envelope) return;
    letterReveal.inert = true;
    envelope.addEventListener('click', () => {
      setLetter(!envelope.classList.contains('is-open'));
    });
  }

  /* ────────────────────────────────────────────────
     FINALE  ·  send some love back
     ──────────────────────────────────────────────── */
  const loveButton = $('#loveButton');
  const loveResponse = $('#loveResponse');
  const replayBtn = $('#replayBtn');
  let loveSent = false;

  function sendLove() {
    if (!loveButton) return;
    const rect = loveButton.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    spawnHeart(cx, cy, { count: 8, dy: -150, dx: 0, duration: 1.1, size: 20 });
    for (let i = 0; i < 6; i += 1) {
      spawnHeart(cx + rand(-42, 42), cy + rand(-8, 8), {
        count: 1, dx: rand(-110, 110), dy: rand(-170, -80), duration: rand(1, 1.5),
        size: rand(14, 24), color: pick(heartColors)
      });
    }
    if (loveResponse) loveResponse.classList.add('is-visible');
    loveSent = true;
    loveButton.classList.remove('is-sent');
    void loveButton.offsetWidth;
    loveButton.classList.add('is-sent');
    haptic([9, 30, 9]);
    Music.chime('love');
  }

  function initFinale() {
    if (loveButton) loveButton.addEventListener('click', sendLove);
    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        haptic(6);
        window.scrollTo({ top: 0, behavior: motionOff ? 'auto' : 'smooth' });
      });
    }
    bindBackgroundHearts(hero, 3);
    const finale = $('#finale');
    if (finale) bindBackgroundHearts(finale, 3);
  }

  /* ────────────────────────────────────────────────
     AMBIENCE WIRING
     ──────────────────────────────────────────────── */
  function initAmbience() {
    const heroPetals = $('#heroPetals');
    const finalePetals = $('#finalePetals');
    makePetals(heroPetals, 10, ['#ff9fc4', '#ffb7d1', '#ffd0e2', '#f5a7c0', '#ffe3ef']);
    makePetals(finalePetals, 7, ['#ff9fc4', '#ffb7d1', '#ffd0e2', '#ffe3ef']);
    pauseWhenOffscreen(heroPetals);
    pauseWhenOffscreen(finalePetals);

    makeStars($('#wishStars'), 18, 'wish-star', { top: 86, minSize: 2, maxSize: 4, minDur: 2.8, maxDur: 5.5 });
    makeStars($('#finaleStars'), 36, 'finale-star', { top: 72, minSize: 1.4, maxSize: 3, minDur: 3, maxDur: 6 });

    const fireflies = $('#finaleFireflies');
    makeFireflies(fireflies, 10);
    pauseWhenOffscreen(fireflies);
  }

  /* ────────────────────────────────────────────────
     BOOT
     ──────────────────────────────────────────────── */
  function init() {
    initAmbience();
    initReveals();
    initGallery();
    initLightbox();
    initNotes();
    initWish();
    initLetter();
    initFinale();
    syncSoundUI();
    syncMotionUI();
    requestScrollFrame();
    window.setTimeout(requestScrollFrame, 120);
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init, { once: true });
  else init();

  // A tiny public handle for debugging in the console (not used by the UI).
  window.__tulipBirthday = {
    openLightbox,
    closeLightbox,
    openSheet,
    closeSheet,
    Music,
    Confetti,
    NOTES
  };
})();
