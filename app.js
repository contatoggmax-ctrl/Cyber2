// =========================================
//  CYBER EASY - App Logic
// =========================================

// --- Mobile Menu ---
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.toggle('open');
}

// --- Toast ---
function showToast(msg) {
  let toast = document.getElementById('app-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'app-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// --- Hero Carousel ---
let heroIndex = 0;
let heroTotal = 0;
let heroAuto;

function initCarousel(id) {
  const track = document.getElementById(`${id}-track`);
  const dotsEl = document.getElementById(`${id}-dots`);
  if (!track) return;

  const slides = track.querySelectorAll('.carousel-slide');
  heroTotal = slides.length;

  // Create dots
  if (dotsEl) {
    dotsEl.innerHTML = '';
    for (let i = 0; i < heroTotal; i++) {
      const btn = document.createElement('button');
      btn.className = `carousel-dot${i === 0 ? ' active' : ''}`;
      btn.setAttribute('aria-label', `Ir a la diapositiva ${i + 1}`);
      btn.onclick = () => goToSlide(id, i);
      dotsEl.appendChild(btn);
    }
  }

  // Auto play
  heroAuto = setInterval(() => moveCarousel(id, 1), 5000);
  track.addEventListener('touchstart', () => clearInterval(heroAuto), { passive: true });
}

function moveCarousel(id, dir) {
  const track = document.getElementById(`${id}-track`);
  if (!track) return;
  heroIndex = (heroIndex + dir + heroTotal) % heroTotal;
  updateCarousel(id);
}

function goToSlide(id, idx) {
  heroIndex = idx;
  updateCarousel(id);
  clearInterval(heroAuto);
  heroAuto = setInterval(() => moveCarousel(id, 1), 5000);
}

function updateCarousel(id) {
  const track = document.getElementById(`${id}-track`);
  const dots = document.querySelectorAll(`#${id}-dots .carousel-dot`);
  if (!track) return;

  track.style.transform = `translateX(-${heroIndex * 100}%)`;

  dots.forEach((d, i) => {
    d.classList.toggle('active', i === heroIndex);
  });
}

// --- Back to Top ---
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });
}

// --- Product Page ---
let currentImgIndex = 0;

function initProductPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');
  if (!productId) return;

  const product = PRODUCTS[productId];
  if (!product) {
    document.title = 'Producto no encontrado - Easy';
    return;
  }

  document.title = `${product.name} - Easy`;
  renderProductPage(product);
}

function renderProductPage(p) {
  const container = document.getElementById('product-page-container');
  if (!container) return;
  const soldPct = Math.min(96, Math.max(55, 100 - (p.stockPct || 35)));
  const rev = (typeof REVIEWS !== 'undefined' && REVIEWS[p.id]) ? REVIEWS[p.id] : null;

  container.innerHTML = `
    <div class="product-page-bg">
      <div class="product-page-main">

        <!-- Breadcrumb -->
        <nav class="breadcrumb" aria-label="Ruta de navegación">
          <a href="index.html">Inicio</a>
          <span class="breadcrumb-sep">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </span>
          <span>${p.category}</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="breadcrumb-sep" style="display:none" id="bc-sep-2"><path d="m9 18 6-6-6-6"/></svg>
          <span class="bc-name-long" style="display:none">${p.name}</span>
        </nav>

        <!-- Product Layout -->
        <div class="product-layout">

          <!-- Gallery -->
          <div class="product-gallery">
            <div class="main-img-wrap">
              <img id="main-product-img" class="product-main-img" src="${p.images[0]}" alt="${p.name}" />
              <span class="cyber-label">CYBER <b>MONDAY</b></span>
            </div>
            <ul class="thumb-list" aria-label="Imágenes del producto">
              ${p.images.map((img, i) => `
                <li class="shrink-0">
                  <button type="button" class="thumb-btn ${i === 0 ? 'active' : ''}" onclick="selectImg(${i}, '${img}')" aria-label="Ver imagen ${i + 1}">
                    <img src="${img}" alt="" loading="lazy" />
                  </button>
                </li>
              `).join('')}
            </ul>
          </div>

          <!-- Buy Box -->
          <div class="product-buybox">
            <div>
              <div class="buybox-brand-row">
                <p class="buybox-brand">${p.brand}</p>
                ${rev ? `
                  <span class="buybox-brand-sep" aria-hidden="true">|</span>
                  <a href="#opiniones" class="buybox-rating" onclick="scrollToReviews(event)" aria-label="Ver ${rev.totalRatings} opiniones, promedio ${rev.average} de 5">
                    <span class="buybox-rating-score">${rev.average.toFixed(1)}</span>
                    ${typeof rvStars === 'function' ? rvStars(rev.average, 13) : ''}
                    <span class="buybox-rating-count">(${rev.totalRatings} opiniones)</span>
                  </a>
                ` : ''}
              </div>
              <h1 class="buybox-title">${p.name}</h1>
              ${p.bestSeller ? `
                <div class="buybox-bestseller">
                  <span class="badge-bestseller">MÁS VENDIDO</span>
                  <span class="bestseller-count">${p.soldText || '+4.519 vendidos'}</span>
                </div>
              ` : `<p class="buybox-sku">SKU: ${p.sku}</p>`}
            </div>

            <div style="display:flex;flex-direction:column;gap:4px">
              ${p.discount ? `
                <div class="discount-info">
                  <span class="badge-discount">-${p.discount}%</span>
                  <span class="savings-text">¡Ahorrás ${formatPrice(parsePrice(p.oldPrice) - parsePrice(p.price))}!</span>
                </div>
              ` : ''}
              <p class="price-main">${p.price}</p>
              ${p.oldPrice ? `<p class="price-old">${p.oldPrice}</p>` : ''}
              ${p.priceNoTax ? `<p class="price-no-tax">Precio sin impuestos nacionales: ${p.priceNoTax}</p>` : ''}
            </div>

            <p class="sold-by">Vendido por <span>Easy</span></p>

            ${p.stock ? `
              <div class="stock-alert" role="status">
                <div class="stock-alert-header">
                  <p class="stock-alert-label">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/></svg>
                    ¡Últimas ${p.stock} unidades disponibles!
                  </p>
                  <span class="stock-sold-badge">${soldPct}% vendido</span>
                </div>
                <div class="stock-bar"><div class="stock-bar-fill" id="stock-bar-fill" style="width:${Math.max(35, soldPct - 30)}%" data-target="${soldPct}%"></div></div>
              </div>
            ` : ''}

            <button class="btn-buy" onclick="buyNow('${p.id}')">
              Comprar ahora
            </button>


            <div class="delivery-info">
              <p class="delivery-title">Opciones de envío</p>
              <p class="delivery-row">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
                Envío gratis
              </p>
              <p class="delivery-row">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>
                Envío exprés
              </p>
            </div>
          </div>

        </div>

        <!-- Description accordion -->
        <div class="accordion">
          <div class="accordion-item">
            <details open>
              <summary>
                <h2>Descripción</h2>
                <svg class="chevron" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </summary>
              <div class="accordion-content">
                ${p.description}
              </div>
            </details>
          </div>
          ${p.specs ? `
          <div class="accordion-item">
            <details>
              <summary>
                <h2>Características Destacadas</h2>
                <svg class="chevron" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </summary>
              <div class="accordion-content">
                <div class="specs-table">
                  ${p.specs.map(s => `
                    <div class="spec-row">
                      <span class="spec-label">${s.label}</span>
                      <span class="spec-value">${s.value}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            </details>
          </div>
          ` : ''}
          ${p.dimensions ? `
          <div class="accordion-item">
            <details>
              <summary>
                <h2>Dimensiones</h2>
                <svg class="chevron" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </summary>
              <div class="accordion-content">
                <div class="specs-table">
                  ${p.dimensions.map(d => `
                    <div class="spec-row">
                      <span class="spec-label">${d.label}</span>
                      <span class="spec-value">${d.value}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            </details>
          </div>
          ` : ''}
          ${(p.extraSections || []).map(sec => `
          <div class="accordion-item">
            <details>
              <summary>
                <h2>${sec.title}</h2>
                <svg class="chevron" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </summary>
              <div class="accordion-content">
                <div class="specs-table">
                  ${sec.rows.map(r => `
                    <div class="spec-row">
                      <span class="spec-label">${r.label}</span>
                      <span class="spec-value">${r.value}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            </details>
          </div>
          `).join('')}
        </div>

        <!-- Compare -->
        ${p.compare ? renderCompare(p) : ''}

        <!-- Reviews -->
        ${typeof renderReviews === 'function' ? renderReviews(p.id) : ''}

        <!-- Recommended -->
        ${p.related ? `
        <div class="recommended-section">
          <h2 class="recommended-title">Productos recomendados</h2>
          <ul class="recommended-grid">
            ${p.related.map(r => `
              <li class="rec-card">
                <div class="rec-img-wrap">
                  <img src="${r.img}" alt="${r.name}" loading="lazy" />
                </div>
                <span class="rec-brand">${r.brand}</span>
                <span class="rec-name">${r.name}</span>
                ${r.discount ? `<span class="rec-badge"><span>-${r.discount}%</span></span>` : '<span class="rec-badge"></span>'}
                <span class="rec-price">${r.price}</span>
                ${r.oldPrice ? `<span class="rec-old">${r.oldPrice}</span>` : ''}
              </li>
            `).join('')}
          </ul>
        </div>
        ` : ''}

      </div>
    </div>

    <!-- Sticky buy bar -->
    <div class="sticky-buy" id="sticky-buy" aria-hidden="true">
      <div class="sticky-buy-inner">
        <img src="${p.images[0]}" alt="" class="sticky-buy-img" />
        <div class="sticky-buy-info">
          <span class="sticky-buy-name">${p.name}</span>
          <span class="sticky-buy-price">${p.price}${p.discount ? ` <em>-${p.discount}%</em>` : ''}</span>
        </div>
        <button class="btn-buy sticky-buy-btn" onclick="buyNow('${p.id}')">Comprar ahora</button>
      </div>
    </div>
  `;

  initStickyBuy();

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const barFill = document.getElementById('stock-bar-fill');
      if (barFill && barFill.dataset.target) barFill.style.width = barFill.dataset.target;
    });
  });

  // Fix breadcrumb for desktop
  const sep2 = document.getElementById('bc-sep-2');
  const nameLong = document.querySelector('.bc-name-long');
  if (sep2 && nameLong) {
    if (window.innerWidth >= 768) {
      sep2.style.display = 'inline-flex';
      nameLong.style.display = 'inline';
    }
  }
}

function renderCompare(p) {
  const cols = [
    { img: p.images[0], brand: p.brand, name: p.name, discount: p.discount, price: p.price, oldPrice: p.oldPrice, self: true },
    ...p.compare.products,
  ];
  const cell = c => `
    <th scope="col" class="compare-col">
      <div class="compare-product-cell">
        <div class="compare-product-img-wrap">
          <img src="${c.img}" alt="${c.name}" loading="lazy" />
          ${c.self ? '<span class="this-product-badge">Tu producto</span>' : ''}
        </div>
        <span class="compare-brand">${c.brand}</span>
        <span class="compare-name">${c.name}</span>
        ${c.discount ? `<span class="compare-badge">-${c.discount}%</span>` : ''}
        <span class="compare-price">${c.price}</span>
        ${c.oldPrice ? `<span class="compare-old">${c.oldPrice}</span>` : ''}
      </div>
    </th>`;
  return `
    <section class="compare-section" aria-labelledby="compare-title">
      <h2 id="compare-title" class="compare-title">Compará con productos similares</h2>
      <div class="compare-wrap">
        <table class="compare-table">
          <thead><tr>${cols.map(cell).join('')}</tr></thead>
          <tbody>
            ${p.compare.rows.map(r => `
              <tr class="compare-label-row"><th scope="rowgroup" colspan="${cols.length}">${r.label}</th></tr>
              <tr class="compare-values-row">${r.values.map(v => `<td>${v}</td>`).join('')}</tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>`;
}

function initStickyBuy() {
  const bar = document.getElementById('sticky-buy');
  const target = document.querySelector('.btn-buy:not(.sticky-buy-btn)');
  if (!bar || !target) return;
  const update = () => {
    const r = target.getBoundingClientRect();
    const show = r.bottom < 0;  // botão original já saiu da tela por cima
    bar.classList.toggle('show', show);
    bar.setAttribute('aria-hidden', String(!show));
    document.body.classList.toggle('has-sticky-buy', show);
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

let qty = 1;
function changeQty(dir) {
  qty = Math.max(1, qty + dir);
  const el = document.getElementById('qty-display');
  if (el) el.textContent = qty;
}

function selectImg(idx, src) {
  const main = document.getElementById('main-product-img');
  if (main) main.src = src;

  document.querySelectorAll('.thumb-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i === idx);
  });
  currentImgIndex = idx;
}

const DEFAULT_CHECKOUT_URL = 'https://cybereasy.shop/checkouts/cn/hWNJkrVmNW9Tg3200fzp8giX/es-ar/information?_r=AQABk_QLKMZOAM0cKIXHuHHeTOk-XlmIPf2jTdSv9DxpeIlLVz2N&preview_theme_id=193614807328';

function scrollToReviews(e) {
  if (e) e.preventDefault();
  const target = document.getElementById('opiniones');
  if (target) {
    const headerOffset = 80;
    const y = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
}

function buyNow(id) {
  const p = PRODUCTS[id];
  let url = (p && p.checkoutUrl) || DEFAULT_CHECKOUT_URL;
  if (p && p.checkoutUrl && /\/cart\//.test(url)) url = url.replace(/:\d+$/, ':' + qty);
  window.open(url, '_blank', 'noopener,noreferrer');
}



function parsePrice(priceStr) {
  if (!priceStr) return 0;
  return parseFloat(priceStr.replace(/[^0-9,]/g, '').replace('.', '').replace(',', '.')) || 0;
}

function formatPrice(n) {
  return '$' + n.toLocaleString('es-AR', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

// =========================================
//  PRODUCTS DATABASE
// =========================================
const PRODUCTS = {
  'silla-gamer-marte': {
    id: 'silla-gamer-marte',
    name: 'Silla Gamer Marte 115-125x66x67 Cm Gris/Negro M+Design',
    brand: 'M+Design',
    sku: '1433435',
    category: 'Muebles',
    price: '$29.900',
    oldPrice: '$159.900',
    priceNoTax: '$24.710,74',
    discount: 81,
    stock: 7,
    stockPct: 35,
    images: [
      'images/easy/silla/1.jpg',
      'images/easy/silla/2.jpg',
      'images/easy/silla/3.jpg',
      'images/easy/silla/4.webp',
    ],
    description: `
      <div>
        <h3 style="margin-bottom:4px;font-weight:600;color:#1a1a1a">Silla Gamer Marte M+Design</h3>
        <p>La silla gamer Marte de M+Design es el equilibrio perfecto entre diseño y comodidad para tus largas sesiones frente a la computadora. Con un diseño ergonómico y materiales de alta calidad, vas a poder disfrutar de la mejor experiencia mientras trabajás o jugás.</p>
      </div>
      <div style="margin-top:16px">
        <h3 style="margin-bottom:4px;font-weight:600;color:#1a1a1a">Características Destacadas</h3>
        <ul style="list-style:disc;padding-left:20px;display:flex;flex-direction:column;gap:4px">
          <li>Diseño ergonómico con combinación de colores gris y negro que se adapta a cualquier ambiente.</li>
          <li>Dimensiones generosas de 115-125 cm de alto x 66 cm de ancho x 67 cm de profundidad para mayor comodidad.</li>
          <li>Construcción resistente con una combinación de materiales premium que incluye espuma de alta densidad para el asiento.</li>
          <li>Altura regulable para adaptarse a diferentes estaturas y escritorios.</li>
          <li>Base con rueditas que facilitan el desplazamiento sobre cualquier superficie.</li>
        </ul>
      </div>
    `,
    specs: [
      { label: 'Tipo de Producto', value: 'Sillas de Escritorio' },
      { label: 'Color', value: 'Gris / Negro' },
      { label: 'Altura regulable', value: 'Sí' },
      { label: 'Con ruedas', value: 'Sí' },
      { label: 'Composición Material', value: '50% Plástico, 15% Tela, 10% Metal, 15% Espuma, 10% Madera' },
      { label: 'Asiento', value: 'Espuma de alta densidad' },
    ],
    dimensions: [
      { label: 'Alto', value: '115-125 cm' },
      { label: 'Ancho', value: '66 cm' },
      { label: 'Profundidad', value: '67 cm' },
    ],
    related: [
      {
        id: 'sillon-michigan-beige',
        name: 'Sillón Ejecutivo Michigan Beige',
        brand: 'M+Design',
        price: '$181.300',
        oldPrice: '$259.000',
        discount: 30,
        img: 'images/easy/424345.jpg',
      },
      {
        id: 'silla-ejecutiva-6868',
        name: 'Silla de Escritorio Ejecutiva 6868 97x55x50 Cm',
        brand: 'M+Design',
        price: '$69.300',
        oldPrice: '$99.000',
        discount: 30,
        img: 'images/easy/similares/ejecutiva-6868.png',
      },
      {
        id: 'silla-malla',
        name: 'Silla de Escritorio con Malla y Apoyabrazos',
        brand: 'M+Design',
        price: '$85.500',
        oldPrice: '$114.000',
        discount: 25,
        img: 'images/easy/similares/malla.png',
      },
    ],
  },

  'freidora-de-aire-klauben': {
    id: 'freidora-de-aire-klauben',
    name: 'Freidora de Aire Digital 3.7 Lts 1300 W Blanca ARF2200wht Klauben',
    brand: 'Klauben',
    sku: '1421877',
    category: 'Electro',
    price: '$29.900',
    oldPrice: '$139.995',
    priceNoTax: '$24.710,74',
    discount: 79,
    stock: 5,
    stockPct: 25,
    images: [
      'images/easy/freidora/1.webp',
      'images/easy/freidora/2.webp',
    ],
    description: `
      <div>
        <h3 style="margin-bottom:4px;font-weight:600;color:#1a1a1a">Freidora de Aire Digital Klauben ARF2200wht</h3>
        <p>La Freidora de Aire Digital Klauben ARF2200wht es el electrodoméstico perfecto para cocinar de forma saludable y deliciosa. Con una capacidad de 3.7 litros y una potencia de 1300W, esta freidora te permite preparar tus comidas favoritas con hasta un 80% menos de grasa.</p>
      </div>
      <div style="margin-top:16px">
        <h3 style="margin-bottom:4px;font-weight:600;color:#1a1a1a">Características</h3>
        <ul style="list-style:disc;padding-left:20px;display:flex;flex-direction:column;gap:4px">
          <li>Panel de control digital táctil con 8 programas preestablecidos.</li>
          <li>Capacidad de 3.7 litros para cocinar porciones familiares.</li>
          <li>Potencia de 1300W para una cocción rápida y eficiente.</li>
          <li>Temperatura regulable de 80°C a 200°C.</li>
          <li>Temporizador de hasta 30 minutos con apagado automático.</li>
          <li>Canasto y bandeja desmontables y aptos para lavavajillas.</li>
        </ul>
      </div>
    `,
    specs: [
      { label: 'Capacidad', value: '3.7 L' },
      { label: 'Potencia', value: '1300 W' },
      { label: 'Color', value: 'Blanco' },
      { label: 'Temperatura máx', value: '200°C' },
      { label: 'Temporizador', value: 'Hasta 30 min' },
      { label: 'Panel de control', value: 'Digital' },
    ],
    dimensions: [
      { label: 'Alto', value: '30.5 cm' },
      { label: 'Ancho', value: '25.5 cm' },
      { label: 'Profundidad', value: '31.5 cm' },
    ],
    related: [
      {
        id: 'freidora-philco',
        name: 'Freidora de Aire Digital 4L Philco',
        brand: 'Philco',
        price: '$45.990',
        oldPrice: '$65.000',
        discount: 29,
        img: 'images/easy/aire-philco/1.webp',
      },
    ],
  },

  'set-taladro-percutor-total': {
    id: 'set-taladro-percutor-total',
    name: 'Set Taladro Percutor 20V 66Nm Brushless + Herramientas Manuales — 166 Piezas con Maletín',
    brand: 'Total',
    sku: '1428654',
    bestSeller: true,
    soldText: '+4.519 vendidos',
    category: 'Herramientas',
    price: '$29.900',
    oldPrice: '$159.900',
    priceNoTax: '$24.710,74',
    discount: 81,
    stock: 3,
    stockPct: 15,
    images: [
      'images/easy/taladro/1.jpg',
      'https://http2.mlstatic.com/D_Q_NP_974120-MLA119242686180_112026-R.webp',
      'https://http2.mlstatic.com/D_NQ_NP_2X_669249-MLA119242862768_112026-F.webp',
      'https://http2.mlstatic.com/D_NQ_NP_2X_968510-MLA87732878253_072025-F.webp',
      'https://http2.mlstatic.com/D_NQ_NP_2X_602166-MLA87732839435_072025-F.webp',
      'https://http2.mlstatic.com/D_Q_NP_844686-MLA120947101297_112026-R.webp',
    ],
    checkoutUrl: 'https://cybereasy.shop/checkouts/cn/hWNJkrVmNW9Tg3200fzp8giX/es-ar/information?_r=AQABk_QLKMZOAM0cKIXHuHHeTOk-XlmIPf2jTdSv9DxpeIlLVz2N&preview_theme_id=193614807328',
    description: `
      <div>
        <h3 style="margin-bottom:4px;font-weight:600;color:#1a1a1a">Set Taladro Percutor 20V Total</h3>
        <p>El Set Taladro Percutor 20V de Total es el kit completo para todos tus proyectos de bricolaje y construcción. Con motor Brushless de 20V y un torque máximo de 66Nm, este taladro ofrece potencia y durabilidad en un solo equipo.</p>
      </div>
      <div style="margin-top:16px">
        <h3 style="margin-bottom:4px;font-weight:600;color:#1a1a1a">Incluye 166 piezas</h3>
        <ul style="list-style:disc;padding-left:20px;display:flex;flex-direction:column;gap:4px">
          <li>Taladro percutor inalámbrico 20V Brushless.</li>
          <li>2 baterías de litio 20V 2.0Ah + cargador rápido.</li>
          <li>Set completo de brocas, bits y puntas.</li>
          <li>Llaves, destornilladores y alicates de precisión.</li>
          <li>Maletín de transporte resistente con organizador interior.</li>
        </ul>
      </div>
      <div style="margin-top:16px;display:flex;flex-direction:column;gap:8px">
        <h3 style="font-weight:600;color:#1a1a1a">Por qué nos gusta el Set Taladro Percutor 20V Brushless 166 Piezas</h3>
        <p>Además del taladro, el maletín trae martillo, alicates, llaves, destornilladores, cinta métrica, brocas para mampostería, madera y metal, puntas, dados, tornillos y tacos: todo organizado y listo para usar. Ideal para carpintería, electricidad, reparaciones del hogar y bricolaje.</p>
        <p>Hacé ahora tu compra con retiro en el punto de entrega más cercano o envío a domicilio.</p>
      </div>
    `,
    specs: [
      { label: 'Voltaje', value: '20V' },
      { label: 'Torque máximo', value: '66 Nm' },
      { label: 'Motor', value: 'Brushless' },
      { label: 'Velocidades', value: '2' },
      { label: 'Cantidad de piezas', value: '166' },
      { label: 'Incluye batería', value: 'Sí (x2)' },
    ],
    extraSections: [
      { title: 'Rendimiento', rows: [
        { label: 'Torque', value: '66 Nm' },
        { label: 'Velocidades', value: '0-500 / 0-2000 RPM' },
        { label: 'Impactos', value: 'Hasta 30.000 impactos/min' },
        { label: 'Selector de torque', value: '22+1+1' },
        { label: 'Mandril', value: '13 mm sin llave' },
      ]},
      { title: 'Batería', rows: [
        { label: 'Tipo', value: 'Litio' },
        { label: 'Voltaje', value: '20V' },
        { label: 'Capacidad', value: '2.0Ah' },
        { label: 'Indicador de carga', value: 'Sí' },
      ]},
      { title: 'Contenido del Maletín', rows: [
        { label: 'Herramientas manuales', value: 'Martillo, alicates, llaves, destornilladores, cinta métrica' },
        { label: 'Accesorios', value: 'Brocas para mampostería, madera y metal, puntas, dados, tornillos y tacos' },
      ]},
      { title: 'Otras Características', rows: [
        { label: 'Marca', value: 'Total' },
        { label: 'Luz LED', value: 'Sí' },
        { label: 'Uso recomendado', value: 'Carpintería, electricidad, hogar y bricolaje' },
      ]},
    ],
    compare: {
      products: [
        { img: 'images/easy/322717.jpg', brand: 'Robust', name: 'Set 3 Maletines de Aluminio 73x38x36 Cm Reforzados Robust', discount: 15, price: '$259.080', oldPrice: '$304.800' },
        { img: 'images/easy/394239.jpg', brand: 'Bosch', name: 'Hidrolavadora GHP 4.50 2500 psi 440l/h', discount: 15, price: '$1.190.042,50', oldPrice: '$1.400.050' },
      ],
      rows: [
        { label: 'Tipo de Producto', values: ['Set de Herramientas', 'Maletines', 'Hidrolavadoras'] },
        { label: 'Piezas', values: ['166', '-', '-'] },
        { label: 'Voltaje', values: ['20V', '-', '-'] },
        { label: 'Torque', values: ['66 Nm', '-', '-'] },
        { label: 'Motor', values: ['Brushless', '-', '-'] },
        { label: 'Batería', values: ['Litio 2.0Ah', '-', '-'] },
        { label: 'Maletín', values: ['Sí', 'Sí', '-'] },
      ] },
    related: [
      {
        id: 'combo-trent',
        name: 'Combo Hidrolavadora + Aspiradora Trent',
        brand: 'Trent',
        price: '$31.900',
        oldPrice: '$159.900',
        discount: 80,
        img: 'images/easy/combo-trent/1.webp',
      },
      {
        id: 'maletines-robust',
        name: 'Set 3 Maletines de Aluminio 73x38x36 Cm Reforzados Robust',
        brand: 'Robust',
        price: '$259.080',
        oldPrice: '$304.800',
        discount: 15,
        img: 'images/easy/322717.jpg',
      },
      {
        id: 'hidrolavadora-bosch',
        name: 'Hidrolavadora GHP 4.50 2500 psi 440l/h',
        brand: 'Bosch',
        price: '$1.190.042,50',
        oldPrice: '$1.400.050',
        discount: 15,
        img: 'images/easy/394239.jpg',
      },
      {
        id: 'parrilla-beef-maker',
        name: 'Parrilla Carbón Plegable Triangular Beef Maker',
        brand: 'Beef Maker',
        price: '$46.741,50',
        oldPrice: '$54.990',
        discount: 15,
        img: 'images/easy/426383.jpg',
      },
      {
        id: 'freidora-de-aire-klauben',
        name: 'Freidora de Aire Digital 3.7 Lts 1300 W Blanca ARF2200wht Klauben',
        brand: 'Klauben',
        price: '$29.900',
        oldPrice: '$139.995',
        discount: 79,
        img: 'images/easy/freidora/1.webp',
      },
      {
        id: 'sombrilla-outzen',
        name: 'Sombrilla de Aluminio 3 Mts Crudo Outzen',
        brand: 'Outzen',
        price: '$139.990',
        oldPrice: '$199.990',
        discount: 30,
        img: 'images/easy/310968.jpg',
      },
    ],
  },

  'combo-hidrolavadora-aspiradora-trent': {
    id: 'combo-hidrolavadora-aspiradora-trent',
    name: 'Combo Hidrolavadora Aspiradora Eléctrica Alta Presión Trent HLT307 + VC19K Amarillo 50Hz',
    brand: 'Trent',
    sku: '1419832',
    category: 'Herramientas',
    price: '$31.900',
    oldPrice: '$159.900',
    priceNoTax: '$26.363,64',
    discount: 80,
    stock: 4,
    stockPct: 20,
    images: [
      'images/easy/combo-trent/1.webp',
      'images/easy/combo-trent/2.webp',
    ],
    description: `
      <div>
        <h3 style="margin-bottom:4px;font-weight:600;color:#1a1a1a">Combo Hidrolavadora + Aspiradora Trent</h3>
        <p>El combo Trent HLT307 + VC19K es la solución perfecta para mantener tu hogar y vehículo impecables. La hidrolavadora de alta presión elimina la suciedad más difícil, mientras que la aspiradora eléctrica se encarga de los detalles interiores.</p>
      </div>
      <div style="margin-top:16px">
        <h3 style="margin-bottom:4px;font-weight:600;color:#1a1a1a">Características</h3>
        <ul style="list-style:disc;padding-left:20px;display:flex;flex-direction:column;gap:4px">
          <li>Hidrolavadora HLT307 con motor eléctrico 1300W y presión de 100 bar.</li>
          <li>Aspiradora VC19K de 600W con capacidad de 12 litros.</li>
          <li>Frecuencia 50Hz. Tensión 220V.</li>
          <li>Incluye accesorios para autos, terraza y jardín.</li>
        </ul>
      </div>
    `,
    specs: [
      { label: 'Potencia hidrolavadora', value: '1300 W' },
      { label: 'Presión máxima', value: '100 bar' },
      { label: 'Potencia aspiradora', value: '600 W' },
      { label: 'Capacidad aspiradora', value: '12 L' },
      { label: 'Frecuencia', value: '50 Hz' },
      { label: 'Color', value: 'Amarillo' },
    ],
    related: [],
  },

  'aire-acondicionado-inverter-philco': {
    id: 'aire-acondicionado-inverter-philco',
    name: 'Aire Acondicionado Frio/Calor 3000 Fg Inverter 3750 W Phin37Ha2An Philco',
    brand: 'Philco',
    sku: '1382746',
    category: 'Electro',
    price: '$49.000',
    oldPrice: '$700.000',
    priceNoTax: '$40.495,87',
    discount: 93,
    stock: 2,
    stockPct: 10,
    images: [
      'images/easy/aire-philco/1.webp',
      'images/easy/aire-philco/2.webp',
    ],
    description: `
      <div>
        <h3 style="margin-bottom:4px;font-weight:600;color:#1a1a1a">Aire Acondicionado Inverter Philco Phin37Ha2An</h3>
        <p>El aire acondicionado inverter Philco Phin37Ha2An ofrece máximo confort y eficiencia energética para espacios de hasta 35m². Su tecnología Inverter ajusta la velocidad del compresor para mantener la temperatura deseada con el mínimo consumo de energía.</p>
      </div>
      <div style="margin-top:16px">
        <h3 style="margin-bottom:4px;font-weight:600;color:#1a1a1a">Características</h3>
        <ul style="list-style:disc;padding-left:20px;display:flex;flex-direction:column;gap:4px">
          <li>Capacidad de 3000 frigorías con tecnología Inverter.</li>
          <li>Función frío/calor para uso durante todo el año.</li>
          <li>Control remoto incluido.</li>
          <li>Modo sleep para un descanso más cómodo y eficiente.</li>
          <li>Bajo nivel de ruido: 20dB en modo silencioso.</li>
          <li>Filtro lavable de fácil limpieza.</li>
        </ul>
      </div>
    `,
    specs: [
      { label: 'Capacidad', value: '3000 Fg' },
      { label: 'Potencia', value: '3750 W' },
      { label: 'Tecnología', value: 'Inverter' },
      { label: 'Función', value: 'Frío / Calor' },
      { label: 'Gas refrigerante', value: 'R32' },
      { label: 'Clase energética', value: 'A++' },
    ],
    dimensions: [
      { label: 'Alto (unidad interior)', value: '29 cm' },
      { label: 'Ancho (unidad interior)', value: '89 cm' },
      { label: 'Profundidad (unidad interior)', value: '21 cm' },
    ],
    related: [
      {
        id: 'aire-klauben-inverter',
        name: 'Aire Acondicionado Split Frío/Calor Inverter Klauben',
        brand: 'Klauben',
        price: '$879.995,00',
        discount: null,
        img: 'images/easy/382954.jpg',
      },
    ],
  },
};


// =========================================
//  INIT
// =========================================
document.addEventListener('DOMContentLoaded', () => {
  initCarousel('hero');
  initBackToTop();
  initProductPage();
});
