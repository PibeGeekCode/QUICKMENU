// Lógica para la página pública de restaurante (restaurant.html)
import { getRestaurantMenu } from './menus.js';

const ACCOUNTS_KEY = 'quickmenu:accounts';

function getRestaurantById(id) {
  // Buscar en cuentas registradas
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    const accounts = raw ? JSON.parse(raw) : {};
    const acc = accounts[id];
    if (acc) {
      return {
        id: acc.email || id,
        restaurant: acc.restaurant,
        cuisine: acc.cuisine || 'General',
        city: acc.city || '',
        adminName: acc.adminName,
        email: acc.email,
        imagen: pickImageForCuisine(acc.cuisine, acc.restaurant),
        descripcion: acc.descripcion || `Bienvenido a ${acc.restaurant}`,
      };
    }
  } catch {}

  // Buscar en semillas
  const seeds = seededRestaurants();
  return seeds.find(s => s.id === id) || null;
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

function formatPrice(n) {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(n);
}

function renderRestaurantProfile(restaurant) {
  document.getElementById('restaurant-banner').src = restaurant.imagen;
  document.getElementById('restaurant-name').textContent = restaurant.restaurant;
  document.getElementById('restaurant-meta').textContent = [restaurant.cuisine, restaurant.city].filter(Boolean).join(' • ');
  document.getElementById('restaurant-description').textContent = restaurant.descripcion || '';
  document.title = `${restaurant.restaurant} — QuickMenu`;
}

function renderMenu(restaurantId) {
  const menu = getRestaurantMenu(restaurantId).filter(d => d.available !== false);
  const grid = document.getElementById('menu-grid');
  const tpl = document.getElementById('dish-card-template');
  grid.innerHTML = '';

  if (!menu.length) {
    grid.innerHTML = '<p class="muted">Este restaurante aún no ha publicado su menú.</p>';
    return;
  }

  menu.forEach(dish => {
    const node = tpl.content.cloneNode(true);
    const img = node.querySelector('.card-img');
    const title = node.querySelector('.card-title');
    const price = node.querySelector('.price');
    const desc = node.querySelector('.card-desc');
    const badge = node.querySelector('.badge');
    const btnAdd = node.querySelector('.btn-add');

    img.src = dish.imagen || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600';
    img.alt = dish.nombre;
    title.textContent = dish.nombre;
    price.textContent = formatPrice(dish.precio);
    desc.textContent = dish.descripcion || '';
    badge.textContent = dish.categoria || '';
    btnAdd.dataset.dishId = dish.id;
    btnAdd.dataset.restaurantId = restaurantId;

    grid.appendChild(node);
  });

  // Delegación para añadir al carrito
  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-add');
    if (!btn) return;
    const dishId = Number(btn.dataset.dishId);
    const dish = menu.find(d => d.id === dishId);
    if (dish) addToCart(dish);
  });
}

// ----- Carrito (reutilizado de app.js) -----
const state = { cart: [] };

function saveCart() {
  localStorage.setItem('quickmenu:cart', JSON.stringify(state.cart));
}
function loadCart() {
  try {
    const raw = localStorage.getItem('quickmenu:cart');
    state.cart = raw ? JSON.parse(raw) : [];
  } catch { state.cart = []; }
  renderCart();
}
function addToCart(dish) {
  const existing = state.cart.find(i => i.id === dish.id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: dish.id, nombre: dish.nombre, precio: dish.precio, imagen: dish.imagen, qty: 1 });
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
  const cont = document.getElementById('cart-items');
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
    row.querySelector('[data-action="dec"]').addEventListener('click', ()=> changeQty(i.id, -1));
    row.querySelector('[data-action="inc"]').addEventListener('click', ()=> changeQty(i.id, +1));
    row.querySelector('[data-action="rm"]').addEventListener('click', ()=> removeFromCart(i.id));
    frag.appendChild(row);
  });
  cont.appendChild(frag);
  const total = state.cart.reduce((s,i)=> s + i.precio * i.qty, 0);
  document.getElementById('cart-total').textContent = formatPrice(total);
  document.getElementById('cart-count').textContent = String(state.cart.reduce((s,i)=> s + i.qty, 0));
}
function bumpCartCount() {
  const el = document.getElementById('cart-count');
  el.style.transform = 'scale(1.2)';
  setTimeout(()=> el.style.transform = 'scale(1)', 150);
}
function toggleCart() { 
  const d = document.getElementById('cart-drawer'); 
  const ov = document.getElementById('overlay');
  const opened = d.classList.toggle('open');
  document.getElementById('cart-button').setAttribute('aria-expanded', String(opened));
  d.setAttribute('aria-hidden', String(!opened));
  ov.hidden = !opened;
}
function closeCart() { 
  const d = document.getElementById('cart-drawer'); 
  const ov = document.getElementById('overlay');
  d.classList.remove('open');
  document.getElementById('cart-button').setAttribute('aria-expanded', 'false');
  d.setAttribute('aria-hidden', 'true');
  ov.hidden = true;
}

function init() {
  const year = new Date().getFullYear();
  document.getElementById('year').textContent = year;

  const params = new URLSearchParams(window.location.search);
  const restaurantId = params.get('id');
  if (!restaurantId) {
    alert('Restaurante no especificado.');
    window.location.href = 'index.html';
    return;
  }

  const restaurant = getRestaurantById(restaurantId);
  if (!restaurant) {
    alert('Restaurante no encontrado.');
    window.location.href = 'index.html';
    return;
  }

  renderRestaurantProfile(restaurant);
  renderMenu(restaurantId);

  loadCart();
  document.getElementById('cart-button').addEventListener('click', toggleCart);
  document.getElementById('cart-close').addEventListener('click', closeCart);
  document.getElementById('overlay').addEventListener('click', closeCart);
  document.getElementById('cart-clear').addEventListener('click', clearCart);
  document.getElementById('cart-checkout').addEventListener('click', checkout);
}

document.addEventListener('DOMContentLoaded', init);
