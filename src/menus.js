// Gestión de menús (platos) por restaurante en localStorage
// Estructura: { [restaurantId]: [ { id, nombre, categoria, precio, descripcion, imagen, available }, ... ] }

const MENUS_KEY = 'quickmenu:menus';

export function readMenus() {
  try {
    const raw = localStorage.getItem(MENUS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

export function writeMenus(obj) {
  localStorage.setItem(MENUS_KEY, JSON.stringify(obj));
}

export function getRestaurantMenu(restaurantId) {
  const menus = readMenus();
  return menus[restaurantId] || [];
}

export function setRestaurantMenu(restaurantId, items) {
  const menus = readMenus();
  menus[restaurantId] = items;
  writeMenus(menus);
}

export function addDish(restaurantId, dish) {
  const menu = getRestaurantMenu(restaurantId);
  const newId = menu.length ? Math.max(...menu.map(d => d.id || 0)) + 1 : 1;
  const newDish = { id: newId, ...dish, available: dish.available !== false };
  menu.push(newDish);
  setRestaurantMenu(restaurantId, menu);
  return newDish;
}

export function updateDish(restaurantId, dishId, updates) {
  const menu = getRestaurantMenu(restaurantId);
  const idx = menu.findIndex(d => d.id === dishId);
  if (idx === -1) return null;
  menu[idx] = { ...menu[idx], ...updates };
  setRestaurantMenu(restaurantId, menu);
  return menu[idx];
}

export function deleteDish(restaurantId, dishId) {
  let menu = getRestaurantMenu(restaurantId);
  menu = menu.filter(d => d.id !== dishId);
  setRestaurantMenu(restaurantId, menu);
}

// Semillas de ejemplo para los 4 restaurantes demo
export function seedMenusIfEmpty() {
  const menus = readMenus();
  if (Object.keys(menus).length > 0) return; // Ya hay datos

  const seed = {
    'seed-1': [ // La Trattoria Romano
      { id: 1, nombre: 'Bruschetta', categoria: 'Entradas', precio: 4.5, descripcion: 'Pan tostado con tomate fresco y albahaca.', imagen: 'https://images.unsplash.com/photo-1604908176997-4316c6713f5a?q=80&w=600', available: true },
      { id: 2, nombre: 'Pasta Carbonara', categoria: 'Platos', precio: 12.0, descripcion: 'Pasta con huevo, panceta y queso pecorino.', imagen: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=600', available: true },
      { id: 3, nombre: 'Tiramisú', categoria: 'Postres', precio: 5.5, descripcion: 'Postre italiano clásico con café y mascarpone.', imagen: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=600', available: true },
    ],
    'seed-2': [ // El Ají Peruano
      { id: 1, nombre: 'Ceviche Clásico', categoria: 'Entradas', precio: 8.5, descripcion: 'Pescado fresco marinado en limón con cebolla y ají.', imagen: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600', available: true },
      { id: 2, nombre: 'Lomo Saltado', categoria: 'Platos', precio: 14.0, descripcion: 'Carne salteada con cebolla, tomate y papas fritas.', imagen: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?q=80&w=600', available: true },
    ],
    'seed-3': [ // La Taquería Feliz
      { id: 1, nombre: 'Tacos al Pastor', categoria: 'Platos', precio: 6.0, descripcion: 'Tacos con carne de cerdo marinada y piña.', imagen: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=600', available: true },
      { id: 2, nombre: 'Guacamole', categoria: 'Entradas', precio: 3.5, descripcion: 'Guacamole fresco hecho al momento.', imagen: 'https://images.unsplash.com/photo-1604467794349-0b74285de7e7?q=80&w=600', available: true },
    ],
    'seed-4': [ // Sakura Sushi Bar
      { id: 1, nombre: 'Sushi Mix', categoria: 'Platos', precio: 16.0, descripcion: 'Variedad de nigiri y rolls frescos.', imagen: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=600', available: true },
      { id: 2, nombre: 'Ramen Tonkotsu', categoria: 'Platos', precio: 11.0, descripcion: 'Ramen con caldo de hueso de cerdo y chashu.', imagen: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=600', available: true },
    ],
  };
  writeMenus(seed);
}
