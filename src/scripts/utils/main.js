// Navegação ativa conforme a seção visível
const links = [...document.querySelectorAll('.menu a[href^="#"]')];
const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
const spy = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.remove('active'));
    map.get(e.target.id)?.classList.add('active');
  });
}, { rootMargin: '-45% 0px -50% 0px' });
map.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

// Formulário de agendamento: validação própria e confirmação
const form = document.querySelector('.schedule-an-appointment-forms');
if (form) {
  form.noValidate = true;
  const btn = form.querySelector('button[type="submit"]');
  const fields = [...form.querySelectorAll('.schedule-an-appointment-form-field')];
  const ctrl = f => f.querySelector('input,select');
  fields.forEach(f => ctrl(f).addEventListener('change', () => f.classList.remove('is-invalid')));
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    let first = null;
    fields.forEach(f => {
      const bad = !ctrl(f).value.trim();
      f.classList.toggle('is-invalid', bad);
      ctrl(f).setAttribute('aria-invalid', String(bad));
      if (bad && !first) first = f;
    });
    if (first) { (first.querySelector('input') || first.querySelector('.choices'))?.focus(); return; }
    btn.textContent = 'Consulta solicitada ✓'; btn.disabled = true;
    setTimeout(() => { btn.textContent = 'Agendar consulta →'; btn.disabled = false; form.reset(); }, 3500);
  });
}
// VLibras (acessibilidade em Libras)
window.addEventListener('load', () => { if (window.VLibras) new window.VLibras.Widget('https://vlibras.gov.br/app'); });
