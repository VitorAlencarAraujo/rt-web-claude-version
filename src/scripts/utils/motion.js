(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches && !reduce;
  const siteHeader = document.getElementById('header');

  // Revelação por scroll: stagger calculado por lote que entra junto
  const groups = ['.service-card,.services-banner', '.best-selling-products-card', '.plans-cards>.shadow'];
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.filter(e => e.isIntersecting).forEach((e, i) => {
        e.target.style.setProperty('--i', i);
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll(groups.join(',')).forEach(el => { el.setAttribute('data-reveal', ''); io.observe(el); });
  }

  // Cor de acento do menu conforme a seção
  const accents = { inicio: '#299B95', servicos: '#E8605B', petshop: '#1B8F8B', agendar: '#D58F00', planos: '#299B95', cuidados: '#7C72C9', contato: '#299B95' };
  const accentIO = new IntersectionObserver((entries) => entries.forEach(e => {
    if (e.isIntersecting) siteHeader?.style.setProperty('--section-accent', accents[e.target.id]);
  }), { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(accents).forEach(id => { const s = document.getElementById(id); if (s) accentIO.observe(s); });

  // Linha do header ao rolar
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { siteHeader?.classList.toggle('is-scrolled', scrollY > 8); ticking = false; });
  }, { passive: true });

  // Pets dos cards seguem o ponteiro de leve
  if (fine) document.querySelectorAll('.service-card,.services-banner').forEach(card => {
    const pet = card.querySelector('img[class*="-dog"],img[class*="-cat"]'); if (!pet) return;
    let raf = 0;
    card.addEventListener('pointermove', (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width * 2 - 1, ny = (e.clientY - r.top) / r.height * 2 - 1;
        pet.style.translate = `${(nx * -6).toFixed(1)}px ${(ny * -4).toFixed(1)}px`;
      });
    });
    card.addEventListener('pointerleave', () => { cancelAnimationFrame(raf); pet.style.translate = ''; });
  });

  // Carrinho: troca de rótulo com blur, contador com "pulo" e estado interrompível
  const cartBtn = document.querySelector('.btn-cart');
  const badge = document.createElement('span');
  badge.className = 'cart-count'; badge.hidden = true; badge.setAttribute('aria-live', 'polite');
  cartBtn?.append(badge); cartBtn?.setAttribute('aria-label', 'Carrinho');
  let count = 0;
  document.querySelectorAll('.btn-best-selling-products-card').forEach(btn => {
    const label = document.createElement('span');
    label.className = 'btn-label'; label.textContent = btn.textContent.trim(); btn.replaceChildren(label);
    const swap = (txt) => { if (label.textContent === txt) return; label.classList.add('is-swapping');
      setTimeout(() => { label.textContent = txt; label.classList.remove('is-swapping'); }, reduce ? 0 : 140); };
    let t;
    btn.addEventListener('click', () => {
      count++; badge.hidden = false; badge.textContent = count;
      if (!reduce) badge.animate([{ scale: 1 }, { scale: 1.3 }, { scale: 1 }], { duration: 320, easing: 'cubic-bezier(.34,1.56,.64,1)' });
      btn.classList.add('is-added'); swap('Adicionado ✓');
      clearTimeout(t); t = setTimeout(() => { btn.classList.remove('is-added'); swap('Adicionar ao carrinho'); }, 1800);
    });
  });

  // Favoritos
  document.querySelectorAll('.btn-best-selling-products-favorite').forEach(b => {
    const icon = b.querySelector('i'), base = icon.style.color;
    b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', 'Favoritar produto');
    b.addEventListener('click', () => {
      const on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', String(on));
      icon.classList.toggle('fa-regular', !on); icon.classList.toggle('fa-solid', on);
      icon.style.color = on ? '#FA7270' : base;
      if (!reduce) icon.animate([{ scale: 1 }, { scale: 1.3 }, { scale: 1 }], { duration: 340, easing: 'cubic-bezier(.34,1.56,.64,1)' });
    });
  });
})();
