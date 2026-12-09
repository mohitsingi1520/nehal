/* Birthday sky: falling stars, flowers, petals, fireworks, and confetti. */
(() => {
  'use strict';
  const canvas = document.getElementById('celebration');
  const ctx = canvas.getContext('2d');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const palette = ['#ffd59b', '#ff9cbd', '#bfa8ff', '#91e4d0', '#ffc2e5', '#a9cbff'];
  let width = 1, height = 1, falling = [], sparks = [], rockets = [];
  let reduced = preference.matches, animation = 0, lastFrame = 0, time = 0, nextLaunch = 1.2;
  const random = (min, max) => min + Math.random() * (max - min);
  const limit = value => Math.max(0, Math.min(1, value));

  function resize() {
    width = innerWidth; height = innerHeight;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    falling = Array.from({ length: width < 600 ? 23 : 36 }, (_, i) => ({
      type: i % 4 === 0 ? 'flower' : i % 3 === 0 ? 'star' : 'petal',
      x: random(12, width - 12), y: random(0, height),
      size: i % 3 === 0 ? random(2, 5) : random(5, 9),
      speed: random(16, 36), phase: random(0, Math.PI * 2),
      angle: random(0, Math.PI * 2), spin: random(-.35, .35),
      alpha: random(.25, .62), color: palette[i % palette.length]
    }));
    draw();
  }
  function star(size) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const angle = i * Math.PI / 5 - Math.PI / 2;
      const radius = i % 2 ? size * .38 : size;
      const x = Math.cos(angle) * radius, y = Math.sin(angle) * radius;
      if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
    }
    ctx.closePath(); ctx.fill();
  }
  function drawFalling() {
    for (const item of falling) {
      ctx.save();
      ctx.globalAlpha = item.alpha;
      ctx.fillStyle = item.type === 'star' ? '#ffe3ad' : item.color;
      ctx.translate(item.x + Math.sin(time * .45 + item.phase) * 13, item.y);
      ctx.rotate(item.angle);
      if (item.type === 'star') star(item.size);
      else if (item.type === 'flower') {
        for (let petal = 0; petal < 5; petal++) {
          ctx.rotate(Math.PI * 2 / 5); ctx.beginPath();
          ctx.ellipse(0, -item.size * .45, item.size * .3, item.size * .5, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#ffe4ac'; ctx.beginPath(); ctx.arc(0, 0, item.size * .18, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.beginPath(); ctx.moveTo(0, -item.size);
        ctx.bezierCurveTo(item.size, -item.size * .2, item.size * .55, item.size, 0, item.size * .75);
        ctx.bezierCurveTo(-item.size * .65, item.size * .25, -item.size * .6, -item.size * .7, 0, -item.size); ctx.fill();
      }
      ctx.restore();
    }
  }
  function burst(x, y, colorIndex = Math.floor(random(0, palette.length))) {
    if (reduced) return;
    const count = width < 600 ? 52 : 78;
    for (let i = 0; i < count; i++) {
      const angle = Math.PI * 2 * i / count + random(-.045, .045);
      const speed = random(38, width < 600 ? 135 : 185);
      sparks.push({ x, y, px: x, py: y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        age: 0, life: random(1.5, 2.5), size: random(.8, 1.8),
        kind: i % 6 === 0 ? 'confetti' : 'spark', angle, spin: random(-3, 3),
        color: palette[(colorIndex + (i % 7 === 0 ? 1 : 0)) % palette.length] });
    }
    const cap = width < 600 ? 340 : 540;
    if (sparks.length > cap) sparks.splice(0, sparks.length - cap);
  }
  function skyPoint(xFraction) {
    const portrait = window.PORTRAIT_LAYOUT;
    const ceiling = portrait ? Math.min(height * .34, portrait.y - 30) : height * .25;
    return { x: Math.max(28, Math.min(width - 28, width * xFraction)), y: Math.max(52, ceiling * random(.52, .9)) };
  }
  function launch() {
    const target = skyPoint(Math.random() > .5 ? random(.08, .24) : random(.76, .92));
    const colorIndex = Math.floor(random(0, palette.length));
    rockets.push({ x: target.x + random(-35, 35), y: height * .85, target, age: 0, life: .72, colorIndex });
  }
  function update(dt) {
    time += dt;
    for (const item of falling) {
      item.y += item.speed * dt; item.angle += item.spin * dt;
      if (item.y > height + 20) { item.y = -20; item.x = random(12, width - 12); }
    }
    if (time >= nextLaunch) { launch(); nextLaunch = time + random(2.9, 4.1); }
    for (const rocket of rockets) {
      rocket.age += dt;
      if (rocket.age >= rocket.life) burst(rocket.target.x, rocket.target.y, rocket.colorIndex);
    }
    rockets = rockets.filter(rocket => rocket.age < rocket.life);
    for (const spark of sparks) {
      spark.px = spark.x; spark.py = spark.y;
      spark.x += spark.vx * dt; spark.y += spark.vy * dt;
      spark.vx *= Math.pow(.975, dt * 30); spark.vy *= Math.pow(.98, dt * 30);
      spark.vy += (spark.kind === 'confetti' ? 45 : 20) * dt;
      spark.age += dt; spark.angle += spark.spin * dt;
    }
    sparks = sparks.filter(spark => spark.age < spark.life);
  }
  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    const portrait = window.PORTRAIT_LAYOUT;
    if (portrait) {
      ctx.beginPath(); ctx.rect(0, 0, width, height);
      ctx.rect(portrait.x - 6, portrait.y - 6, portrait.width + 12, portrait.height + 12);
      ctx.clip('evenodd');
    }
    drawFalling();
    for (const rocket of rockets) {
      const p = limit(rocket.age / rocket.life), previous = Math.max(0, p - .045);
      const x = rocket.x + (rocket.target.x - rocket.x) * p;
      const y = rocket.y + (rocket.target.y - rocket.y) * (1 - (1 - p) ** 2);
      ctx.strokeStyle = palette[rocket.colorIndex]; ctx.globalAlpha = .7; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(rocket.x + (rocket.target.x - rocket.x) * previous,
        rocket.y + (rocket.target.y - rocket.y) * (1 - (1 - previous) ** 2)); ctx.lineTo(x, y); ctx.stroke();
    }
    for (const spark of sparks) {
      const alpha = Math.pow(Math.max(0, 1 - spark.age / spark.life), .8);
      ctx.globalAlpha = alpha;
      if (spark.kind === 'confetti') {
        ctx.save(); ctx.translate(spark.x, spark.y); ctx.rotate(spark.angle);
        ctx.fillStyle = spark.color; ctx.fillRect(-1.3, -3, 2.6, 6); ctx.restore();
      } else {
        ctx.strokeStyle = spark.color; ctx.lineWidth = spark.size;
        ctx.beginPath(); ctx.moveTo(spark.px, spark.py); ctx.lineTo(spark.x, spark.y); ctx.stroke();
        ctx.fillStyle = spark.color; ctx.beginPath(); ctx.arc(spark.x, spark.y, spark.size * .65, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }
  function frame(now) {
    animation = 0;
    if (reduced || document.hidden) return;
    if (now - lastFrame >= 1000 / 30) {
      const dt = Math.min(.075, (now - lastFrame) / 1000);
      lastFrame = now; update(dt); draw();
    }
    animation = requestAnimationFrame(frame);
  }
  function start() { if (!animation && !reduced && !document.hidden) { lastFrame = performance.now(); animation = requestAnimationFrame(frame); } }
  function stop() { cancelAnimationFrame(animation); animation = 0; }
  document.getElementById('wish-button').addEventListener('click', () => {
    document.getElementById('wish-feedback').textContent = 'May all your wishes come true.';
    if (!reduced) {
      for (const [i, fraction] of [.17, .5, .83].entries()) { const point = skyPoint(fraction); burst(point.x, point.y, i * 2); }
      draw(); start();
    }
  });
  document.addEventListener('pointerdown', event => {
    if (reduced || event.target.closest('button')) return;
    const portrait = window.PORTRAIT_LAYOUT;
    const y = portrait ? Math.min(event.clientY, portrait.y - 25) : event.clientY;
    burst(event.clientX, Math.max(40, y));
  });
  preference.addEventListener('change', event => {
    reduced = event.matches;
    if (reduced) { stop(); sparks = []; rockets = []; draw(); } else start();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
  window.addEventListener('resize', resize);
  window.addEventListener('pagehide', stop);
  window.addEventListener('pageshow', start);
  resize(); start();
})();
