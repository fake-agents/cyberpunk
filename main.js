/* ═══════════════════════════════════════════════════════════════
   NEXAGEN — Cyberpunk Landing Page
   JavaScript: Animations, Interactions, Canvas Grid, Stars, Reveal
   ═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ─── Animated Grid Canvas Background ───────────────────────
  const canvas = document.getElementById('grid-canvas');
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const gridState = {
    nodes: [],
  };

  function generateNodes() {
    gridState.nodes = [];
    const count = Math.floor((canvas.width * canvas.height) / 80000);
    for (let i = 0; i < count; i++) {
      gridState.nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.4 + 0.1,
        pulseSpeed: Math.random() * 0.02 + 0.005,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  generateNodes();
  window.addEventListener('resize', generateNodes);

  function drawGrid(time) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const spacing = 60;
    const drift = time * 0.008;

    ctx.strokeStyle = 'rgba(0, 240, 255, 0.04)';
    ctx.lineWidth = 0.5;
    for (let y = (drift % spacing); y < canvas.height; y += spacing) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    for (let x = (drift * 0.5 % spacing); x < canvas.width; x += spacing) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }

    const dotSpacing = spacing * 3;
    for (let x = (drift * 0.5 % dotSpacing); x < canvas.width; x += dotSpacing) {
      for (let y = (drift % dotSpacing); y < canvas.height; y += dotSpacing) {
        const pulse = Math.sin(time * 0.002 + x * 0.01 + y * 0.01) * 0.3 + 0.3;
        ctx.fillStyle = `rgba(0, 240, 255, ${pulse * 0.15})`;
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    gridState.nodes.forEach(node => {
      const pulse = Math.sin(time * node.pulseSpeed + node.phase) * 0.5 + 0.5;
      const alpha = node.alpha * pulse;
      ctx.fillStyle = `rgba(0, 240, 255, ${alpha})`;
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius * (0.8 + pulse * 0.4), 0, Math.PI * 2);
      ctx.fill();

      if (alpha > 0.2) {
        ctx.fillStyle = `rgba(0, 240, 255, ${alpha * 0.15})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * 4, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    requestAnimationFrame(drawGrid);
  }

  requestAnimationFrame(drawGrid);

  // ─── STAR FIELD ────────────────────────────────────────────
  const starCanvas = document.getElementById('star-canvas');
  const starCtx = starCanvas.getContext('2d');

  function resizeStarCanvas() {
    starCanvas.width = window.innerWidth;
    starCanvas.height = window.innerHeight;
  }

  resizeStarCanvas();
  window.addEventListener('resize', resizeStarCanvas);

  // Star colors array — multiple cyberpunk neon colors
  const starColors = [
    { r: 0, g: 240, b: 255 },     // cyan
    { r: 255, g: 0, b: 170 },     // magenta
    { r: 123, g: 45, b: 255 },    // violet
    { r: 57, g: 255, b: 20 },     // neon green
    { r: 255, g: 45, b: 123 },    // hot pink
    { r: 245, g: 255, b: 54 },    // neon yellow
    { r: 255, g: 106, b: 0 },     // electric orange
    { r: 0, g: 255, b: 136 },     // toxic green
    { r: 255, g: 255, b: 255 },   // white
    { r: 200, g: 200, b: 255 },   // pale blue
  ];

  const stars = [];
  const STAR_COUNT = 350;

  function createStars() {
    stars.length = 0;
    for (let i = 0; i < STAR_COUNT; i++) {
      const color = starColors[Math.floor(Math.random() * starColors.length)];
      const isBright = Math.random() < 0.15; // 15% are big bright stars
      stars.push({
        x: Math.random() * starCanvas.width,
        y: Math.random() * starCanvas.height,
        radius: isBright ? (Math.random() * 2 + 1.2) : (Math.random() * 1.2 + 0.3),
        color: color,
        alpha: Math.random() * 0.6 + 0.2,
        twinkleSpeed: Math.random() * 0.003 + 0.001,
        twinklePhase: Math.random() * Math.PI * 2,
        isBright: isBright,
        // Shooting star properties
        isShooting: false,
        vx: 0,
        vy: 0,
        trail: [],
      });
    }
  }

  createStars();
  window.addEventListener('resize', createStars);

  // Shooting stars
  let shootingStars = [];
  let nextShootingTime = performance.now() + 2000 + Math.random() * 4000;

  function spawnShootingStar(time) {
    const startX = Math.random() * starCanvas.width;
    const startY = Math.random() * starCanvas.height * 0.4;
    const angle = Math.PI / 6 + Math.random() * Math.PI / 4; // 30-75 degrees
    const speed = 4 + Math.random() * 6;
    const color = starColors[Math.floor(Math.random() * 5)]; // Pick from neon colors

    shootingStars.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1.0,
      decay: 0.008 + Math.random() * 0.008,
      color: color,
      trail: [],
      maxTrail: 20 + Math.floor(Math.random() * 15),
    });
  }

  function drawStars(time) {
    starCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);

    // Draw static stars
    stars.forEach(star => {
      const twinkle = Math.sin(time * star.twinkleSpeed + star.twinklePhase);
      const alpha = star.alpha * (0.5 + twinkle * 0.5);
      const { r, g, b } = star.color;

      // Main star dot
      starCtx.beginPath();
      starCtx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      starCtx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
      starCtx.fill();

      // Glow for bright stars
      if (star.isBright) {
        starCtx.beginPath();
        starCtx.arc(star.x, star.y, star.radius * 3.5, 0, Math.PI * 2);
        starCtx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.12})`;
        starCtx.fill();

        // Cross flare for brightest
        if (alpha > 0.5) {
          starCtx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.15})`;
          starCtx.lineWidth = 0.5;
          const flareLen = star.radius * 6;
          starCtx.beginPath();
          starCtx.moveTo(star.x - flareLen, star.y);
          starCtx.lineTo(star.x + flareLen, star.y);
          starCtx.stroke();
          starCtx.beginPath();
          starCtx.moveTo(star.x, star.y - flareLen);
          starCtx.lineTo(star.x, star.y + flareLen);
          starCtx.stroke();
        }
      }
    });

    // Spawn shooting stars
    if (time > nextShootingTime) {
      spawnShootingStar(time);
      nextShootingTime = time + 3000 + Math.random() * 5000;
    }

    // Draw & update shooting stars
    shootingStars = shootingStars.filter(s => {
      s.trail.unshift({ x: s.x, y: s.y });
      if (s.trail.length > s.maxTrail) s.trail.pop();

      s.x += s.vx;
      s.y += s.vy;
      s.life -= s.decay;

      const { r, g, b } = s.color;

      // Draw trail
      for (let i = 0; i < s.trail.length; i++) {
        const t = s.trail[i];
        const trailAlpha = (1 - i / s.trail.length) * s.life * 0.6;
        const trailRadius = (1 - i / s.trail.length) * 2;
        starCtx.beginPath();
        starCtx.arc(t.x, t.y, trailRadius, 0, Math.PI * 2);
        starCtx.fillStyle = `rgba(${r}, ${g}, ${b}, ${trailAlpha})`;
        starCtx.fill();
      }

      // Head glow
      starCtx.beginPath();
      starCtx.arc(s.x, s.y, 3, 0, Math.PI * 2);
      starCtx.fillStyle = `rgba(${r}, ${g}, ${b}, ${s.life * 0.3})`;
      starCtx.fill();

      starCtx.beginPath();
      starCtx.arc(s.x, s.y, 1.5, 0, Math.PI * 2);
      starCtx.fillStyle = `rgba(255, 255, 255, ${s.life * 0.8})`;
      starCtx.fill();

      return s.life > 0;
    });

    requestAnimationFrame(drawStars);
  }

  requestAnimationFrame(drawStars);

  // ─── Floating Particles in Hero ────────────────────────────
  const particleContainer = document.getElementById('hero-particles');
  if (particleContainer) {
    const particleCount = 50; // More particles
    const particleColors = [
      'rgba(0, 240, 255, 0.4)',
      'rgba(255, 0, 170, 0.35)',
      'rgba(123, 45, 255, 0.3)',
      'rgba(57, 255, 20, 0.25)',
      'rgba(255, 45, 123, 0.3)',
      'rgba(0, 255, 136, 0.25)',
    ];
    const glowColors = [
      'rgba(0, 240, 255, 0.3)',
      'rgba(255, 0, 170, 0.25)',
      'rgba(123, 45, 255, 0.2)',
      'rgba(57, 255, 20, 0.15)',
      'rgba(255, 45, 123, 0.2)',
      'rgba(0, 255, 136, 0.15)',
    ];

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      const size = Math.random() * 3 + 1;
      const duration = Math.random() * 20 + 15;
      const delay = Math.random() * 10;
      const startX = Math.random() * 100;
      const startY = Math.random() * 100;
      const colorIdx = Math.floor(Math.random() * particleColors.length);

      particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: ${particleColors[colorIdx]};
        border-radius: 50%;
        left: ${startX}%;
        top: ${startY}%;
        box-shadow: 0 0 ${size * 3}px ${glowColors[colorIdx]};
        animation: particleFloat${i % 3} ${duration}s ${delay}s infinite linear;
        pointer-events: none;
      `;
      particleContainer.appendChild(particle);
    }

    const style = document.createElement('style');
    style.textContent = `
      @keyframes particleFloat0 {
        0%   { transform: translate(0, 0) scale(1); opacity: 0; }
        10%  { opacity: 1; }
        90%  { opacity: 1; }
        100% { transform: translate(120px, -200px) scale(0.5); opacity: 0; }
      }
      @keyframes particleFloat1 {
        0%   { transform: translate(0, 0) scale(1); opacity: 0; }
        10%  { opacity: 1; }
        90%  { opacity: 1; }
        100% { transform: translate(-100px, -250px) scale(0.6); opacity: 0; }
      }
      @keyframes particleFloat2 {
        0%   { transform: translate(0, 0) scale(1); opacity: 0; }
        10%  { opacity: 1; }
        90%  { opacity: 1; }
        100% { transform: translate(80px, -180px) scale(0.4); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  // ─── CYBERPUNK IMAGE REVEAL (Spotlight Effect) ─────────────
  const revealWrapper = document.getElementById('reveal-wrapper');
  const revealCanvas = document.getElementById('reveal-canvas');
  const revealHint = document.getElementById('reveal-hint');

  if (revealCanvas && revealWrapper) {
    const rCtx = revealCanvas.getContext('2d');
    const img = new Image();
    img.src = 'cyberpunk-city.png';

    let mouseX = -1000;
    let mouseY = -1000;
    let isHovering = false;
    let revealRadius = 120;
    let targetRadius = 120;
    let imgLoaded = false;

    img.onload = () => {
      imgLoaded = true;
      resizeRevealCanvas();
      drawReveal();
    };

    function resizeRevealCanvas() {
      const rect = revealWrapper.getBoundingClientRect();
      revealCanvas.width = rect.width;
      revealCanvas.height = rect.height;
    }

    window.addEventListener('resize', resizeRevealCanvas);

    revealWrapper.addEventListener('mousemove', (e) => {
      const rect = revealWrapper.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
      isHovering = true;
      if (revealHint) revealHint.classList.add('hidden');
    });

    revealWrapper.addEventListener('mouseleave', () => {
      isHovering = false;
      targetRadius = 120;
    });

    revealWrapper.addEventListener('mouseenter', () => {
      isHovering = true;
      targetRadius = 150;
    });

    function drawReveal() {
      if (!imgLoaded) {
        requestAnimationFrame(drawReveal);
        return;
      }

      const w = revealCanvas.width;
      const h = revealCanvas.height;

      // Smooth radius interpolation
      revealRadius += (targetRadius - revealRadius) * 0.08;

      // Clear
      rCtx.clearRect(0, 0, w, h);

      // Draw the image scaled to fill
      const imgAspect = img.width / img.height;
      const canvAspect = w / h;
      let sx, sy, sw, sh;

      if (canvAspect > imgAspect) {
        sw = img.width;
        sh = img.width / canvAspect;
        sx = 0;
        sy = (img.height - sh) / 2;
      } else {
        sh = img.height;
        sw = img.height * canvAspect;
        sx = (img.width - sw) / 2;
        sy = 0;
      }

      // Draw full black background
      rCtx.fillStyle = '#0a0a0f';
      rCtx.fillRect(0, 0, w, h);

      if (isHovering) {
        // Save context, create circular clip, draw image inside
        rCtx.save();

        // Create the spotlight circle
        rCtx.beginPath();
        rCtx.arc(mouseX, mouseY, revealRadius, 0, Math.PI * 2);
        rCtx.clip();

        // Draw the revealed image only inside the clip
        rCtx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);

        rCtx.restore();

        // Draw glowing ring around the spotlight
        const gradient = rCtx.createRadialGradient(
          mouseX, mouseY, revealRadius - 8,
          mouseX, mouseY, revealRadius + 15
        );
        gradient.addColorStop(0, 'rgba(0, 240, 255, 0)');
        gradient.addColorStop(0.4, 'rgba(0, 240, 255, 0.15)');
        gradient.addColorStop(0.7, 'rgba(255, 0, 170, 0.1)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

        rCtx.beginPath();
        rCtx.arc(mouseX, mouseY, revealRadius + 15, 0, Math.PI * 2);
        rCtx.fillStyle = gradient;
        rCtx.fill();

        // Inner soft glow
        const innerGlow = rCtx.createRadialGradient(
          mouseX, mouseY, 0,
          mouseX, mouseY, revealRadius
        );
        innerGlow.addColorStop(0, 'rgba(0, 240, 255, 0.03)');
        innerGlow.addColorStop(0.7, 'rgba(0, 240, 255, 0)');
        innerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');

        rCtx.beginPath();
        rCtx.arc(mouseX, mouseY, revealRadius, 0, Math.PI * 2);
        rCtx.fillStyle = innerGlow;
        rCtx.fill();

        // Crosshair lines
        rCtx.strokeStyle = 'rgba(0, 240, 255, 0.15)';
        rCtx.lineWidth = 0.5;
        rCtx.setLineDash([4, 4]);

        rCtx.beginPath();
        rCtx.moveTo(mouseX - revealRadius - 20, mouseY);
        rCtx.lineTo(mouseX + revealRadius + 20, mouseY);
        rCtx.stroke();

        rCtx.beginPath();
        rCtx.moveTo(mouseX, mouseY - revealRadius - 20);
        rCtx.lineTo(mouseX, mouseY + revealRadius + 20);
        rCtx.stroke();

        rCtx.setLineDash([]);

        // Tiny center dot
        rCtx.beginPath();
        rCtx.arc(mouseX, mouseY, 2, 0, Math.PI * 2);
        rCtx.fillStyle = 'rgba(0, 240, 255, 0.5)';
        rCtx.fill();

      } else {
        // When not hovering, draw a very faint hint of the image
        rCtx.globalAlpha = 0.03;
        rCtx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
        rCtx.globalAlpha = 1.0;
      }

      // Subtle noise overlay
      if (Math.random() < 0.3) {
        for (let i = 0; i < 20; i++) {
          const nx = Math.random() * w;
          const ny = Math.random() * h;
          rCtx.fillStyle = `rgba(0, 240, 255, ${Math.random() * 0.04})`;
          rCtx.fillRect(nx, ny, 1, 1);
        }
      }

      requestAnimationFrame(drawReveal);
    }
  }

  // ─── Navbar Scroll Effect ──────────────────────────────────
  const navbar = document.getElementById('navbar');

  function handleNavScroll() {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // ─── Mobile Nav Toggle ─────────────────────────────────────
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      navToggle.classList.toggle('active');
    });

    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.classList.remove('active');
      });
    });
  }

  // ─── Active Nav Link on Scroll ─────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinksAll = document.querySelectorAll('.nav-link[data-section]');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 200;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinksAll.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('data-section') === id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // ─── Scroll Reveal ─────────────────────────────────────────
  const revealElements = [
    { el: document.querySelector('.services .section-header'), cls: 'reveal' },
    { el: document.querySelector('.services-grid'), cls: 'reveal-stagger' },
    { el: document.querySelector('.reveal-text-top'), cls: 'reveal' },
    { el: document.querySelector('.reveal-canvas-wrapper'), cls: 'reveal' },
    { el: document.querySelector('.about .section-header'), cls: 'reveal' },
    { el: document.querySelector('.about-content'), cls: 'reveal' },
    { el: document.querySelector('.about-features'), cls: 'reveal-stagger' },
    { el: document.querySelector('.cta-wrapper'), cls: 'reveal' },
  ];

  revealElements.forEach(item => {
    if (item.el) {
      item.el.classList.add(item.cls);
    }
  });

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(item => {
    if (item.el) observer.observe(item.el);
  });

  // ─── Stat Counter Animation ────────────────────────────────
  const statNumbers = document.querySelectorAll('.stat-number');
  let statAnimated = false;

  function animateStats() {
    if (statAnimated) return;

    const heroStats = document.querySelector('.hero-stats');
    if (!heroStats) return;

    const rect = heroStats.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      statAnimated = true;

      statNumbers.forEach(stat => {
        const target = parseFloat(stat.getAttribute('data-target'));
        const suffix = stat.getAttribute('data-suffix') || '';
        const isDecimal = target % 1 !== 0;
        const duration = 2000;
        const startTime = performance.now();

        function updateCounter(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = eased * target;

          if (isDecimal) {
            stat.textContent = current.toFixed(1) + suffix;
          } else {
            stat.textContent = Math.floor(current).toLocaleString() + suffix;
          }

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          }
        }

        requestAnimationFrame(updateCounter);
      });
    }
  }

  window.addEventListener('scroll', animateStats, { passive: true });
  animateStats();

  // ─── Form Handling ─────────────────────────────────────────
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = document.getElementById('submit-btn');
      const btnText = submitBtn.querySelector('.btn-text');
      const originalText = btnText.textContent;

      btnText.textContent = 'TRANSMITTING...';
      submitBtn.style.pointerEvents = 'none';
      submitBtn.style.borderColor = 'var(--neon-green)';
      submitBtn.style.color = 'var(--neon-green)';
      submitBtn.style.boxShadow = '0 0 20px rgba(57, 255, 20, 0.3), inset 0 0 20px rgba(57, 255, 20, 0.1)';

      setTimeout(() => {
        btnText.textContent = 'TRANSMISSION_COMPLETE ✓';
        setTimeout(() => {
          btnText.textContent = originalText;
          submitBtn.style.pointerEvents = '';
          submitBtn.style.borderColor = '';
          submitBtn.style.color = '';
          submitBtn.style.boxShadow = '';
          form.reset();
        }, 2500);
      }, 1500);
    });
  }

  // ─── Smooth scroll for anchor links ────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 72;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ─── Cursor Glow Effect (Desktop) ─────────────────────────
  if (window.matchMedia('(pointer: fine)').matches) {
    const glow = document.createElement('div');
    glow.style.cssText = `
      position: fixed;
      width: 350px;
      height: 350px;
      border-radius: 50%;
      background: radial-gradient(circle,
        rgba(0, 240, 255, 0.05) 0%,
        rgba(255, 0, 170, 0.02) 40%,
        transparent 70%
      );
      pointer-events: none;
      z-index: 9998;
      transform: translate(-50%, -50%);
      transition: opacity 0.3s;
      opacity: 0;
    `;
    document.body.appendChild(glow);

    let mouseTimeout;
    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
      glow.style.opacity = '1';

      clearTimeout(mouseTimeout);
      mouseTimeout = setTimeout(() => {
        glow.style.opacity = '0';
      }, 3000);
    });
  }

  // ─── Typing effect for section tags ────────────────────────
  const sectionTags = document.querySelectorAll('.section-tag');
  const tagObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.textContent;
        el.textContent = '';
        el.style.borderRight = '1px solid var(--cyan)';
        let i = 0;

        function typeChar() {
          if (i < text.length) {
            el.textContent += text[i];
            i++;
            setTimeout(typeChar, 40 + Math.random() * 30);
          } else {
            setTimeout(() => {
              el.style.borderRight = 'none';
            }, 800);
          }
        }

        setTimeout(typeChar, 200);
        tagObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  sectionTags.forEach(tag => tagObserver.observe(tag));

});
