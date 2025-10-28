// QuickMenu - Pantalla principal con restaurantes

const ACCOUNTS_KEY = 'quickmenu:accounts';
const SESSION_KEY = 'quickmenu:session';

function readAccounts() {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

function seededRestaurants() {
  return [
    { 
      id: 'seed-1', 
      restaurant: 'La Trattoria Romano', 
      cuisine: 'Italiana', 
      city: 'Roma', 
      adminName: 'Marco Rossi',
      email: 'marco@trattoria.it',
      imagen: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop',
      descripcion: 'Auténtica cocina italiana con recetas tradicionales de la nonna.'
    },
    { 
      id: 'seed-2', 
      restaurant: 'El Ají Peruano', 
      cuisine: 'Peruana', 
      city: 'Lima', 
      adminName: 'Carmen Vargas',
      email: 'carmen@elaji.pe',
      imagen: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop',
      descripcion: 'Sabores peruanos: ceviches frescos, anticuchos y más.'
    },
    { 
      id: 'seed-3', 
      restaurant: 'La Taquería Feliz', 
      cuisine: 'Mexicana', 
      city: 'CDMX', 
      adminName: 'Luis Hernández',
      email: 'luis@taqueria.mx',
      imagen: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=1200&auto=format&fit=crop',
      descripcion: 'Tacos al pastor, quesadillas y guacamole hecho al momento.'
    },
    { 
      id: 'seed-4', 
      restaurant: 'Sakura Sushi Bar', 
      cuisine: 'Japonesa', 
      city: 'Tokio', 
      adminName: 'Yuki Tanaka',
      email: 'yuki@sakura.jp',
      imagen: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=1200&auto=format&fit=crop',
      descripcion: 'Sushi fresco y ramen tradicional en el corazón de Tokio.'
    },
  ];
}

function getRestaurants() {
  const accounts = Object.values(readAccounts());
  const mapped = accounts.map((acc, idx) => ({
    id: acc.email || `acc-${idx}`,
    restaurant: acc.restaurant,
    cuisine: acc.cuisine || 'General',
    city: acc.city || '',
    adminName: acc.adminName,
    email: acc.email,
    imagen: pickImageForCuisine(acc.cuisine, acc.restaurant),
    createdAt: acc.createdAt,
  }));
  const list = mapped.length ? mapped : seededRestaurants();
  return list;
}

function pickImageForCuisine(cuisine, name) {
  const base = 'https://images.unsplash.com/';
  const map = {
    Italiana: 'photo-1521389508051-d7ffb5dc8bbf',
    Peruana: 'photo-1544025162-d76694265947',
    Mexicana: 'photo-1601050690597-9f52f4f5f2f4',
    Japonesa: 'photo-1544025162-d76694265947',
    General: 'photo-1550547660-d9450f859349',
  };
  const key = (cuisine||'General').trim();
  const id = map[key] || map.General;
  return `${base}${id}?q=80&w=1200&auto=format&fit=crop`;
}

const state = {
  query: "",
  categoria: "todas",
  sort: "relevancia",
  cart: [], // el carrito queda para futuras pantallas de platos
};

const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

// Formato de precios (para el carrito)
function formatPrice(n) {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(n);
}

function filterData() {
  const q = state.query.trim().toLowerCase();
  const list = getRestaurants().filter(item => {
    const matchCat = state.categoria === 'todas' || (item.cuisine||'').toLowerCase() === state.categoria;
    const matchTxt = !q ||
      (item.restaurant||'').toLowerCase().includes(q) ||
      (item.cuisine||'').toLowerCase().includes(q) ||
      (item.city||'').toLowerCase().includes(q) ||
      (item.adminName||'').toLowerCase().includes(q);
    return matchCat && matchTxt;
  });
  return sortData(list, state.sort);
}

function sortData(list, sortKey) {
  const arr = [...list];
  switch (sortKey) {
    case 'precio-asc':
      return arr.sort((a,b) => a.precio - b.precio);
    case 'precio-desc':
      return arr.sort((a,b) => b.precio - a.precio);
    case 'nombre-asc':
      return arr.sort((a,b) => a.nombre.localeCompare(b.nombre));
    case 'nombre-desc':
      return arr.sort((a,b) => b.nombre.localeCompare(a.nombre));
    default:
      return arr; // relevancia = como vienen filtrados
  }
}

function renderList(list) {
  const grid = $('#menu-grid');
  const tpl = $('#card-template');
  grid.innerHTML = '';

  list.forEach(item => {
    const node = tpl.content.cloneNode(true);
    const card = node.querySelector('.restaurant-card');
    const img = node.querySelector('.card-img');
    const title = node.querySelector('.restaurant-title');
    const location = node.querySelector('.restaurant-location');
    const badge = node.querySelector('.badge-cuisine');
    const btnView = node.querySelector('.btn-view-menu');

    // Hacer la tarjeta clicable
    card.addEventListener('click', (e) => {
      // Si se hace clic en el botón, evitar propagación
      if (e.target.closest('.btn-view-menu')) return;
      window.location.href = `restaurant.html?id=${encodeURIComponent(item.id)}`;
    });

    // Configurar imagen
    img.src = item.imagen;
    img.alt = item.restaurant;
    
    // Configurar contenido
    title.textContent = item.restaurant;
    location.textContent = item.city || 'Sin ubicación';
    badge.textContent = item.cuisine || 'General';

    // Botón "Ver menú"
    btnView.addEventListener('click', (e) => {
      e.stopPropagation();
      window.location.href = `restaurant.html?id=${encodeURIComponent(item.id)}`;
    });

    grid.appendChild(node);
  });

  const count = $('#results-count');
  count.textContent = `${list.length} restaurante${list.length === 1 ? '' : 's'} disponible${list.length === 1 ? '' : 's'}`;
}

function update() {
  const list = filterData();
  renderList(list);
}

function setupInteractions() {
  // Búsqueda
  const input = $('#search-input');
  input.addEventListener('input', (e) => {
    state.query = e.target.value;
    update();
  });

  // Categorías dinámicas por tipo de cocina
  buildCategories();

  // Ordenamiento
  const sortSelect = $('#sort-select');
  sortSelect.addEventListener('change', () => {
    state.sort = sortSelect.value;
    update();
  });

  // Toggle del carrito (permanece para futuras vistas de platos)
  $('#cart-button').addEventListener('click', toggleCart);
  $('#cart-close').addEventListener('click', closeCart);
  $('#overlay').addEventListener('click', () => {
    closeCart();
  });

  $('#cart-clear').addEventListener('click', clearCart);
  $('#cart-checkout').addEventListener('click', checkout);
}

function init() {
  // Año en footer
  const year = new Date().getFullYear();
  document.getElementById('year').textContent = year;

  // Cargar carrito y semillas de menús
  loadCart();
  // Inicializar menús de ejemplo si no existen
  import('./menus.js').then(m => m.seedMenusIfEmpty()).catch(()=>{});
  setupInteractions();
  update();
}

document.addEventListener('DOMContentLoaded', init);

// ----- Carrito -----
function saveCart() {
  localStorage.setItem('quickmenu:cart', JSON.stringify(state.cart));
}
function buildCategories() {
  const nav = document.getElementById('categories');
  if (!nav) return;
  nav.innerHTML = '';
  const list = getRestaurants();
  const cuisines = Array.from(new Set(list.map(x => (x.cuisine||'').toLowerCase()).filter(Boolean))).sort();
  const createChip = (label, value, active=false) => {
    const b = document.createElement('button');
    b.className = 'chip' + (active ? ' active' : '');
    b.dataset.category = value;
    b.textContent = label;
    b.addEventListener('click', () => {
      nav.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      b.classList.add('active');
      state.categoria = value;
      update();
    });
    return b;
  };
  nav.appendChild(createChip('Todas', 'todas', true));
  cuisines.forEach(c => {
    const label = c.charAt(0).toUpperCase() + c.slice(1);
    nav.appendChild(createChip(label, c, false));
  });
}
function loadCart() {
  try {
    const raw = localStorage.getItem('quickmenu:cart');
    state.cart = raw ? JSON.parse(raw) : [];
  } catch {
    state.cart = [];
  }
  renderCart();
}
function addToCart(item) {
  const existing = state.cart.find(i => i.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: item.id, nombre: item.nombre, precio: item.precio, imagen: item.imagen, qty: 1 });
  }
  saveCart();
  renderCart();
  bumpCartCount();
}
function removeFromCart(id) {
  state.cart = state.cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}
function changeQty(id, delta) {
  const it = state.cart.find(i => i.id === id);
  if (!it) return;
  it.qty = Math.max(1, it.qty + delta);
  saveCart();
  renderCart();
}
function clearCart() {
  state.cart = [];
  saveCart();
  renderCart();
}
function checkout() {
  if (!state.cart.length) {
    alert('Tu carrito está vacío.');
    return;
  }
  const total = state.cart.reduce((s,i)=> s + i.precio * i.qty, 0);
  const lines = state.cart.map(i => `- ${i.nombre} x${i.qty} = ${formatPrice(i.precio * i.qty)}`);
  alert(`Pedido enviado:\n\n${lines.join('\n')}\n\nTotal: ${formatPrice(total)}`);
}
function renderCart() {
  const cont = $('#cart-items');
  cont.innerHTML = '';
  const frag = document.createDocumentFragment();
  state.cart.forEach(i => {
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <img src="${i.imagen}" alt="${i.nombre}" />
      <div>
        <p class="title">${i.nombre}</p>
        <p class="muted">${formatPrice(i.precio)}</p>
        <div class="qty" role="group" aria-label="Cantidad">
          <button data-action="dec" aria-label="Disminuir">−</button>
          <span>${i.qty}</span>
          <button data-action="inc" aria-label="Aumentar">＋</button>
          <button data-action="rm" aria-label="Quitar" style="margin-left:6px">🗑️</button>
        </div>
      </div>
      <div>${formatPrice(i.precio * i.qty)}</div>
    `;
    // Eventos de qty
    row.querySelector('[data-action="dec"]').addEventListener('click', ()=> changeQty(i.id, -1));
    row.querySelector('[data-action="inc"]').addEventListener('click', ()=> changeQty(i.id, +1));
    row.querySelector('[data-action="rm"]').addEventListener('click', ()=> removeFromCart(i.id));
    frag.appendChild(row);
  });
  cont.appendChild(frag);
  const total = state.cart.reduce((s,i)=> s + i.precio * i.qty, 0);
  $('#cart-total').textContent = formatPrice(total);
  $('#cart-count').textContent = String(state.cart.reduce((s,i)=> s + i.qty, 0));
}
function bumpCartCount() {
  const el = $('#cart-count');
  el.style.transform = 'scale(1.2)';
  setTimeout(()=> el.style.transform = 'scale(1)', 150);
}
function toggleCart() { const d = $('#cart-drawer'); const ov = $('#overlay');
  const opened = d.classList.toggle('open');
  $('#cart-button').setAttribute('aria-expanded', String(opened));
  d.setAttribute('aria-hidden', String(!opened));
  ov.hidden = !opened;
}
function closeCart() { const d = $('#cart-drawer'); const ov = $('#overlay');
  d.classList.remove('open');
  $('#cart-button').setAttribute('aria-expanded', 'false');
  d.setAttribute('aria-hidden', 'true');
  ov.hidden = true;
}
