(() => {
  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  const onScroll = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 18);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.classList.toggle('is-open');
    navLinks?.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menuToggle?.classList.remove('is-open');
    navLinks.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .14 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  const story = document.querySelector('[data-scroll-story]');
  if (story && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const cards = [...story.querySelectorAll('.story-card')];
    const text = story.querySelector('.story-text');
    const targets = [
      { x: -34, y: -11, r: -9 },
      { x: -13, y: 13, r: 5 },
      { x: 15, y: -13, r: -5 },
      { x: 36, y: 10, r: 9 }
    ];
    let ticking = false;

    const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
    const renderStory = () => {
      const rect = story.getBoundingClientRect();
      const maxScroll = Math.max(1, story.offsetHeight - window.innerHeight);
      const progress = clamp(-rect.top / maxScroll, 0, 1);
      const spread = clamp(progress / .62, 0, 1);
      const ease = 1 - Math.pow(1 - spread, 3);
      cards.forEach((card, i) => {
        const t = targets[i];
        const x = t.x * ease;
        const y = t.y * ease;
        const r = t.r * ease;
        const scale = .84 + (.16 * ease);
        card.style.transform = `translate(-50%, -50%) translate(${x}vw, ${y}vh) rotate(${r}deg) scale(${scale})`;
      });
      const textProgress = clamp((progress - .46) / .30, 0, 1);
      text.style.opacity = textProgress;
      text.style.transform = `scale(${.84 + textProgress * .16}) translateY(${(1-textProgress)*24}px)`;
      ticking = false;
    };
    const requestRender = () => {
      if (!ticking) {
        requestAnimationFrame(renderStory);
        ticking = true;
      }
    };
    renderStory();
    window.addEventListener('scroll', requestRender, { passive: true });
    window.addEventListener('resize', requestRender);
  }

  const form = document.querySelector('[data-demo-form]');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = form.querySelector('.form-status');
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (status) status.textContent = 'Thank you. Your message has been prepared. Connect this form to your preferred email or CRM before launch.';
    form.reset();
  });

  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
})();
