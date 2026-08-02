// State Management
let currentCategoryFilter = 'todos';
let productSelections = {};

// DOM Ready initialization
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initAuthForm();
  renderProducts();
});

// Navigation handling
function initNavigation() {
  document.querySelectorAll('[data-page]').forEach(element => {
    element.addEventListener('click', (e) => {
      e.preventDefault();
      const targetPage = element.getAttribute('data-page');
      navigateTo(targetPage);

      // Close mobile drawer if open
      const drawer = document.getElementById('mobileDrawer');
      if (drawer) drawer.classList.remove('open');
    });
  });

  // Mobile menu buttons
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const drawer = document.getElementById('mobileDrawer');

  if (mobileMenuBtn && drawer) {
    mobileMenuBtn.addEventListener('click', () => drawer.classList.add('open'));
  }
  if (closeDrawerBtn && drawer) {
    closeDrawerBtn.addEventListener('click', () => drawer.classList.remove('open'));
  }

  // Filter Buttons in Catalog
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategoryFilter = btn.getAttribute('data-category');
      renderProducts();
    });
  });
}

function navigateTo(pageId) {
  document.querySelectorAll('.page-view').forEach(page => {
    page.style.display = 'none';
  });

  const targetPageEl = document.getElementById(`page-${pageId}`);
  if (targetPageEl) {
    targetPageEl.style.display = 'block';
  }

  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('data-page') === pageId) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Color Selection Handler - troca a IMAGEM do produto para mostrar a cor certa do fardamento
function selectColor(productId, colorIdx) {
  if (!productSelections[productId]) productSelections[productId] = {};
  productSelections[productId].colorIndex = colorIdx;

  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const selectedColor = product.colors[colorIdx];

  const cards = document.querySelectorAll(`[id="card-${productId}"]`);
  cards.forEach(card => {
    const labelEl = card.querySelector('.selected-color-name');
    if (labelEl) labelEl.textContent = selectedColor.name;

    card.querySelectorAll('.color-btn').forEach((btn, idx) => {
      btn.classList.toggle('selected', idx === colorIdx);
    });

    const img = card.querySelector('.product-img-wrapper img');
    if (img && selectedColor.image) {
      img.style.filter = 'none';
      img.style.opacity = '0';
      setTimeout(() => {
        img.src = selectedColor.image;
        img.style.opacity = '1';
      }, 150);
    }

    card.style.borderColor = selectedColor.hex;
  });
}

function selectSize(productId, size) {
  if (!productSelections[productId]) productSelections[productId] = {};
  productSelections[productId].size = size;

  const cards = document.querySelectorAll(`[id="card-${productId}"]`);
  cards.forEach(card => {
    card.querySelectorAll('.size-btn').forEach(btn => {
      if (btn.textContent === size) {
        btn.classList.add('selected');
      } else {
        btn.classList.remove('selected');
      }
    });
  });
}

function renderProducts() {
  const homeContainer = document.getElementById('homeFeaturedProducts');
  const catalogContainer = document.getElementById('fullCatalogProducts');

  if (homeContainer) {
    const featured = PRODUCTS.slice(0, 4);
    homeContainer.innerHTML = featured.map(p => createProductCardHTML(p)).join('');
  }

  if (catalogContainer) {
    const filtered = currentCategoryFilter === 'todos' 
      ? PRODUCTS 
      : PRODUCTS.filter(p => p.category === currentCategoryFilter);

    if (filtered.length === 0) {
      catalogContainer.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">Nenhum fardamento encontrado nesta categoria.</div>`;
    } else {
      catalogContainer.innerHTML = filtered.map(p => createProductCardHTML(p)).join('');
    }
  }
}

function createProductCardHTML(product) {
  const currentSel = productSelections[product.id] || { colorIndex: 0, size: product.sizes[0] };
  const currentColor = product.colors[currentSel.colorIndex] || product.colors[0];

  return `
    <div class="product-card" id="card-${product.id}" style="border-color: ${currentColor.hex};">
      <div class="product-img-wrapper">
        <img src="${currentColor.image || product.image}" alt="${product.name}" loading="lazy" style="transition: opacity 0.15s ease, transform 0.5s ease;">
        <span class="product-sector-badge">${product.sectorBadge}</span>
        <div class="product-price-badge">
          R$ ${product.price.toFixed(2).replace('.', ',')}
          <span class="min-lot">Lote mín: ${product.minLot} un</span>
        </div>
      </div>

      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-desc">${product.description}</p>

        <div class="options-group">
          <label>Cor Selecionada: <strong class="selected-color-name" style="color:var(--gold-primary);">${currentColor.name}</strong></label>
          <div class="color-options">
            ${product.colors.map((c, idx) => `
              <button class="color-btn ${idx === currentSel.colorIndex ? 'selected' : ''}" 
                      style="background-color: ${c.hex};" 
                      title="${c.name}"
                      onclick="selectColor('${product.id}', ${idx})"></button>
            `).join('')}
          </div>
        </div>

        <div class="options-group">
          <label>Tamanhos Disponíveis:</label>
          <div class="size-options">
            ${product.sizes.map(s => `
              <button class="size-btn ${s === currentSel.size ? 'selected' : ''}"
                      onclick="selectSize('${product.id}', '${s}')">${s}</button>
            `).join('')}
          </div>
        </div>

        <button onclick="requestQuote('${product.id}')" class="btn-whatsapp">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
          Cotar Lote no WhatsApp
        </button>
      </div>
    </div>
  `;
}

function requestQuote(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const currentSel = productSelections[productId] || { colorIndex: 0, size: product.sizes[0] };
  const colorName = product.colors[currentSel.colorIndex].name;
  const size = currentSel.size || product.sizes[0];

  const msg = `Olá! Gostaria de solicitar um orçamento corporativo para o fardamento:\n\n` +
              `📌 *Produto:* ${product.name}\n` +
              `🎨 *Cor:* ${colorName}\n` +
              `📏 *Tamanho preferencial:* ${size}\n` +
              `📦 *Lote Mínimo:* ${product.minLot} unidades\n` +
              `💰 *Valor ref:* R$ ${product.price.toFixed(2).replace('.', ',')}/un\n\n` +
              `Poderia me enviar a cotação com aplicação da minha marca?`;

  const url = `https://wa.me/5586994939543?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}

// Auth Form Tab Handling
function initAuthForm() {
  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const mode = tab.getAttribute('data-mode');
      const formTitle = document.getElementById('authFormTitle');
      const btnSubmit = document.getElementById('authSubmitBtn');
      const registerFields = document.getElementById('registerExtraFields');
      const registerCTA = document.getElementById('registerCTA');

      if (mode === 'login') {
        formTitle.textContent = 'Acessar Portal do Cliente';
        btnSubmit.textContent = 'ENTRAR';
        btnSubmit.style.display = 'block';
        if (registerFields) registerFields.style.display = 'none';
        if (registerCTA) registerCTA.style.display = 'none';
      } else {
        formTitle.textContent = 'Cadastrar Empresa';
        btnSubmit.style.display = 'none';
        if (registerFields) registerFields.style.display = 'block';
        if (registerCTA) registerCTA.style.display = 'block';
      }
    });
  });
}

function handleAuthSubmit(e) {
  e.preventDefault();
  showToast("Acesso ao Portal efetuado com sucesso!");
}

// Toast System
function showToast(message) {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" stroke-width="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3500);
}

// =============================================================================
// TESTIMONIALS CAROUSEL
// =============================================================================
(function initTestimonialsCarousel() {
  const track = document.getElementById('tsTrack');
  const nextBtn = document.getElementById('tsNextBtn');
  const dots = document.querySelectorAll('.ts-dot');

  if (!track || !nextBtn) return;

  const slides = track.querySelectorAll('.ts-slide');
  const total = slides.length;
  let current = 0;

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  nextBtn.addEventListener('click', () => goTo(current + 1));

  dots.forEach(dot => {
    dot.addEventListener('click', () => goTo(parseInt(dot.dataset.index)));
  });

  setInterval(() => goTo(current + 1), 5000);
})();

// =============================================================================
// BRANDS CAROUSEL
// =============================================================================
(function initBrandsCarousel() {
  const track = document.getElementById('bsTrack');
  const dots = document.querySelectorAll('.bs-dot');

  if (!track) return;

  const slides = track.querySelectorAll('.bs-slide');
  const total = slides.length;
  let current = 0;

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => goTo(parseInt(dot.dataset.index)));
  });

  setInterval(() => goTo(current + 1), 4000);
})();
