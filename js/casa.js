import './calma.js';
// Rolar para baixo é andar para o lado (no computador). No celular a pessoa arrasta com o dedo. Passou da porta, anoitece.
const s = document.querySelector('.l-anda');
if (s) { const j = s.querySelector('.l-janela'), t = s.querySelector('.l-trilha'), p = s.querySelector('.l-dentro'), largo = matchMedia('(min-width:861px)');
  const mede = () => { s.style.setProperty('--alto', largo.matches ? `${t.scrollWidth - innerWidth + innerHeight}px` : ''); if (!largo.matches) t.style.transform = ''; anda(); };
  const anda = () => { if (largo.matches) { const m = t.scrollWidth - innerWidth, x = Math.min(m, Math.max(0, 84 - s.getBoundingClientRect().top)); t.style.transform = `translateX(${-x}px)`; } s.classList.toggle('noite', p.getBoundingClientRect().left < innerWidth * .62); };
  addEventListener('scroll', anda, { passive: true }); j.addEventListener('scroll', anda, { passive: true }); addEventListener('resize', mede); new ResizeObserver(mede).observe(t); mede();
  t.addEventListener('focusin', e => { if (!largo.matches || e.target === t || !e.target.matches(':focus-visible')) return; const r = e.target.getBoundingClientRect(); scrollBy({ top: r.left - innerWidth * .3, behavior: 'instant' }); }); }
