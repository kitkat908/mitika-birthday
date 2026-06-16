/* =====================================================
   BIRTHDAY SURPRISE WEBSITE — script.js
   ===================================================== */

/* ─── PLACEHOLDER IMAGE HELPER (used in onerror) ─── */
window.placeholderImg = function(w, h, bg, text) {
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#' + bg;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#' + text;
  ctx.font = `bold ${Math.floor(h/8)}px Poppins, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Add Your Photo', w/2, h/2 - h/14);
  ctx.font = `${Math.floor(h/12)}px Poppins, sans-serif`;
  ctx.fillText('📸', w/2, h/2 + h/8);
  return canvas.toDataURL();
};

/* =====================================================
   LOADING SCREEN
   ===================================================== */
(function initLoading() {
  const screen = document.getElementById('loading-screen');
  const starsEl = document.getElementById('loading-stars');

  // Spawn small stars in loading screen
  for (let i = 0; i < 30; i++) {
    const s = document.createElement('div');
    s.style.cssText = `
      position:absolute;
      width:${2 + Math.random()*3}px;
      height:${2 + Math.random()*3}px;
      border-radius:50%;
      background:rgba(255,215,0,${0.4 + Math.random()*0.5});
      top:${Math.random()*100}%;
      left:${Math.random()*100}%;
      animation:twinkle ${1 + Math.random()*2}s ease-in-out infinite;
      animation-delay:${Math.random()*2}s;
    `;
    starsEl.appendChild(s);
  }

  const style = document.createElement('style');
  style.textContent = `@keyframes twinkle{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.2;transform:scale(0.5)}}`;
  document.head.appendChild(style);

  setTimeout(() => { screen.classList.add('hidden'); }, 3200);
})();

/* =====================================================
   HERO CANVAS — stars, hearts, particles
   ===================================================== */
(function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COLORS = ['#F9D5E5','#E6E6FA','#FFD700','#FFFFFF','#ffc6e4'];

  class Particle {
    constructor() { this.reset(true); }
    reset(init) {
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : H + 20;
      this.size = 1 + Math.random() * 3.5;
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.speedY = -(0.3 + Math.random() * 0.8);
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.alpha = 0.4 + Math.random() * 0.5;
      this.type = Math.random() < 0.15 ? 'heart' : Math.random() < 0.3 ? 'star' : 'dot';
      this.flicker = Math.random() * Math.PI * 2;
    }
    drawHeart(cx, cy, size) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(size/14, size/14);
      ctx.beginPath();
      ctx.moveTo(0,-2);
      ctx.bezierCurveTo(6,-8,12,-2,0,8);
      ctx.bezierCurveTo(-12,-2,-6,-8,0,-2);
      ctx.closePath();
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.alpha;
      ctx.fill();
      ctx.restore();
    }
    drawStar(cx, cy, size) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle = this.color;
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const angle = (i * 4 * Math.PI) / 5 - Math.PI/2;
        const r = size;
        if (i === 0) ctx.moveTo(Math.cos(angle)*r, Math.sin(angle)*r);
        else ctx.lineTo(Math.cos(angle)*r, Math.sin(angle)*r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    draw() {
      this.flicker += 0.04;
      const alpha = this.alpha * (0.75 + 0.25 * Math.sin(this.flicker));
      if (this.type === 'heart') {
        this.drawHeart(this.x, this.y, this.size * 4);
      } else if (this.type === 'star') {
        this.drawStar(this.x, this.y, this.size * 2);
      } else {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.y < -20) this.reset(false);
    }
  }

  for (let i = 0; i < 90; i++) particles.push(new Particle());

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.draw(); p.update(); });
    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
  }
  animate();
})();

/* =====================================================
   TYPEWRITER EFFECT
   ===================================================== */
(function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const phrases = [
    'Thank you for the memories.',
    'Thank you for the laughs.',
    'Thank you for always being you.',
    'Thank you for being my best friend.',
  ];
  let pi = 0, ci = 0, deleting = false, wait = 0;

  function tick() {
    if (wait > 0) { wait--; setTimeout(tick, 80); return; }
    const phrase = phrases[pi];
    if (!deleting) {
      el.textContent = phrase.slice(0, ci + 1);
      ci++;
      if (ci >= phrase.length) { deleting = true; wait = 30; }
    } else {
      el.textContent = phrase.slice(0, ci - 1);
      ci--;
      if (ci <= 0) { deleting = false; pi = (pi + 1) % phrases.length; wait = 8; }
    }
    setTimeout(tick, deleting ? 40 : 70);
  }
  setTimeout(tick, 2000);
})();

/* =====================================================
   SCROLL REVEAL
   ===================================================== */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
})();

/* =====================================================
   GALLERY LIGHTBOX
   ===================================================== */
(function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbClose = document.getElementById('lightbox-close');
  const lbBackdrop = document.getElementById('lightbox-backdrop');

  document.querySelectorAll('.lightbox-open').forEach(btn => {
    btn.addEventListener('click', () => {
      const src = btn.dataset.src;
      const caption = btn.closest('.gallery-item').dataset.caption || '';
      lbImg.src = src;
      lbImg.onerror = () => { lbImg.src = placeholderImg(600, 450, 'f0e8f0', '9070a0'); };
      lbCaption.textContent = caption;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
  lbClose.addEventListener('click', closeLightbox);
  lbBackdrop.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
})();

/* =====================================================
   BIRTHDAY CAKE — candle interactions
   ===================================================== */
(function initCake() {
  const candles = document.querySelectorAll('.candle');
  const instruction = document.getElementById('cake-instruction');
  const wishModal = document.getElementById('wish-modal');
  const wishClose = document.getElementById('wish-close-btn');
  let blown = 0;

  candles.forEach(candle => {
    candle.addEventListener('click', () => {
      if (candle.classList.contains('blown')) return;
      candle.classList.add('blown');
      // Show smoke
      const smoke = candle.querySelector('.smoke');
      smoke.classList.remove('hidden');
      setTimeout(() => smoke.classList.add('hidden'), 1800);
      blown++;
      instruction.textContent = blown < candles.length
        ? `${candles.length - blown} candle${candles.length - blown > 1 ? 's' : ''} to go... 🕯️`
        : '🎉 All candles blown! Making your wish...';
      if (blown === candles.length) {
        setTimeout(() => {
          triggerHearts(120);   //changed
          wishModal.classList.remove('hidden');
        }, 1000);
      }
    });
  });

  wishClose.addEventListener('click', () => {
    wishModal.classList.add('hidden');
    document.body.style.overflow = '';
  });
})();

/* =====================================================
   SURPRISE BUTTON & MODAL
   ===================================================== */
(function initSurprise() {
  const btn = document.getElementById('surprise-btn');
  const modal = document.getElementById('surprise-modal');
  const close = document.getElementById('surprise-modal-close');
  const backdrop = document.getElementById('surprise-backdrop');

  btn.addEventListener('click', () => {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    triggerHearts(80);  //changed
  });

  function closeModal() {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
  close.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
})();

/* =====================================================
   MUSIC CONTROL
   ===================================================== */
(function initMusic() {
  const btn = document.getElementById('music-btn');
  const audio = document.getElementById('bg-music');
  let playing = false;

  // Replace music.mp3 with your own song file
  btn.addEventListener('click', async () => {
    if (!playing) {
      try {
        await audio.play();
        playing = true;
        btn.classList.add('playing');
        btn.querySelector('.music-icon').textContent = '⏸';
        btn.querySelector('.music-label').textContent = 'Pause';
      } catch(e) {
        btn.querySelector('.music-label').textContent = 'No File';
      }
    } else {
      audio.pause();
      playing = false;
      btn.classList.remove('playing');
      btn.querySelector('.music-icon').textContent = '🎵';
      btn.querySelector('.music-label').textContent = 'Music';
    }
  });
})();

/* =====================================================
   CONFETTI ENGINE
   ===================================================== */
const confettiCanvas = document.getElementById('confetti-canvas');
const confettiCtx = confettiCanvas.getContext('2d');
let confettiPieces = [];
let confettiRunning = false;

confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;
window.addEventListener('resize', () => {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
});

const CONFETTI_COLORS = ['#F9D5E5','#E6E6FA','#FFD700','#ff9de2','#b8b8ff','#ffffa0','#ff85b3','#c3c3ff'];

class ConfettiPiece {
  constructor() {
    this.x = Math.random() * confettiCanvas.width;
    this.y = -20;
    this.w = 6 + Math.random() * 10;
    this.h = 4 + Math.random() * 6;
    this.color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    this.speedY = 2 + Math.random() * 4;
    this.speedX = (Math.random() - 0.5) * 3;
    this.rotation = Math.random() * Math.PI * 2;
    this.rotSpeed = (Math.random() - 0.5) * 0.2;
    this.alpha = 1;
    this.shape = Math.random() < 0.3 ? 'circle' : 'rect';
  }
  draw() {
    confettiCtx.save();
    confettiCtx.translate(this.x, this.y);
    confettiCtx.rotate(this.rotation);
    confettiCtx.globalAlpha = this.alpha;
    confettiCtx.fillStyle = this.color;
    if (this.shape === 'circle') {
      confettiCtx.beginPath();
      confettiCtx.arc(0, 0, this.w/2, 0, Math.PI*2);
      confettiCtx.fill();
    } else {
      confettiCtx.fillRect(-this.w/2, -this.h/2, this.w, this.h);
    }
    confettiCtx.restore();
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.rotation += this.rotSpeed;
    this.speedY += 0.05; // gravity
    if (this.y > confettiCanvas.height) this.alpha = 0;
  }
}

function triggerHearts(count = 80) {//changed
  for (let i = 0; i < count; i++) {
    confettiPieces.push(new ConfettiPiece());
  }
  if (!confettiRunning) runConfetti();
}

function runConfetti() {
  confettiRunning = true;
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiPieces = confettiPieces.filter(p => p.alpha > 0);
  confettiPieces.forEach(p => { p.draw(); p.update(); });
  if (confettiPieces.length > 0) requestAnimationFrame(runConfetti);
  else confettiRunning = false;
}

/* =====================================================
   ENDING SECTION — fireworks + cinematic text
   ===================================================== */
(function initEnding() {
  const canvas = document.getElementById('ending-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, fireworks = [], sparks = [];

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Stars bg
  let stars = [];
  for (let i = 0; i < 180; i++) {
    stars.push({
      x: Math.random(), y: Math.random(),
      size: 0.5 + Math.random() * 1.8,
      alpha: 0.3 + Math.random() * 0.6,
      flicker: Math.random() * Math.PI * 2,
    });
  }

  class Firework {
    constructor() {
      this.x = 0.2 * W + Math.random() * 0.6 * W;
      this.y = H;
      this.tx = 0.15 * W + Math.random() * 0.7 * W;
      this.ty = 0.1 * H + Math.random() * 0.4 * H;
      this.speed = 6 + Math.random() * 5;
      this.angle = Math.atan2(this.ty - this.y, this.tx - this.x);
      this.vx = Math.cos(this.angle) * this.speed;
      this.vy = Math.sin(this.angle) * this.speed;
      this.trail = [];
      this.done = false;
      this.color = `hsl(${Math.random()*360},90%,70%)`;
    }
    update() {
      this.trail.push({x: this.x, y: this.y});
      if (this.trail.length > 12) this.trail.shift();
      this.x += this.vx;
      this.y += this.vy;
      const dist = Math.hypot(this.tx - this.x, this.ty - this.y);
      if (dist < this.speed * 1.5) {
        this.done = true;
        explode(this.tx, this.ty, this.color);
      }
    }
    draw() {
      ctx.beginPath();
      this.trail.forEach((p, i) => {
        ctx.globalAlpha = i / this.trail.length * 0.7;
        if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      });
      ctx.strokeStyle = this.color;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }

  class Spark {
    constructor(x, y, color) {
      this.x = x; this.y = y;
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 5;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.alpha = 1;
      this.color = color;
      this.size = 1.5 + Math.random() * 2.5;
      this.gravity = 0.08;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vy += this.gravity;
      this.vx *= 0.97;
      this.alpha -= 0.015;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = Math.max(0, this.alpha);
      ctx.fill();
    }
  }

  function explode(x, y, color) {
    for (let i = 0; i < 55; i++) sparks.push(new Spark(x, y, color));
    triggerHearts(30);  //changed
  }

  let lastFW = 0;
  function loop(ts) {
    ctx.fillStyle = 'rgba(20,8,40,0.18)';
    ctx.fillRect(0, 0, W, H);

    // Draw stars
    stars.forEach(s => {
      s.flicker += 0.03;
      ctx.globalAlpha = s.alpha * (0.7 + 0.3 * Math.sin(s.flicker));
      ctx.beginPath();
      ctx.arc(s.x * W, s.y * H, s.size, 0, Math.PI*2);
      ctx.fillStyle = '#fff';
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Fireworks
    if (ts - lastFW > 1000) {
      fireworks.push(new Firework());
      lastFW = ts;
    }
    fireworks = fireworks.filter(f => !f.done);
    fireworks.forEach(f => { f.update(); f.draw(); });

    // Sparks
    sparks = sparks.filter(s => s.alpha > 0);
    sparks.forEach(s => { s.update(); s.draw(); });
    ctx.globalAlpha = 1;

    requestAnimationFrame(loop);
  }

  // Start ending animations when section is visible
  const io = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      requestAnimationFrame(loop);
      animateEndingText();
      io.disconnect();
    }
  }, { threshold: 0.3 });
  io.observe(document.getElementById('ending'));

  function animateEndingText() {
    const lines = ['end1','end2','end3','end4'];
    lines.forEach((id, i) => {
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.classList.add('show');
        if (i === 2) triggerHearts(60); //changed
      }, i * 2200);
    });
  }
})();

/* =====================================================
   PARALLAX — subtle hero scroll effect
   ===================================================== */
(function initParallax() {
  const hero = document.querySelector('.hero');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight * 1.5) {
      hero.style.backgroundPositionY = `${y * 0.4}px`;
    }
  }, { passive: true });
})();

/* =====================================================
   TIMELINE — stagger reveal
   ===================================================== */
(function initTimeline() {
  const items = document.querySelectorAll('.timeline-item');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  items.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    io.observe(item);
  });
})();

/* =====================================================
   SMOOTH SCROLL — hero CTA button
   ===================================================== */
document.getElementById('start-btn').addEventListener('click', (e) => {
  e.preventDefault();
  document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
});


/* =====================================================
   FLOATING ROMANTIC HEARTS
   ===================================================== */

function createFloatingHeart() {
  const hearts = ['❤️', '💕', '💖', '💗', '🫶🏻', '🤍'];

  const heart = document.createElement('div');

  heart.innerHTML =
    hearts[Math.floor(Math.random() * hearts.length)];

  heart.className = 'floating-heart';

  heart.style.left = Math.random() * 100 + 'vw';

  heart.style.fontSize =
    14 + Math.random() * 20 + 'px';

  heart.style.animationDuration =
    8 + Math.random() * 8 + 's';

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 16000);
}

setInterval(createFloatingHeart, 900);