(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Palavras do manifesto acendem conforme o scroll
  const st = $('.statement p'), words = [];
  if (st) {
    [...st.childNodes].forEach(n => {
      if (n.nodeType !== 3) return;
      const f = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(t => {
        if (!t.trim()) return f.append(t);
        const s = document.createElement('span'); s.className = 'w'; s.textContent = t; words.push(s); f.append(s);
      });
      n.replaceWith(f);
    });
  }
  // Story fixada: o fundo inteiro muda de cor a cada serviço
  const story = $('.story'), stage = $('.stage'), svcs = $$('.svc'), dots = $$('.dots i'); let cur = -1;
  const frame = () => {
    const vh = innerHeight;
    if (words.length) {
      const r = st.getBoundingClientRect(), p = clamp((vh * .82 - r.top) / (r.height * .9), 0, 1);
      words.forEach((w, i) => w.style.setProperty('--o', reduce ? 1 : clamp(p * words.length - i, 0, 1)));
    }
    if (story) {
      const r = story.getBoundingClientRect(), p = clamp(-r.top / (r.height - vh), 0, .999), i = Math.floor(p * svcs.length);
      if (i !== cur && r.top < vh && r.bottom > 0) {
        cur = i; svcs.forEach((s, k) => s.classList.toggle('on', k === i)); dots.forEach((d, k) => d.classList.toggle('on', k === i));
        stage.style.setProperty('--c', svcs[i].dataset.c); stage.style.setProperty('--fg', svcs[i].dataset.fg);
      }
    }
    $$('.nav a[href^="#"]').forEach(a => { const s = $(a.getAttribute('href')); if (!s) return; const r = s.getBoundingClientRect(); a.classList.toggle('on', r.top < vh * .45 && r.bottom > vh * .45); });
  };
  let tk = 0; const sched = () => tk || (tk = requestAnimationFrame(() => { tk = 0; frame(); }));
  addEventListener('scroll', sched, { passive: true }); addEventListener('resize', sched); frame();

  // Revelação em lote (planos e cuidados)
  const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, i) => { e.target.style.setProperty('--i', i); e.target.classList.add('in'); io.unobserve(e.target); }), { threshold: .15 });
  $$('[data-r]').forEach(el => io.observe(el));

  // Carrinho: rótulo troca com blur, estado interrompível
  const add = $('.add');
  if (add) {
    const lb = document.createElement('span'); lb.className = 'btn-label'; lb.textContent = add.textContent.trim(); add.replaceChildren(lb);
    const swap = t => { if (lb.textContent === t) return; lb.classList.add('sw'); setTimeout(() => { lb.textContent = t; lb.classList.remove('sw'); }, reduce ? 0 : 140); };
    let t; add.addEventListener('click', () => { add.classList.add('added'); swap('Adicionado ✓'); clearTimeout(t); t = setTimeout(() => { add.classList.remove('added'); swap('Adicionar ao carrinho'); }, 1800); });
  }
  // Agendamento: datas reais (próximos 7 dias, sem domingo), horários 08h–20h e validação
  const f = $('.book form');
  if (f) {
    const fmt = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' });
    const opts = (sel, items) => items.forEach(([v, l]) => sel.append(new Option(l, v)));
    const ds = []; for (const d = new Date(); ds.length < 7;) { d.setDate(d.getDate() + 1); if (d.getDay()) ds.push([d.toISOString().slice(0, 10), fmt.format(d)]); }
    opts($('[name=data]', f), ds); opts($('[name=hora]', f), Array.from({ length: 12 }, (_, i) => { const h = String(8 + i).padStart(2, '0'); return [`${h}:00`, `${h}h00`]; }));
    f.noValidate = true; const msg = $('.msg', f);
    f.addEventListener('submit', e => {
      e.preventDefault(); let first;
      $$('label[data-req]', f).forEach(l => { const bad = !$('input,select', l).value.trim(); l.classList.toggle('bad', bad); if (bad && !first) first = l; });
      if (first) { msg.textContent = ''; return $('input,select', first).focus(); }
      msg.textContent = 'Consulta solicitada! Em breve confirmamos o horário com você.'; f.reset();
    });
    $$('input,select', f).forEach(c => c.addEventListener('input', () => c.closest('label').classList.remove('bad')));
  }
  addEventListener('DOMContentLoaded', () => requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add('rdy'))));
})();
