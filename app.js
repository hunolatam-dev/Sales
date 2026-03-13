/* ============================================
   HUNO® — GESTIÓN DE INVENTARIO
   Application Logic v1.0
   ============================================ */

'use strict';

// ==============================
// DATA STORE (localStorage para persistencia)
// ==============================
const DB = {
  KEY_PRODUCTS: 'huno_products',
  KEY_CATEGORIES: 'huno_categories',
  KEY_MOVEMENTS: 'huno_movements',

  getProducts() {
    try { return JSON.parse(localStorage.getItem(this.KEY_PRODUCTS)) || []; }
    catch { return []; }
  },
  saveProducts(data) {
    localStorage.setItem(this.KEY_PRODUCTS, JSON.stringify(data));
  },
  getCategories() {
    try { return JSON.parse(localStorage.getItem(this.KEY_CATEGORIES)) || defaultCategories(); }
    catch { return defaultCategories(); }
  },
  saveCategories(data) {
    localStorage.setItem(this.KEY_CATEGORIES, JSON.stringify(data));
  },
  getMovements() {
    try { return JSON.parse(localStorage.getItem(this.KEY_MOVEMENTS)) || []; }
    catch { return []; }
  },
  saveMovements(data) {
    localStorage.setItem(this.KEY_MOVEMENTS, JSON.stringify(data));
  },
};

function defaultCategories() {
  return [
    { id: 'cat1', nombre: 'Alimentos', emoji: '🍖' },
    { id: 'cat2', nombre: 'Accesorios', emoji: '🎀' },
    { id: 'cat3', nombre: 'Higiene', emoji: '🧴' },
    { id: 'cat4', nombre: 'Juguetes', emoji: '🧸' },
    { id: 'cat5', nombre: 'Medicamentos', emoji: '💊' },
    { id: 'cat6', nombre: 'Ropa', emoji: '👕' },
  ];
}

function seedData() {
  if (DB.getProducts().length > 0) return;
  const products = [
    { id: genId(), nombre: 'Royal Canin Adult 15kg', sku: 'ALI-RC-001', barcode: '7891234567890', categoria: 'cat1', marca: 'Royal Canin', descripcion: 'Alimento seco para perros adultos', unidad: 'caja', stock: 45, stockMin: 10, stockMax: 100, costo: 28000, precio: 42000, precioMay: 38000, precioOft: null, iva: 19, tipoSii: 'bien', glosa: 'ALIM PERRO RC ADULT 15KG', controlStock: true, stockNeg: false, ubicacion: 'A-1', estado: 'activo', creadoEn: Date.now() },
    { id: genId(), nombre: 'Collar ajustable talla M', sku: 'ACC-COL-002', barcode: '', categoria: 'cat2', marca: 'PetLove', descripcion: 'Collar de nylon ajustable', unidad: 'unidad', stock: 8, stockMin: 15, stockMax: 80, costo: 3500, precio: 7990, precioMay: null, precioOft: 6990, iva: 19, tipoSii: 'bien', glosa: 'COLLAR AJUSTABLE M', controlStock: true, stockNeg: false, ubicacion: 'B-3', estado: 'activo', creadoEn: Date.now() },
    { id: genId(), nombre: 'Shampoo para perros 500ml', sku: 'HIG-SHA-003', barcode: '', categoria: 'cat3', marca: 'Virbac', descripcion: 'Shampoo hipoalergénico', unidad: 'unidad', stock: 0, stockMin: 5, stockMax: 50, costo: 5200, precio: 10990, precioMay: null, precioOft: null, iva: 19, tipoSii: 'bien', glosa: 'SHAMPOO PERRO 500ML', controlStock: true, stockNeg: false, ubicacion: 'C-2', estado: 'activo', creadoEn: Date.now() },
    { id: genId(), nombre: 'Juguete Kong Clásico L', sku: 'JUG-KON-004', barcode: '', categoria: 'cat4', marca: 'Kong', descripcion: 'Juguete resistente para perros grandes', unidad: 'unidad', stock: 22, stockMin: 5, stockMax: 40, costo: 8500, precio: 15990, precioMay: 13000, precioOft: null, iva: 19, tipoSii: 'bien', glosa: 'JUGUETE KONG L', controlStock: true, stockNeg: false, ubicacion: 'D-4', estado: 'activo', creadoEn: Date.now() },
    { id: genId(), nombre: 'Antipulgas Frontline Plus', sku: 'MED-FRO-005', barcode: '', categoria: 'cat5', marca: 'Merial', descripcion: 'Antipulgas para perros 10-20kg', unidad: 'unidad', stock: 4, stockMin: 8, stockMax: 30, costo: 6800, precio: 12990, precioMay: null, precioOft: null, iva: 19, tipoSii: 'bien', glosa: 'ANTIPULGAS FRONTLINE PLUS', controlStock: true, stockNeg: false, ubicacion: 'E-1', estado: 'activo', creadoEn: Date.now() },
    { id: genId(), nombre: 'Cat Chow Adulto 3kg', sku: 'ALI-CCH-006', barcode: '', categoria: 'cat1', marca: 'Purina', descripcion: 'Alimento seco para gatos adultos', unidad: 'caja', stock: 67, stockMin: 20, stockMax: 150, costo: 9200, precio: 16990, precioMay: 14500, precioOft: null, iva: 19, tipoSii: 'bien', glosa: 'ALIM GATO CAT CHOW 3KG', controlStock: true, stockNeg: false, ubicacion: 'A-2', estado: 'activo', creadoEn: Date.now() },
    { id: genId(), nombre: 'Cama ortopédica L', sku: 'ACC-CAM-007', barcode: '', categoria: 'cat2', marca: 'ComfortPet', descripcion: 'Cama ortopédica lavable', unidad: 'unidad', stock: 12, stockMin: 3, stockMax: 20, costo: 24000, precio: 45990, precioMay: null, precioOft: 39990, iva: 19, tipoSii: 'bien', glosa: 'CAMA ORTOPEDICA L', controlStock: true, stockNeg: false, ubicacion: 'F-1', estado: 'activo', creadoEn: Date.now() },
    { id: genId(), nombre: 'Arena sanitaria 5kg', sku: 'HIG-ARE-008', barcode: '', categoria: 'cat3', marca: 'Ever Clean', descripcion: 'Arena aglomerante con carbón activo', unidad: 'caja', stock: 3, stockMin: 10, stockMax: 60, costo: 7500, precio: 13990, precioMay: null, precioOft: null, iva: 19, tipoSii: 'bien', glosa: 'ARENA SANITARIA 5KG', controlStock: true, stockNeg: false, ubicacion: 'G-2', estado: 'activo', creadoEn: Date.now() },
  ];
  DB.saveProducts(products);
  DB.saveCategories(defaultCategories());
}

// ==============================
// STATE
// ==============================
let state = {
  products: [],
  categories: [],
  movements: [],
  filtered: [],
  currentPage: 1,
  itemsPerPage: 10,
  sortCol: '',
  sortDir: 'asc',
  viewMode: 'table',
  editingId: null,
  adjustingId: null,
  adjustType: 'entrada',
  searchQuery: '',
  filterCategoria: '',
  filterEstado: '',
};

// ==============================
// HELPERS
// ==============================
function genId() {
  return 'p_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
}

function fmtCLP(n) {
  if (!n && n !== 0) return '—';
  return '$' + Number(n).toLocaleString('es-CL');
}

function calcMargen(costo, precio) {
  if (!costo || !precio || precio <= 0) return 0;
  return Math.round(((precio - costo) / precio) * 100);
}

function getEstado(p) {
  if (p.estado === 'inactivo') return 'inactivo';
  if (p.stock <= 0) return 'sin_stock';
  if (p.stock <= p.stockMin) return 'bajo';
  return 'activo';
}

function getEstadoLabel(estado) {
  const m = { activo: 'Activo', bajo: 'Stock Bajo', sin_stock: 'Sin Stock', inactivo: 'Inactivo' };
  return m[estado] || estado;
}

function getCategoryName(id) {
  const cat = state.categories.find(c => c.id === id);
  return cat ? `${cat.emoji} ${cat.nombre}` : '—';
}

function getCategoryEmoji(id) {
  const cat = state.categories.find(c => c.id === id);
  return cat ? cat.emoji : '📦';
}

// ==============================
// MAIN INIT
// ==============================
document.addEventListener('DOMContentLoaded', () => {
  seedData();
  loadData();
  render();
  bindEvents();
});

function loadData() {
  state.products = DB.getProducts();
  state.categories = DB.getCategories();
  state.movements = DB.getMovements();
}

// ==============================
// RENDER
// ==============================
function render() {
  applyFilters();
  renderKPIs();
  renderTable();
  renderCategoryFilters();
  renderCategorySelects();
}

function applyFilters() {
  let items = [...state.products];

  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    items = items.filter(p =>
      p.nombre.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      (p.marca || '').toLowerCase().includes(q)
    );
  }

  if (state.filterCategoria) {
    items = items.filter(p => p.categoria === state.filterCategoria);
  }

  if (state.filterEstado) {
    items = items.filter(p => getEstado(p) === state.filterEstado);
  }

  // Sort
  if (state.sortCol) {
    items.sort((a, b) => {
      let va = a[state.sortCol], vb = b[state.sortCol];
      if (typeof va === 'string') va = va.toLowerCase();
      if (typeof vb === 'string') vb = vb.toLowerCase();
      if (va < vb) return state.sortDir === 'asc' ? -1 : 1;
      if (va > vb) return state.sortDir === 'asc' ? 1 : -1;
      return 0;
    });
  }

  state.filtered = items;
}

function renderKPIs() {
  const products = state.products;
  const total = products.length;
  const valorTotal = products.reduce((sum, p) => sum + (p.stock * p.costo || 0), 0);
  const bajo = products.filter(p => getEstado(p) === 'bajo').length;
  const sinStock = products.filter(p => getEstado(p) === 'sin_stock').length;

  el('kpiTotal').textContent = total;
  el('kpiValorTotal').textContent = fmtCLP(valorTotal);
  el('kpiStockBajo').textContent = bajo;
  el('kpiSinStock').textContent = sinStock;

  // Update badges
  const alertCount = bajo + sinStock;
  el('alertBadge').textContent = alertCount;
  el('alertBadge').style.display = alertCount > 0 ? '' : 'none';
  const notifBadge = document.querySelector('.icon-btn-badge');
  if (notifBadge) notifBadge.textContent = alertCount;
}

function renderTable() {
  const items = state.filtered;
  const total = items.length;
  const start = (state.currentPage - 1) * state.itemsPerPage;
  const end = start + state.itemsPerPage;
  const page = items.slice(start, end);
  const totalPages = Math.max(1, Math.ceil(total / state.itemsPerPage));

  el('tableCount').textContent = `${total} producto${total !== 1 ? 's' : ''}`;
  el('paginationInfo').textContent = `Mostrando ${total === 0 ? 0 : start + 1}-${Math.min(end, total)} de ${total}`;
  el('pageIndicator').textContent = `${state.currentPage} / ${totalPages}`;
  el('prevPage').disabled = state.currentPage <= 1;
  el('nextPage').disabled = state.currentPage >= totalPages;

  // TABLE
  const tbody = el('tableBody');
  if (page.length === 0) {
    tbody.innerHTML = `<tr><td colspan="11" style="text-align:center;padding:40px;color:var(--text3);">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="40" height="40" style="display:block;margin:0 auto 10px"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
      No hay productos que coincidan con los filtros
    </td></tr>`;
  } else {
    tbody.innerHTML = page.map(p => renderRow(p)).join('');
  }

  // GRID
  const grid = el('productGrid');
  grid.innerHTML = page.map(p => renderGridCard(p)).join('');
}

function renderRow(p) {
  const estado = getEstado(p);
  const margen = calcMargen(p.costo, p.precio);
  const stockPct = p.stockMax ? Math.min(100, (p.stock / p.stockMax) * 100) : (p.stock > 0 ? 60 : 0);
  let stockColor = 'var(--accent)';
  if (estado === 'bajo') stockColor = 'var(--orange)';
  if (estado === 'sin_stock') stockColor = 'var(--red)';
  let margenClass = margen >= 40 ? 'margen-bueno' : margen >= 20 ? 'margen-medio' : 'margen-malo';

  return `<tr data-id="${p.id}">
    <td class="th-check"><input type="checkbox" class="row-check" data-id="${p.id}" /></td>
    <td>
      <div class="product-name-cell">
        <div class="product-thumb">${getCategoryEmoji(p.categoria)}</div>
        <div class="product-name-text">
          <strong>${esc(p.nombre)}</strong>
          <span>${esc(p.marca || '')}</span>
        </div>
      </div>
    </td>
    <td><span class="sku-code">${esc(p.sku)}</span></td>
    <td>${getCategoryName(p.categoria)}</td>
    <td>
      <div class="stock-cell">
        <strong>${p.stock}</strong>
        <div class="stock-bar-wrap">
          <div class="stock-bar-fill" style="width:${stockPct}%;background:${stockColor}"></div>
        </div>
      </div>
    </td>
    <td style="color:var(--text3)">${p.stockMin || '—'}</td>
    <td>${fmtCLP(p.costo)}</td>
    <td><strong style="color:var(--accent)">${fmtCLP(p.precio)}</strong></td>
    <td><span class="margen-cell ${margenClass}">${margen}%</span></td>
    <td><span class="status-badge status-${estado}">${getEstadoLabel(estado)}</span></td>
    <td>
      <div class="actions-cell">
        <button class="action-btn accent" title="Ajustar stock" onclick="openAdjust('${p.id}')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
        </button>
        <button class="action-btn" title="Editar" onclick="openEdit('${p.id}')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
        </button>
        <button class="action-btn danger" title="Eliminar" onclick="deleteProduct('${p.id}')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
        </button>
      </div>
    </td>
  </tr>`;
}

function renderGridCard(p) {
  const margen = calcMargen(p.costo, p.precio);
  const estado = getEstado(p);
  return `<div class="product-grid-card" onclick="openEdit('${p.id}')">
    <div class="grid-thumb">${getCategoryEmoji(p.categoria)}</div>
    <div class="grid-name">${esc(p.nombre)}</div>
    <div class="grid-sku">${esc(p.sku)}</div>
    <div class="grid-meta">
      <span class="grid-price">${fmtCLP(p.precio)}</span>
      <span class="grid-stock">
        <span class="status-badge status-${estado}" style="font-size:10px">${p.stock} ud.</span>
      </span>
    </div>
  </div>`;
}

function renderCategoryFilters() {
  const select = el('filterCategoria');
  const current = select.value;
  const cats = state.categories;
  select.innerHTML = '<option value="">Todas las categorías</option>' +
    cats.map(c => `<option value="${c.id}" ${c.id === current ? 'selected' : ''}>${c.emoji} ${c.nombre}</option>`).join('');
}

function renderCategorySelects() {
  const select = el('pCategoria');
  const cats = state.categories;
  const blank = '<option value="">Seleccionar...</option>';
  select.innerHTML = blank + cats.map(c => `<option value="${c.id}">${c.emoji} ${c.nombre}</option>`).join('');
}

// ==============================
// MODAL: NUEVO / EDITAR PRODUCTO
// ==============================
function openNew() {
  state.editingId = null;
  resetForm();
  el('modalTitle').textContent = 'Nuevo Producto';
  el('modalOverlay').classList.add('open');
  activateTab('general');
}

function openEdit(id) {
  const p = state.products.find(x => x.id === id);
  if (!p) return;
  state.editingId = id;
  fillForm(p);
  el('modalTitle').textContent = 'Editar Producto';
  el('modalOverlay').classList.add('open');
  activateTab('general');
}

function resetForm() {
  const fields = ['pNombre','pSku','pBarcode','pMarca','pDescripcion',
    'pCosto','pPrecio','pPrecioMay','pPrecioOft','pPrecioIva',
    'pStock','pStockMin','pStockMax','pUbicacion','pGlosa'];
  fields.forEach(id => { const e = el(id); if (e) e.value = ''; });
  el('pUnidad').value = 'unidad';
  el('pEstado').value = 'activo';
  el('pIva').value = '19';
  el('pTipoSii').value = 'bien';
  el('pControlStock').checked = true;
  el('pStockNeg').checked = false;
  el('pCategoria').value = '';
  el('margenDisplay').textContent = '—';
  el('margenDisplay').style.color = '';
  el('margenBar').style.width = '0%';
  el('pPrecioIva').value = '';
}

function fillForm(p) {
  el('pNombre').value = p.nombre || '';
  el('pSku').value = p.sku || '';
  el('pBarcode').value = p.barcode || '';
  el('pMarca').value = p.marca || '';
  el('pDescripcion').value = p.descripcion || '';
  el('pUnidad').value = p.unidad || 'unidad';
  el('pEstado').value = p.estado || 'activo';
  el('pCosto').value = p.costo || '';
  el('pPrecio').value = p.precio || '';
  el('pPrecioMay').value = p.precioMay || '';
  el('pPrecioOft').value = p.precioOft || '';
  el('pStock').value = p.stock ?? '';
  el('pStockMin').value = p.stockMin || '';
  el('pStockMax').value = p.stockMax || '';
  el('pUbicacion').value = p.ubicacion || '';
  el('pIva').value = p.iva || 19;
  el('pTipoSii').value = p.tipoSii || 'bien';
  el('pGlosa').value = p.glosa || '';
  el('pControlStock').checked = p.controlStock !== false;
  el('pStockNeg').checked = p.stockNeg || false;
  if (p.categoria) el('pCategoria').value = p.categoria;
  updatePrecioIva();
  updateMargen();
}

function closeModal() {
  el('modalOverlay').classList.remove('open');
}

function activateTab(tabId) {
  document.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelector(`[data-tab="${tabId}"]`)?.classList.add('active');
  el(`tab-${tabId}`)?.classList.add('active');
}

function saveProduct() {
  const nombre = el('pNombre').value.trim();
  const sku = el('pSku').value.trim();
  const categoria = el('pCategoria').value;
  const costo = parseFloat(el('pCosto').value);
  const precio = parseFloat(el('pPrecio').value);
  const stock = parseInt(el('pStock').value);

  if (!nombre) { toast('El nombre del producto es requerido', 'error'); activateTab('general'); return; }
  if (!sku) { toast('El SKU es requerido', 'error'); activateTab('general'); return; }
  if (!categoria) { toast('Selecciona una categoría', 'error'); activateTab('general'); return; }
  if (isNaN(precio) || precio < 0) { toast('Ingresa un precio de venta válido', 'error'); activateTab('precios'); return; }

  // Check SKU duplicado
  const skuDup = state.products.find(p => p.sku === sku && p.id !== state.editingId);
  if (skuDup) { toast(`El SKU "${sku}" ya existe`, 'error'); activateTab('general'); return; }

  const product = {
    id: state.editingId || genId(),
    nombre,
    sku,
    barcode: el('pBarcode').value.trim(),
    categoria,
    marca: el('pMarca').value.trim(),
    descripcion: el('pDescripcion').value.trim(),
    unidad: el('pUnidad').value,
    estado: el('pEstado').value,
    costo: isNaN(costo) ? 0 : costo,
    precio,
    precioMay: parseFloat(el('pPrecioMay').value) || null,
    precioOft: parseFloat(el('pPrecioOft').value) || null,
    stock: isNaN(stock) ? 0 : stock,
    stockMin: parseInt(el('pStockMin').value) || 0,
    stockMax: parseInt(el('pStockMax').value) || null,
    ubicacion: el('pUbicacion').value.trim(),
    iva: parseInt(el('pIva').value),
    tipoSii: el('pTipoSii').value,
    glosa: el('pGlosa').value.trim(),
    controlStock: el('pControlStock').checked,
    stockNeg: el('pStockNeg').checked,
    creadoEn: state.editingId ? (state.products.find(p => p.id === state.editingId)?.creadoEn || Date.now()) : Date.now(),
    actualizadoEn: Date.now(),
  };

  if (state.editingId) {
    const idx = state.products.findIndex(p => p.id === state.editingId);
    state.products[idx] = product;
    toast('Producto actualizado correctamente', 'success');
  } else {
    state.products.push(product);
    toast(`"${nombre}" agregado al inventario`, 'success');
  }

  DB.saveProducts(state.products);
  closeModal();
  render();
}

function deleteProduct(id) {
  const p = state.products.find(x => x.id === id);
  if (!p) return;
  if (!confirm(`¿Eliminar "${p.nombre}"? Esta acción no se puede deshacer.`)) return;
  state.products = state.products.filter(x => x.id !== id);
  DB.saveProducts(state.products);
  render();
  toast(`"${p.nombre}" eliminado`, 'info');
}

// ==============================
// MODAL: AJUSTE DE STOCK
// ==============================
function openAdjust(id) {
  const p = state.products.find(x => x.id === id);
  if (!p) return;
  state.adjustingId = id;
  state.adjustType = 'entrada';
  el('adjustProductName').textContent = p.nombre;
  el('adjustCurrentStock').textContent = p.stock;
  el('adjustQty').value = '';
  el('adjustNota').value = '';
  el('adjustMotivo').value = 'compra';

  document.querySelectorAll('.movement-type').forEach(b => {
    b.classList.toggle('active', b.dataset.type === 'entrada');
  });

  el('adjustOverlay').classList.add('open');
}

function closeAdjust() {
  el('adjustOverlay').classList.remove('open');
}

function saveAdjust() {
  const id = state.adjustingId;
  const qty = parseInt(el('adjustQty').value);
  const motivo = el('adjustMotivo').value;
  const nota = el('adjustNota').value.trim();

  if (!id) return;
  if (isNaN(qty) || qty <= 0) { toast('Ingresa una cantidad válida', 'error'); return; }

  const idx = state.products.findIndex(p => p.id === id);
  if (idx === -1) return;

  const p = state.products[idx];
  const stockAnterior = p.stock;
  let nuevoStock;

  if (state.adjustType === 'entrada') nuevoStock = stockAnterior + qty;
  else if (state.adjustType === 'salida') nuevoStock = Math.max(0, stockAnterior - qty);
  else nuevoStock = qty; // ajuste directo

  state.products[idx].stock = nuevoStock;
  state.products[idx].actualizadoEn = Date.now();

  // Guardar movimiento
  const mov = {
    id: 'm_' + Date.now(),
    productoId: id,
    productoNombre: p.nombre,
    tipo: state.adjustType,
    cantidad: qty,
    stockAnterior,
    stockNuevo: nuevoStock,
    motivo,
    nota,
    fecha: Date.now(),
    usuario: 'Bastian',
  };
  const movs = DB.getMovements();
  movs.unshift(mov);
  DB.saveMovements(movs);

  DB.saveProducts(state.products);
  closeAdjust();
  render();
  toast(`Stock actualizado: ${stockAnterior} → ${nuevoStock} unidades`, 'success');
}

// ==============================
// PRICE CALCULATIONS
// ==============================
function updatePrecioIva() {
  const precio = parseFloat(el('pPrecio').value);
  if (!isNaN(precio) && precio > 0) {
    el('pPrecioIva').value = Math.round(precio * 1.19).toLocaleString('es-CL');
  } else {
    el('pPrecioIva').value = '';
  }
}

function updateMargen() {
  const costo = parseFloat(el('pCosto').value);
  const precio = parseFloat(el('pPrecio').value);
  const margen = calcMargen(costo, precio);
  const display = el('margenDisplay');
  const bar = el('margenBar');

  if (!isNaN(margen) && precio > 0 && costo >= 0) {
    display.textContent = `${margen}%`;
    const width = Math.min(100, Math.max(0, margen));
    let color = 'var(--red)';
    if (margen >= 40) color = 'var(--accent)';
    else if (margen >= 20) color = 'var(--yellow)';
    display.style.color = color;
    bar.style.width = width + '%';
    bar.style.background = color;
  } else {
    display.textContent = '—';
    display.style.color = '';
    bar.style.width = '0%';
  }
}

// ==============================
// EXPORT CSV
// ==============================
function exportCSV() {
  const headers = ['Nombre','SKU','Categoría','Marca','Stock','Stock Mín','Costo','Precio Venta','Margen %','Estado'];
  const rows = state.filtered.map(p => [
    p.nombre, p.sku,
    state.categories.find(c => c.id === p.categoria)?.nombre || '',
    p.marca, p.stock, p.stockMin, p.costo, p.precio,
    calcMargen(p.costo, p.precio) + '%', getEstadoLabel(getEstado(p))
  ]);
  const csv = [headers, ...rows].map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `huno_inventario_${new Date().toISOString().slice(0,10)}.csv`;
  a.click(); URL.revokeObjectURL(url);
  toast('Inventario exportado como CSV', 'success');
}

// ==============================
// TOAST
// ==============================
function toast(msg, type = 'success') {
  const icons = {
    success: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`,
    error: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
    info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  };
  const div = document.createElement('div');
  div.className = `toast toast-${type}`;
  div.innerHTML = icons[type] + `<span>${msg}</span>`;
  el('toastContainer').appendChild(div);
  setTimeout(() => {
    div.classList.add('toast-out');
    setTimeout(() => div.remove(), 200);
  }, 3000);
}

// ==============================
// EVENTS
// ==============================
function bindEvents() {
  // Sidebar nav
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', e => {
      e.preventDefault();
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      item.classList.add('active');
      const page = item.dataset.page;
      el('pageTitle').textContent = item.textContent.trim();
      // For now show only inventario page (others coming soon)
      document.querySelectorAll('.page-content').forEach(p => p.classList.remove('active'));
      const target = el(`page-${page}`);
      if (target) target.classList.add('active');
      else {
        // Show placeholder for other pages
        el('page-inventario').classList.add('active');
        toast(`Módulo "${item.textContent.trim()}" próximamente`, 'info');
      }
    });
  });

  // Mobile menu
  el('menuBtn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });

  // New product
  el('btnAddProduct').addEventListener('click', openNew);

  // Modal close
  el('modalClose').addEventListener('click', closeModal);
  el('btnCancelModal').addEventListener('click', closeModal);
  el('modalOverlay').addEventListener('click', e => { if (e.target === el('modalOverlay')) closeModal(); });

  // Save product
  el('btnSaveProduct').addEventListener('click', saveProduct);

  // Modal tabs
  document.querySelectorAll('.modal-tab').forEach(tab => {
    tab.addEventListener('click', () => activateTab(tab.dataset.tab));
  });

  // SKU auto-gen
  el('btnGenSku').addEventListener('click', () => {
    const nombre = el('pNombre').value.trim();
    const cat = el('pCategoria').value;
    const catCode = cat ? (state.categories.find(c => c.id === cat)?.nombre?.slice(0,3).toUpperCase() || 'GEN') : 'GEN';
    const nombreCode = nombre ? nombre.split(' ').map(w => w[0]).join('').toUpperCase().slice(0,3) : 'PRD';
    const num = String(state.products.length + 1).padStart(3, '0');
    el('pSku').value = `${catCode}-${nombreCode}-${num}`;
  });

  // Price calculations
  el('pPrecio').addEventListener('input', () => { updatePrecioIva(); updateMargen(); });
  el('pCosto').addEventListener('input', updateMargen);

  // Filters
  el('filterCategoria').addEventListener('change', e => {
    state.filterCategoria = e.target.value;
    state.currentPage = 1;
    render();
  });
  el('filterEstado').addEventListener('change', e => {
    state.filterEstado = e.target.value;
    state.currentPage = 1;
    render();
  });

  // Search
  el('globalSearch').addEventListener('input', e => {
    state.searchQuery = e.target.value.trim();
    state.currentPage = 1;
    render();
  });

  // Sort
  document.querySelectorAll('th.sortable').forEach(th => {
    th.addEventListener('click', () => {
      const col = th.dataset.col;
      if (state.sortCol === col) state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
      else { state.sortCol = col; state.sortDir = 'asc'; }
      document.querySelectorAll('th.sortable').forEach(t => t.classList.remove('sort-active'));
      th.classList.add('sort-active');
      render();
    });
  });

  // Pagination
  el('prevPage').addEventListener('click', () => { state.currentPage--; render(); });
  el('nextPage').addEventListener('click', () => { state.currentPage++; render(); });

  // View toggle
  el('viewTable').addEventListener('click', () => {
    state.viewMode = 'table';
    el('viewTable').classList.add('active'); el('viewGrid').classList.remove('active');
    el('tableView').classList.remove('hidden'); el('gridView').classList.add('hidden');
  });
  el('viewGrid').addEventListener('click', () => {
    state.viewMode = 'grid';
    el('viewGrid').classList.add('active'); el('viewTable').classList.remove('active');
    el('gridView').classList.remove('hidden'); el('tableView').classList.add('hidden');
  });

  // Export
  el('btnExport').addEventListener('click', exportCSV);

  // Select all
  el('selectAll').addEventListener('change', e => {
    document.querySelectorAll('.row-check').forEach(cb => cb.checked = e.target.checked);
  });

  // Adjust modal
  el('adjustClose').addEventListener('click', closeAdjust);
  el('btnCancelAdjust').addEventListener('click', closeAdjust);
  el('adjustOverlay').addEventListener('click', e => { if (e.target === el('adjustOverlay')) closeAdjust(); });
  el('btnSaveAdjust').addEventListener('click', saveAdjust);

  document.querySelectorAll('.movement-type').forEach(btn => {
    btn.addEventListener('click', () => {
      state.adjustType = btn.dataset.type;
      document.querySelectorAll('.movement-type').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeModal(); closeAdjust(); }
    if ((e.ctrlKey || e.metaKey) && e.key === 'n') { e.preventDefault(); openNew(); }
  });
}

// ==============================
// UTILITIES
// ==============================
function el(id) { return document.getElementById(id); }
function esc(str) {
  const d = document.createElement('div');
  d.textContent = str || '';
  return d.innerHTML;
}
