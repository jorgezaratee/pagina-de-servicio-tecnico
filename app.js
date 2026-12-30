(() => {
  'use strict';

  const STORAGE_KEY = 'tecnofix_catalog_v1';
  const ADMIN_PASS_NORMALIZED = '1234';

  const DEFAULT_DATA = {
    config: {
      name: 'TecnoFix',
      currency: '$',
      phone: '+54 9 11 5555-0199',
      address: 'Av. San Martín 1245, Local 4',
      hours: 'Lun a Vie: 09:00 – 19:00 hs · Sáb: 09:30 – 13:30 hs',
      heroDesc:
        'Reparación profesional de notebooks, PC de escritorio, celulares y consolas. Contamos con repuestos certificados, accesorios y atención personalizada.',
    },
    services: [
      {
        id: 'srv-1',
        name: 'Diagnóstico Técnico Integral',
        category: 'Computadoras',
        price: 12000,
        duration: '24 hs',
        badge: 'Popular',
        description:
          'Revisión completa de hardware y software para notebooks o PC de escritorio. Se descuenta si aprobás la reparación.',
        image: '',
        active: true,
        featured: true,
      },
      {
        id: 'srv-2',
        name: 'Mantenimiento Preventivo + Pasta Térmica',
        category: 'Computadoras',
        price: 28000,
        duration: '24 hs',
        badge: 'Recomendado',
        description:
          'Limpieza interna de coolers, disipadores y recambio de pasta térmica de alta conductividad. Mejora temperatura y ruido.',
        image: '',
        active: true,
        featured: true,
      },
      {
        id: 'srv-3',
        name: 'Formateo e Instalación de Sistema Operativo',
        category: 'Computadoras',
        price: 25000,
        duration: '24 hs',
        badge: '',
        description:
          'Instalación limpia de Windows o Linux, drivers oficiales, suite básica de oficina y respaldo de archivos esenciales.',
        image: '',
        active: true,
        featured: false,
      },
      {
        id: 'srv-4',
        name: 'Cambio de Módulo / Pantalla Celular',
        category: 'Celulares',
        price: 45000,
        duration: '2–4 hs',
        badge: 'Expreso',
        description:
          'Reemplazo de pantalla LCD/OLED con repuestos testeados y garantía escrita de 90 días. Mano de obra incluida.',
        image: '',
        active: true,
        featured: true,
      },
      {
        id: 'srv-5',
        name: 'Cambio de Batería Smartphone',
        category: 'Celulares',
        price: 22000,
        duration: '1–2 hs',
        badge: 'Expreso',
        description:
          'Sustitución de batería degradada para recuperar autonomía real. Incluye prueba de carga y sellado.',
        image: '',
        active: true,
        featured: false,
      },
      {
        id: 'srv-6',
        name: 'Limpieza y Mantenimiento de Consolas',
        category: 'Consolas',
        price: 34000,
        duration: '24–48 hs',
        badge: 'Garantía 90d',
        description:
          'Desarme completo, limpieza de polvo, pasta térmica nueva y test de temperatura para PS4, PS5, Xbox o Nintendo Switch.',
        image: '',
        active: true,
        featured: false,
      },
      {
        id: 'srv-7',
        name: 'Configuración de Red Wi-Fi y Routers',
        category: 'Redes & Wi-Fi',
        price: 20000,
        duration: 'En el día',
        badge: '',
        description:
          'Optimización de señal, repetidores, red de invitados, seguridad WPA3 y cableado básico para hogares u oficinas.',
        image: '',
        active: true,
        featured: false,
      },
    ],
    products: [
      {
        id: 'prd-1',
        name: 'SSD NVMe 1TB PCIe 4.0',
        category: 'Almacenamiento',
        brand: 'Kingston · NV2',
        price: 82000,
        stock: 9,
        badge: 'Más vendido',
        description:
          'Velocidades de lectura de hasta 3500 MB/s. Ideal para acelerar notebooks y PC de escritorio al instante.',
        image: '',
        active: true,
        featured: true,
      },
      {
        id: 'prd-2',
        name: 'Memoria RAM DDR4 16GB 3200MHz',
        category: 'Repuestos',
        brand: 'Crucial · SODIMM',
        price: 49000,
        stock: 6,
        badge: '',
        description:
          'Módulo de bajo consumo para notebooks compatibles con DDR4. Mejora notablemente la multitarea.',
        image: '',
        active: true,
        featured: true,
      },
      {
        id: 'prd-3',
        name: 'Cargador Universal Notebook 65W USB-C',
        category: 'Cargadores',
        brand: 'Baseus · GaN Pro',
        price: 38000,
        stock: 4,
        badge: 'Stock bajo',
        description:
          'Carga rápida Power Delivery con protección contra sobrecarga y sobrecalentamiento. Incluye cable USB-C.',
        image: '',
        active: true,
        featured: true,
      },
      {
        id: 'prd-4',
        name: 'Pasta Térmica Alta Conductividad 4g',
        category: 'Repuestos',
        brand: 'Arctic · MX-4',
        price: 11500,
        stock: 15,
        badge: '',
        description:
          'Compuesto térmico no conductivo de larga duración para procesadores, tarjetas gráficas y consolas.',
        image: '',
        active: true,
        featured: false,
      },
      {
        id: 'prd-5',
        name: 'Cable HDMI 2.1 Ultra HD 4K/120Hz (2m)',
        category: 'Cables',
        brand: 'Ugreen · Mallado',
        price: 14500,
        stock: 12,
        badge: 'Nuevo',
        description:
          'Cable reforzado con conectores chapados en oro, compatible con PS5, Xbox Series, monitores gaming y TV 4K/8K.',
        image: '',
        active: true,
        featured: false,
      },
      {
        id: 'prd-6',
        name: 'Base Refrigerante para Notebook (2 Coolers)',
        category: 'Accesorios',
        brand: 'Redragon · Ivy',
        price: 29000,
        stock: 2,
        badge: 'Stock bajo',
        description:
          'Soporte ergonómico regulable en altura con ventiladores silenciosos e iluminación LED azul.',
        image: '',
        active: true,
        featured: false,
      },
      {
        id: 'prd-7',
        name: 'Hub USB-C 6 en 1 (HDMI + USB 3.0 + SD)',
        category: 'Accesorios',
        brand: 'Anker · Series 3',
        price: 44000,
        stock: 0,
        badge: '',
        description:
          'Adaptador compacto de aluminio con salida HDMI 4K, 3 puertos USB 3.0 y lector de tarjetas SD/microSD.',
        image: '',
        active: true,
        featured: false,
      },
    ],
  };

  // --- State ---
  let state = loadState();
  let isAdminAuthenticated = false;
  let serviceCategoryFilter = 'Todos';
  let productCategoryFilter = 'Todos';
  let cart = []; // { id, type, name, price, qty }

  // --- DOM Helpers ---
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULT_DATA);
      const parsed = JSON.parse(raw);
      if (!parsed.config || !Array.isArray(parsed.services) || !Array.isArray(parsed.products)) {
        return clone(DEFAULT_DATA);
      }
      return parsed;
    } catch {
      return clone(DEFAULT_DATA);
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function formatPrice(value) {
    const num = Number(value) || 0;
    const formatted = num.toLocaleString('es-AR', {
      minimumFractionDigits: num % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    });
    return `${state.config.currency}${formatted}`;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message, variant = 'info') {
    const container = $('#toast-container');
    const el = document.createElement('div');
    el.className = `toast ${variant}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  function getCategoryIcon(category, type) {
    const c = (category || '').toLowerCase();
    if (c.includes('celular') || c.includes('phone') || c.includes('móvil')) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>`;
    }
    if (c.includes('consola') || c.includes('gaming')) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="15" x2="15.01" y1="13" y2="13"/><line x1="18" x2="18.01" y1="11" y2="11"/><rect width="20" height="12" x="2" y="6" rx="2"/></svg>`;
    }
    if (c.includes('red') || c.includes('wi-fi') || c.includes('wifi')) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" x2="12.01" y1="20" y2="20"/></svg>`;
    }
    if (c.includes('almacenamiento') || c.includes('ssd') || c.includes('disco')) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/></svg>`;
    }
    if (c.includes('cargador') || c.includes('energía') || c.includes('cable')) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`;
    }
    if (type === 'product') {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`;
    }
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="12" x="3" y="4" rx="2"/><line x1="2" x2="22" y1="20" y2="20"/></svg>`;
  }

  // --- Rendering Public View ---
  function renderConfig() {
    const c = state.config;
    document.title = `${c.name} — Catálogo de Servicio Técnico`;
    $('#header-brand-name').textContent = c.name;
    $('#footer-brand-name').textContent = c.name;
    $('#footer-copy-name').textContent = c.name;
    $('#admin-business-title').textContent = c.name;
    $('#hero-desc').textContent = c.heroDesc;
    $('#footer-hours').textContent = c.hours;
    $('#footer-address').textContent = c.address;
    $('#footer-phone').textContent = c.phone;
    $('#footer-year').textContent = new Date().getFullYear();

    const activeServices = state.services.filter((s) => s.active).length;
    const activeProducts = state.products.filter((p) => p.active).length;
    $('#hero-services-count').textContent = activeServices;
    $('#hero-products-count').textContent = activeProducts;
  }

  function renderFilterChips(containerId, items, activeCat, onSelect) {
    const container = $(containerId);
    const categories = ['Todos', ...new Set(items.filter((i) => i.active).map((i) => i.category))];
    if (!categories.includes(activeCat)) {
      activeCat = 'Todos';
      onSelect('Todos');
      return;
    }
    container.innerHTML = categories
      .map(
        (cat) =>
          `<button class="chip ${cat === activeCat ? 'active' : ''}" type="button" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
      )
      .join('');
    container.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => onSelect(btn.dataset.cat));
    });
  }

  function sortItems(items, mode) {
    const list = [...items];
    switch (mode) {
      case 'price-asc':
        return list.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return list.sort((a, b) => b.price - a.price);
      case 'name':
        return list.sort((a, b) => a.name.localeCompare(b.name));
      case 'featured':
      default:
        return list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }
  }

  function renderServices() {
    renderFilterChips('#services-filters', state.services, serviceCategoryFilter, (cat) => {
      serviceCategoryFilter = cat;
      renderServices();
    });

    const query = $('#services-search').value.trim().toLowerCase();
    const sortMode = $('#services-sort').value;

    let list = state.services.filter((s) => s.active);
    if (serviceCategoryFilter !== 'Todos') {
      list = list.filter((s) => s.category === serviceCategoryFilter);
    }
    if (query) {
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(query) ||
          s.description.toLowerCase().includes(query) ||
          s.category.toLowerCase().includes(query)
      );
    }
    list = sortItems(list, sortMode);

    const grid = $('#services-grid');
    if (list.length === 0) {
      grid.innerHTML = `<div class="empty-state">No encontramos servicios que coincidan con tu búsqueda.</div>`;
      return;
    }

    grid.innerHTML = list
      .map((s) => {
        const mediaContent = s.image
          ? `<img src="${escapeHtml(s.image)}" alt="${escapeHtml(s.name)}" loading="lazy" />`
          : `<div class="item-media-icon">${getCategoryIcon(s.category, 'service')}</div>`;
        return `
          <article class="item-card">
            <div class="item-media">
              ${mediaContent}
              <div class="card-badges">
                <span>${s.badge ? `<span class="tag tag-primary">${escapeHtml(s.badge)}</span>` : ''}</span>
                <span>${s.featured ? `<span class="tag tag-soft">★ Destacado</span>` : ''}</span>
              </div>
            </div>
            <div class="item-body">
              <div class="item-meta">
                <span>${escapeHtml(s.category)}</span>
                <span>${escapeHtml(s.duration || 'Consultar')}</span>
              </div>
              <h3 class="item-title">${escapeHtml(s.name)}</h3>
              <p class="item-desc">${escapeHtml(s.description)}</p>
              <div class="item-footer">
                <span class="item-price">${formatPrice(s.price)}</span>
                <button class="btn btn-primary btn-sm" type="button" data-add-service="${escapeHtml(s.id)}">Solicitar</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-add-service]').forEach((btn) => {
      btn.addEventListener('click', () => addToCart('service', btn.dataset.addService));
    });
  }

  function renderProducts() {
    renderFilterChips('#products-filters', state.products, productCategoryFilter, (cat) => {
      productCategoryFilter = cat;
      renderProducts();
    });

    const query = $('#products-search').value.trim().toLowerCase();
    const sortMode = $('#products-sort').value;

    let list = state.products.filter((p) => p.active);
    if (productCategoryFilter !== 'Todos') {
      list = list.filter((p) => p.category === productCategoryFilter);
    }
    if (query) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          (p.brand || '').toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }
    list = sortItems(list, sortMode);

    const grid = $('#products-grid');
    if (list.length === 0) {
      grid.innerHTML = `<div class="empty-state">No encontramos productos que coincidan con tu búsqueda.</div>`;
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const stock = Number(p.stock) || 0;
        let stockTag = `<span class="tag tag-success">En stock (${stock})</span>`;
        if (stock === 0) stockTag = `<span class="tag tag-danger">Agotado</span>`;
        else if (stock <= 4) stockTag = `<span class="tag tag-warning">Stock bajo (${stock})</span>`;

        const mediaContent = p.image
          ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" />`
          : `<div class="item-media-icon">${getCategoryIcon(p.category, 'product')}</div>`;

        return `
          <article class="item-card">
            <div class="item-media product-media">
              ${mediaContent}
              <div class="card-badges">
                <span>${p.badge ? `<span class="tag tag-primary">${escapeHtml(p.badge)}</span>` : ''}</span>
                <span>${stockTag}</span>
              </div>
            </div>
            <div class="item-body">
              <div class="item-meta">
                <span>${escapeHtml(p.category)}</span>
                <span>${p.featured ? '★ Destacado' : ''}</span>
              </div>
              <h3 class="item-title">${escapeHtml(p.name)}</h3>
              ${p.brand ? `<div class="item-subinfo">${escapeHtml(p.brand)}</div>` : ''}
              <p class="item-desc">${escapeHtml(p.description)}</p>
              <div class="item-footer">
                <span class="item-price">${formatPrice(p.price)}</span>
                <button
                  class="btn btn-primary btn-sm"
                  type="button"
                  data-add-product="${escapeHtml(p.id)}"
                  ${stock === 0 ? 'disabled' : ''}
                >
                  ${stock === 0 ? 'Sin stock' : 'Agregar'}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-add-product]').forEach((btn) => {
      btn.addEventListener('click', () => addToCart('product', btn.dataset.addProduct));
    });
  }

  function renderAllPublic() {
    renderConfig();
    renderServices();
    renderProducts();
  }

  // --- Cart / Quote Drawer ---
  function addToCart(type, id) {
    const source = type === 'service' ? state.services : state.products;
    const item = source.find((i) => i.id === id);
    if (!item) return;

    const existing = cart.find((c) => c.id === id && c.type === type);
    if (existing) {
      if (type === 'product' && existing.qty >= Number(item.stock)) {
        showToast('No hay más stock disponible de este producto.', 'error');
        return;
      }
      existing.qty += 1;
    } else {
      cart.push({ id: item.id, type, name: item.name, price: Number(item.price), qty: 1 });
    }
    updateCartBadge();
    renderCart();
    showToast(`"${item.name}" agregado al presupuesto.`, 'success');
  }

  function updateCartBadge() {
    const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
    const badge = $('#cart-count');
    badge.textContent = totalQty;
    badge.hidden = totalQty === 0;
  }

  function renderCart() {
    const container = $('#cart-items-container');
    if (cart.length === 0) {
      container.innerHTML = `<div class="empty-state">Todavía no agregaste servicios ni productos.</div>`;
      $('#cart-total').textContent = formatPrice(0);
      return;
    }

    container.innerHTML = cart
      .map(
        (item, idx) => `
        <div class="cart-item">
          <div class="cart-item-info">
            <span class="cart-item-type">${item.type === 'service' ? 'Servicio' : 'Producto'}</span>
            <span class="cart-item-title">${escapeHtml(item.name)}</span>
            <span class="cart-item-price">${formatPrice(item.price)} c/u</span>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" type="button" data-qty-idx="${idx}" data-delta="-1" aria-label="Quitar uno">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" type="button" data-qty-idx="${idx}" data-delta="1" aria-label="Agregar uno">+</button>
          </div>
        </div>
      `
      )
      .join('');

    container.querySelectorAll('[data-qty-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.qtyIdx);
        const delta = Number(btn.dataset.delta);
        const entry = cart[idx];
        if (!entry) return;
        const nextQty = entry.qty + delta;
        if (nextQty <= 0) {
          cart.splice(idx, 1);
        } else {
          if (entry.type === 'product' && delta > 0) {
            const p = state.products.find((x) => x.id === entry.id);
            if (p && nextQty > Number(p.stock)) {
              showToast('Alcanzaste el límite de stock disponible.', 'error');
              return;
            }
          }
          entry.qty = nextQty;
        }
        updateCartBadge();
        renderCart();
      });
    });

    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    $('#cart-total').textContent = formatPrice(total);
  }

  function buildQuoteText() {
    if (cart.length === 0) return '';
    const customer = $('#quote-customer-name').value.trim();
    const lines = [`Hola *${state.config.name}*, quisiera consultar por el siguiente presupuesto:`];
    if (customer) lines.push(`Nombre: ${customer}`);
    lines.push('');
    cart.forEach((i) => {
      const label = i.type === 'service' ? '[Servicio]' : '[Producto]';
      lines.push(`• ${i.qty}x ${label} ${i.name} — ${formatPrice(i.price * i.qty)}`);
    });
    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    lines.push('');
    lines.push(`Total estimado: *${formatPrice(total)}*`);
    return lines.join('\n');
  }

  // --- Admin View & Auth ---
  function openAdminFlow() {
    if (isAdminAuthenticated) {
      showAdminView();
    } else {
      $('#login-error').hidden = true;
      $('#admin-password-input').value = '';
      openModal('modal-login');
      setTimeout(() => $('#admin-password-input').focus(), 50);
    }
  }

  function showAdminView() {
    $('#public-view').hidden = true;
    $('#admin-view').hidden = false;
    window.scrollTo({ top: 0, behavior: 'instant' });
    renderAdminDashboard();
  }

  function showPublicView() {
    $('#admin-view').hidden = true;
    $('#public-view').hidden = false;
    renderAllPublic();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderAdminDashboard() {
    const activeSrv = state.services.filter((s) => s.active).length;
    const activePrd = state.products.filter((p) => p.active).length;
    const featuredCount =
      state.services.filter((s) => s.featured).length + state.products.filter((p) => p.featured).length;
    const lowStockCount = state.products.filter((p) => Number(p.stock) <= 4).length;

    $('#kpi-services').textContent = state.services.length;
    $('#kpi-services-active').textContent = `${activeSrv} activos`;
    $('#kpi-products').textContent = state.products.length;
    $('#kpi-products-active').textContent = `${activePrd} activos`;
    $('#kpi-featured').textContent = featuredCount;
    $('#kpi-low-stock').textContent = lowStockCount;

    renderAdminServicesTable();
    renderAdminProductsTable();
    populateConfigForm();
  }

  function renderAdminServicesTable() {
    const q = $('#admin-services-search').value.trim().toLowerCase();
    const list = state.services.filter(
      (s) => !q || s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)
    );
    const tbody = $('#admin-services-tbody');
    if (list.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" class="muted" style="text-align:center;padding:28px;">No hay servicios para mostrar.</td></tr>`;
      return;
    }
    tbody.innerHTML = list
      .map(
        (s) => `
        <tr>
          <td>
            <div class="table-title">${escapeHtml(s.name)} ${s.featured ? '★' : ''}</div>
            <div class="table-sub">${escapeHtml(s.badge || 'Sin etiqueta')}</div>
          </td>
          <td>${escapeHtml(s.category)}</td>
          <td>${escapeHtml(s.duration || '—')}</td>
          <td><strong>${formatPrice(s.price)}</strong></td>
          <td>
            <span class="tag ${s.active ? 'tag-success' : 'tag-danger'}">${s.active ? 'Activo' : 'Oculto'}</span>
          </td>
          <td class="text-right">
            <div class="table-actions">
              <button class="btn btn-outline btn-sm" type="button" data-edit="service" data-id="${escapeHtml(s.id)}">Editar</button>
              <button class="btn btn-ghost btn-sm" type="button" data-toggle="service" data-id="${escapeHtml(s.id)}">${s.active ? 'Ocultar' : 'Activar'}</button>
              <button class="btn btn-danger-outline btn-sm" type="button" data-delete="service" data-id="${escapeHtml(s.id)}">Eliminar</button>
            </div>
          </td>
        </tr>
      `
      )
      .join('');
    bindAdminRowActions(tbody);
  }

  function renderAdminProductsTable() {
    const q = $('#admin-products-search').value.trim().toLowerCase();
    const list = state.products.filter(
      (p) =>
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.brand || '').toLowerCase().includes(q)
    );
    const tbody = $('#admin-products-tbody');
    if (list.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" class="muted" style="text-align:center;padding:28px;">No hay productos para mostrar.</td></tr>`;
      return;
    }
    tbody.innerHTML = list
      .map((p) => {
        const stock = Number(p.stock) || 0;
        const stockCls = stock === 0 ? 'tag-danger' : stock <= 4 ? 'tag-warning' : 'tag-success';
        return `
        <tr>
          <td>
            <div class="table-title">${escapeHtml(p.name)} ${p.featured ? '★' : ''}</div>
            <div class="table-sub">${escapeHtml(p.brand || 'Sin marca/SKU')}</div>
          </td>
          <td>${escapeHtml(p.category)}</td>
          <td><span class="tag ${stockCls}">${stock} unid.</span></td>
          <td><strong>${formatPrice(p.price)}</strong></td>
          <td>
            <span class="tag ${p.active ? 'tag-success' : 'tag-danger'}">${p.active ? 'Activo' : 'Oculto'}</span>
          </td>
          <td class="text-right">
            <div class="table-actions">
              <button class="btn btn-outline btn-sm" type="button" data-edit="product" data-id="${escapeHtml(p.id)}">Editar</button>
              <button class="btn btn-ghost btn-sm" type="button" data-toggle="product" data-id="${escapeHtml(p.id)}">${p.active ? 'Ocultar' : 'Activar'}</button>
              <button class="btn btn-danger-outline btn-sm" type="button" data-delete="product" data-id="${escapeHtml(p.id)}">Eliminar</button>
            </div>
          </td>
        </tr>
      `;
      })
      .join('');
    bindAdminRowActions(tbody);
  }

  function bindAdminRowActions(tbody) {
    tbody.querySelectorAll('[data-edit]').forEach((btn) => {
      btn.addEventListener('click', () => openItemModal(btn.dataset.edit, btn.dataset.id));
    });
    tbody.querySelectorAll('[data-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.toggle;
        const arr = type === 'service' ? state.services : state.products;
        const item = arr.find((x) => x.id === btn.dataset.id);
        if (!item) return;
        item.active = !item.active;
        saveState();
        renderAdminDashboard();
        renderAllPublic();
        showToast(`${item.name}: ${item.active ? 'activado' : 'ocultado'}.`, 'info');
      });
    });
    tbody.querySelectorAll('[data-delete]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.delete;
        const key = type === 'service' ? 'services' : 'products';
        const item = state[key].find((x) => x.id === btn.dataset.id);
        if (!item) return;
        if (!confirm(`¿Seguro que querés eliminar "${item.name}"?`)) return;
        state[key] = state[key].filter((x) => x.id !== btn.dataset.id);
        cart = cart.filter((c) => !(c.id === item.id && c.type === type));
        updateCartBadge();
        saveState();
        renderAdminDashboard();
        renderAllPublic();
        showToast(`"${item.name}" eliminado.`, 'info');
      });
    });
  }

  function openItemModal(type, id = null) {
    const isService = type === 'service';
    $('#item-type').value = type;
    $('#item-id').value = id || '';
    $('#field-duration').hidden = !isService;
    $('#field-stock').hidden = isService;
    $('#field-brand').hidden = isService;

    const existingCats = [
      ...new Set((isService ? state.services : state.products).map((x) => x.category)),
    ];
    $('#category-suggestions').innerHTML = existingCats
      .map((c) => `<option value="${escapeHtml(c)}"></option>`)
      .join('');

    if (id) {
      const item = (isService ? state.services : state.products).find((x) => x.id === id);
      if (!item) return;
      $('#item-modal-title').textContent = isService ? 'Editar Servicio' : 'Editar Producto';
      $('#item-name').value = item.name;
      $('#item-category').value = item.category;
      $('#item-price').value = item.price;
      $('#item-badge').value = item.badge || '';
      $('#item-image').value = item.image || '';
      $('#item-description').value = item.description || '';
      $('#item-active').checked = Boolean(item.active);
      $('#item-featured').checked = Boolean(item.featured);
      if (isService) {
        $('#item-duration').value = item.duration || '';
      } else {
        $('#item-stock').value = item.stock ?? 0;
        $('#item-brand').value = item.brand || '';
      }
    } else {
      $('#item-modal-title').textContent = isService ? 'Nuevo Servicio' : 'Nuevo Producto';
      $('#item-form').reset();
      $('#item-type').value = type;
      $('#item-id').value = '';
      $('#item-active').checked = true;
      $('#item-featured').checked = false;
      $('#item-stock').value = 5;
    }
    openModal('modal-item');
  }

  function populateConfigForm() {
    const c = state.config;
    $('#cfg-name').value = c.name;
    $('#cfg-currency').value = c.currency;
    $('#cfg-phone').value = c.phone;
    $('#cfg-address').value = c.address;
    $('#cfg-hours').value = c.hours;
    $('#cfg-desc').value = c.heroDesc;
  }

  // --- Modal Helpers ---
  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.hidden = false;
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.hidden = true;
  }

  // --- Event Listeners ---
  function initEvents() {
    // Search & sort
    $('#services-search').addEventListener('input', renderServices);
    $('#services-sort').addEventListener('change', renderServices);
    $('#products-search').addEventListener('input', renderProducts);
    $('#products-sort').addEventListener('change', renderProducts);

    // Nav links when inside admin view
    $$('.nav-link, #brand-link').forEach((link) => {
      link.addEventListener('click', () => {
        if (!$('#admin-view').hidden) showPublicView();
        $$('.nav-link').forEach((l) => l.classList.remove('active'));
        if (link.classList.contains('nav-link')) link.classList.add('active');
      });
    });

    // Cart drawer
    $('#btn-open-cart').addEventListener('click', () => {
      renderCart();
      openModal('drawer-cart');
    });
    $('#btn-clear-cart').addEventListener('click', () => {
      cart = [];
      updateCartBadge();
      renderCart();
    });
    $('#btn-copy-quote').addEventListener('click', () => {
      const text = buildQuoteText();
      if (!text) return showToast('Agregá al menos un ítem primero.', 'error');
      navigator.clipboard?.writeText(text).then(
        () => showToast('Resumen copiado al portapapeles.', 'success'),
        () => showToast('No se pudo copiar automáticamente.', 'error')
      );
    });
    $('#btn-whatsapp-quote').addEventListener('click', () => {
      const text = buildQuoteText();
      if (!text) return showToast('Agregá al menos un ítem primero.', 'error');
      const digits = state.config.phone.replace(/\D/g, '');
      const url = `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });

    // Admin open / close
    $('#btn-open-admin').addEventListener('click', openAdminFlow);
    $('#footer-admin-link').addEventListener('click', openAdminFlow);
    $('#btn-admin-back-catalog').addEventListener('click', showPublicView);
    $('#btn-admin-logout').addEventListener('click', () => {
      isAdminAuthenticated = false;
      showPublicView();
      showToast('Sesión de administrador cerrada.', 'info');
    });

    // Toggle password visibility
    $('#btn-toggle-pw').addEventListener('click', () => {
      const input = $('#admin-password-input');
      const isPw = input.type === 'password';
      input.type = isPw ? 'text' : 'password';
      $('#btn-toggle-pw').textContent = isPw ? 'Ocultar' : 'Mostrar';
    });

    // Login submit (accepts "1234" or "1 2 3 4")
    $('#admin-login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = $('#admin-password-input').value;
      const normalized = raw.replace(/\s+/g, '');
      if (normalized === ADMIN_PASS_NORMALIZED) {
        isAdminAuthenticated = true;
        closeModal('modal-login');
        showAdminView();
        showToast('Bienvenido al panel de administración.', 'success');
      } else {
        $('#login-error').hidden = false;
        const modal = $('#modal-login .modal');
        modal.classList.remove('shake');
        void modal.offsetWidth;
        modal.classList.add('shake');
        $('#admin-password-input').select();
      }
    });

    // Admin tabs
    $$('[data-admin-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        $$('[data-admin-tab]').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.dataset.adminTab;
        $$('.admin-tab-panel').forEach((p) => (p.hidden = true));
        $(`#admin-panel-${target}`).hidden = false;
      });
    });

    // Admin searches & add buttons
    $('#admin-services-search').addEventListener('input', renderAdminServicesTable);
    $('#admin-products-search').addEventListener('input', renderAdminProductsTable);
    $('#btn-add-service').addEventListener('click', () => openItemModal('service'));
    $('#btn-add-product').addEventListener('click', () => openItemModal('product'));

    // Item form submit
    $('#item-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const type = $('#item-type').value;
      const isService = type === 'service';
      const id = $('#item-id').value;
      const key = isService ? 'services' : 'products';

      const payload = {
        id: id || `${isService ? 'srv' : 'prd'}-${Date.now()}`,
        name: $('#item-name').value.trim(),
        category: $('#item-category').value.trim(),
        price: Math.max(0, Number($('#item-price').value) || 0),
        badge: $('#item-badge').value.trim(),
        image: $('#item-image').value.trim(),
        description: $('#item-description').value.trim(),
        active: $('#item-active').checked,
        featured: $('#item-featured').checked,
      };

      if (isService) {
        payload.duration = $('#item-duration').value.trim();
      } else {
        payload.stock = Math.max(0, parseInt($('#item-stock').value, 10) || 0);
        payload.brand = $('#item-brand').value.trim();
      }

      if (id) {
        const idx = state[key].findIndex((x) => x.id === id);
        if (idx !== -1) state[key][idx] = payload;
        showToast(`${isService ? 'Servicio' : 'Producto'} actualizado.`, 'success');
      } else {
        state[key].unshift(payload);
        showToast(`${isService ? 'Servicio' : 'Producto'} agregado.`, 'success');
      }

      saveState();
      closeModal('modal-item');
      renderAdminDashboard();
      renderAllPublic();
    });

    // Config save
    $('#config-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.config = {
        name: $('#cfg-name').value.trim() || 'TecnoFix',
        currency: $('#cfg-currency').value.trim() || '$',
        phone: $('#cfg-phone').value.trim(),
        address: $('#cfg-address').value.trim(),
        hours: $('#cfg-hours').value.trim(),
        heroDesc: $('#cfg-desc').value.trim(),
      };
      saveState();
      renderAdminDashboard();
      renderAllPublic();
      showToast('Configuración guardada correctamente.', 'success');
    });

    // Backup export/import/reset
    $('#btn-export-json').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `catalogo-${state.config.name.toLowerCase().replace(/\s+/g, '-')}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Catálogo exportado en JSON.', 'success');
    });

    $('#input-import-json').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed.config || !Array.isArray(parsed.services) || !Array.isArray(parsed.products)) {
            throw new Error('Formato inválido');
          }
          state = parsed;
          saveState();
          renderAdminDashboard();
          renderAllPublic();
          showToast('Catálogo importado correctamente.', 'success');
        } catch {
          showToast('El archivo JSON no tiene un formato válido.', 'error');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    $('#btn-reset-demo').addEventListener('click', () => {
      if (!confirm('¿Restaurar todos los servicios, productos y configuración a los valores de ejemplo?')) return;
      state = clone(DEFAULT_DATA);
      cart = [];
      updateCartBadge();
      saveState();
      renderAdminDashboard();
      renderAllPublic();
      showToast('Datos de ejemplo restaurados.', 'info');
    });

    // Close modals / drawers via buttons or backdrop click
    $$('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.close));
    });
    $$('.modal-backdrop, .drawer-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.hidden = true;
      });
    });

    // Escape key closes modals/drawers
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        $$('.modal-backdrop, .drawer-backdrop').forEach((el) => (el.hidden = true));
      }
    });
  }

  // --- Boot ---
  initEvents();
  renderAllPublic();
  updateCartBadge();
})();
