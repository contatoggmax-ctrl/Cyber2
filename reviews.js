// =========================================
//  CYBER EASY - Opiniones del producto
// =========================================
const RV = 'images/reviews/taladro/';

const REVIEWS = {
  'set-taladro-percutor-total': {
    average: 4.9,
    totalRatings: '1.066',
    totalComments: 612,
    distribution: { 5: 92.12, 4: 6.66, 3: 0.84, 2: 0.09, 1: 0.28 },
    summary: 'El taladro ofrece excelente potencia y rendimiento, ideal para trabajos en pared y concreto. Es liviano, cómodo y ergonómico, lo que facilita su manejo para tareas domésticas. Además, incluye una variedad de herramientas de buena calidad, resultando en una compra muy recomendable.',
    gallery: [
      { type: 'img', src: RV + 'f1.webp' },
      { type: 'img', src: RV + 'f2.webp' },
      { type: 'video', src: RV + 'v1.mp4', poster: RV + 'v1.jpg' },
      { type: 'img', src: RV + 'f4.webp' },
      { type: 'video', src: RV + 'v2.mp4', poster: RV + 'v2.jpg' },
    ],
    // Para adicionar mais opiniões, basta acrescentar objetos nesta lista.
    items: [
      { rating: 5, country: 'Argentina', date: 'Hace 10 meses', likes: 54,
        text: 'Crees que lo tenes todo. ? fama. ? dinero? familia. ? hasta que te das cuenta que te faltaba esto. Ahí entendes todo…ves la vida desde otros ojos…desde los ojos de quien porta ese maletín y lo logra todo.' },
      { rating: 5, country: 'Argentina', date: 'Hace 9 meses', likes: 14,
        text: 'Excelente kit muy bueno y el atornillador excelente y viva milei jaja.' },
      { rating: 5, country: 'Argentina', date: 'Hace 11 meses', likes: 13,
        media: [{ type: 'img', src: RV + 'f1.webp' }],
        text: 'Lo recibi hace un rato, parece de buena calidad, tanto los plasticos y terminaciones, veré cuando lo empiece a usar si cambio de opinión.\nTrae un manual en español y otro en ingles, que hablan sobre la seguridad y caracteristicas del producto. Pero no dice nada del tiempo de carga de la bateria ni cuanto tiempo de trabajo continuo es posible ejecutar. Habrá que usarlo para averiguarlo.\nPor lo demas es un set muy completo.' },
      { rating: 5, country: 'Argentina', date: 'Hace 11 meses', likes: 12,
        media: [{ type: 'img', src: RV + 'f2.webp' }, { type: 'img', src: RV + 'f3.webp' }],
        text: 'Hermoso, kit supercompleto! el taladro funciona de 10. Lo compre para mi esposo y le encantó!.' },
    ],
  },
};

const INITIAL_REVIEWS = 5;

function rvStars(n, size = 16) {
  let s = '';
  for (let i = 1; i <= 5; i++) {
    const fill = i <= Math.round(n) ? 'var(--primary)' : '#d9d9d9';
    s += `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path fill="${fill}" d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"/></svg>`;
  }
  return `<span class="rv-stars" aria-label="Calificación ${n} de 5">${s}</span>`;
}

function rvMediaThumb(m, i, group) {
  const play = m.type === 'video'
    ? '<span class="rv-play"><svg width="22" height="22" viewBox="0 0 24 24"><path fill="#fff" d="M8 5.5v13l11-6.5z"/></svg></span>' : '';
  return `<button class="rv-thumb" onclick="openReviewMedia('${group}', ${i})" aria-label="Ver foto ${i + 1}">
    <img src="${m.type === 'video' ? m.poster : m.src}" alt="Foto del comprador ${i + 1}" loading="lazy" />${play}
  </button>`;
}

function renderReviews(productId) {
  const r = REVIEWS[productId];
  if (!r) return '';
  window.__rvMedia = { gallery: r.gallery };
  r.items.forEach((it, i) => { if (it.media) window.__rvMedia['c' + i] = it.media; });

  const bars = [5, 4, 3, 2, 1].map(l => `
    <li class="rv-bar">
      <span class="rv-bar-label">${l} <svg width="12" height="12" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"/></svg></span>
      <span class="rv-bar-track"><span class="rv-bar-fill" style="width:${r.distribution[l]}%"></span></span>
      <span class="rv-bar-pct">${Math.round(r.distribution[l])}%</span>
    </li>`).join('');

  const visible = Math.min(INITIAL_REVIEWS, Math.max(1, r.items.length - 1));
  window.__rvVisible = visible;
  const comments = r.items.map((it, i) => {
    const long = it.text.length > 180;
    return `
    <article class="rv-card ${i >= visible ? 'rv-hidden' : ''}">
      <header class="rv-card-head">
        ${rvStars(it.rating, 14)}
        <span class="rv-meta">${it.country} · ${it.date}</span>
      </header>
      ${it.media ? `<div class="rv-card-media">${it.media.map((m, j) => rvMediaThumb(m, j, 'c' + i)).join('')}</div>` : ''}
      <p class="rv-text ${long ? 'rv-clamp' : ''}">${it.text.replace(/\n/g, '<br>')}</p>
      ${long ? '<button class="rv-readmore" onclick="toggleReadMore(this)">Leer más</button>' : ''}
      <footer class="rv-card-foot">
        <button class="rv-like" onclick="likeReview(this)" aria-pressed="false">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10v12M15 5.9 14 10h5.8a2 2 0 0 1 1.9 2.6l-2.3 7A2 2 0 0 1 17.5 21H7V10l4-8a3 3 0 0 1 4 3.9z"/></svg>
          Útil <span class="rv-like-count">${it.likes}</span>
        </button>
      </footer>
    </article>`;
  }).join('');

  const hiddenCount = Math.max(0, r.items.length - visible);

  return `
  <section class="reviews-section" id="opiniones" aria-labelledby="rv-title">
    <h2 class="recommended-title" id="rv-title">Opiniones del producto</h2>
    <div class="rv-layout">
      <aside class="rv-summary">
        <div class="rv-score">
          <span class="rv-avg">${r.average.toFixed(1)}</span>
          <div>
            ${rvStars(r.average, 18)}
            <span class="rv-total">${r.totalRatings} calificaciones</span>
          </div>
        </div>
        <ul class="rv-bars">${bars}</ul>
      </aside>

      <div class="rv-main">
        <h3 class="rv-subtitle">Opiniones con fotos</h3>
        <div class="rv-gallery">${r.gallery.map((m, i) => rvMediaThumb(m, i, 'gallery')).join('')}</div>

        <div class="rv-ai">
          <p>${r.summary}</p>
          <span class="rv-ai-tag">✦ Resumen de opiniones generado por IA</span>
        </div>

        <div class="rv-list-head">
          <h3 class="rv-subtitle">Opiniones</h3>
          <span class="rv-count">${r.totalComments} comentarios</span>
        </div>
        <div class="rv-list">${comments}</div>
        ${hiddenCount ? `<button class="rv-more" id="rv-more-btn" onclick="toggleAllReviews(this)" aria-expanded="false">
          <span>Ver más opiniones (${hiddenCount})</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg>
        </button>` : ''}
      </div>
    </div>
  </section>

  <div class="rv-lightbox" id="rv-lightbox" onclick="if(event.target===this)closeReviewMedia()">
    <button class="rv-lb-close" onclick="closeReviewMedia()" aria-label="Cerrar">✕</button>
    <button class="rv-lb-nav prev" onclick="navReviewMedia(-1)" aria-label="Anterior">‹</button>
    <div class="rv-lb-stage" id="rv-lb-stage"></div>
    <button class="rv-lb-nav next" onclick="navReviewMedia(1)" aria-label="Siguiente">›</button>
  </div>`;
}

function toggleAllReviews(btn) {
  const open = btn.getAttribute('aria-expanded') === 'true';
  const hidden = document.querySelectorAll('.rv-list .rv-card:nth-child(n+' + (window.__rvVisible + 1) + ')');
  hidden.forEach((el, i) => {
    el.classList.toggle('rv-hidden', open);
    if (!open) el.style.animationDelay = (i * 60) + 'ms';
  });
  btn.setAttribute('aria-expanded', String(!open));
  btn.querySelector('span').textContent = open ? `Ver más opiniones (${hidden.length})` : 'Ver menos opiniones';
  if (open) document.getElementById('opiniones').scrollIntoView({ behavior: 'smooth' });
}

function toggleReadMore(btn) {
  const p = btn.previousElementSibling;
  const isClamped = p.classList.toggle('rv-clamp');
  btn.textContent = isClamped ? 'Leer más' : 'Leer menos';
}

function likeReview(btn) {
  const c = btn.querySelector('.rv-like-count');
  const on = btn.getAttribute('aria-pressed') === 'true';
  c.textContent = +c.textContent + (on ? -1 : 1);
  btn.setAttribute('aria-pressed', String(!on));
}

let rvLb = { group: null, idx: 0 };
function openReviewMedia(group, idx) {
  rvLb = { group, idx };
  drawReviewMedia();
  document.getElementById('rv-lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function drawReviewMedia() {
  const list = window.__rvMedia[rvLb.group];
  const m = list[rvLb.idx];
  document.getElementById('rv-lb-stage').innerHTML = m.type === 'video'
    ? `<video src="${m.src}" poster="${m.poster}" controls autoplay playsinline loop></video>`
    : `<img src="${m.src}" alt="Foto del comprador" />`;
  document.querySelectorAll('.rv-lb-nav').forEach(b => b.style.display = list.length > 1 ? '' : 'none');
}
function navReviewMedia(d) {
  const len = window.__rvMedia[rvLb.group].length;
  rvLb.idx = (rvLb.idx + d + len) % len;
  drawReviewMedia();
}
function closeReviewMedia() {
  document.getElementById('rv-lightbox').classList.remove('open');
  document.getElementById('rv-lb-stage').innerHTML = '';
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => {
  const lb = document.getElementById('rv-lightbox');
  if (!lb || !lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeReviewMedia();
  if (e.key === 'ArrowRight') navReviewMedia(1);
  if (e.key === 'ArrowLeft') navReviewMedia(-1);
});
