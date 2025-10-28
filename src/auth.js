// Autenticación local (demo) usando localStorage + hash con salt (SHA-256)
// Nota: Para producción real se recomienda backend + PBKDF2/Argon2 + HTTPS.

import { $, uuid, bytesToHex, hexToBytes, sha256, emailRegex } from './utils.js';

const ACCOUNTS_KEY = 'quickmenu:accounts';
const SESSION_KEY = 'quickmenu:session';

function readAccounts() {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
function writeAccounts(obj) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(obj));
}

async function hashPassword(password, saltHex) {
  // hash = SHA-256( salt || password )
  const saltBytes = hexToBytes(saltHex);
  const pwdBytes = new TextEncoder().encode(password);
  const combo = new Uint8Array(saltBytes.length + pwdBytes.length);
  combo.set(saltBytes, 0);
  combo.set(pwdBytes, saltBytes.length);
  const digest = await sha256(combo);
  return bytesToHex(digest);
}

export async function registerAdmin({ restaurant, cuisine, city, adminName, email, password, confirm }) {
  // Validaciones
  if (!restaurant || restaurant.trim().length < 2) throw new Error('El nombre del restaurante es obligatorio.');
  if (!adminName || adminName.trim().length < 2) throw new Error('El nombre del administrador es obligatorio.');
  if (!email || !emailRegex().test(email)) throw new Error('Correo inválido.');
  if (!password || password.length < 8) throw new Error('La contraseña debe tener al menos 8 caracteres.');
  if (!/[0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) throw new Error('La contraseña debe incluir al menos un número o símbolo.');
  if (password !== confirm) throw new Error('Las contraseñas no coinciden.');

  const accounts = readAccounts();
  const key = email.toLowerCase();
  if (accounts[key]) throw new Error('Ya existe una cuenta con ese correo.');

  const salt = bytesToHex(crypto.getRandomValues(new Uint8Array(16)));
  const hash = await hashPassword(password, salt);

  accounts[key] = {
    restaurant: restaurant.trim(),
    cuisine: (cuisine||'').trim(),
    city: (city||'').trim(),
    adminName: adminName.trim(),
    email: key,
    salt,
    hash,
    createdAt: new Date().toISOString()
  };
  writeAccounts(accounts);
}

export async function login({ email, password }) {
  if (!email || !emailRegex().test(email)) throw new Error('Correo inválido.');
  if (!password) throw new Error('Ingrese su contraseña.');

  const accounts = readAccounts();
  const key = email.toLowerCase();
  const acc = accounts[key];
  if (!acc) throw new Error('Usuario o contraseña incorrectos.');

  const calc = await hashPassword(password, acc.salt);
  if (calc !== acc.hash) throw new Error('Usuario o contraseña incorrectos.');

  const session = { token: uuid(), email: acc.email, startedAt: Date.now() };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

export function requireAuth() {
  const sess = getSession();
  if (!sess) {
    window.location.href = '../auth/login.html';
  }
  return !!sess;
}

export function getCurrentAccount() {
  const sess = getSession();
  if (!sess) return null;
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    const accounts = raw ? JSON.parse(raw) : {};
    return accounts[sess.email] || null;
  } catch {
    return null;
  }
}

// Wire helpers to forms on dedicated pages
export function initRegisterPage() {
  const form = $('#register-form');
  const err = $('#register-error');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.textContent = '';
    const data = Object.fromEntries(new FormData(form));
    try {
      await registerAdmin({
        restaurant: data.restaurant,
        cuisine: data.cuisine,
        city: data.city,
        adminName: data.adminName,
        email: data.email,
        password: data.password,
        confirm: data.confirm,
      });
      alert('Cuenta creada. Ahora puedes iniciar sesión.');
      window.location.href = './login.html';
    } catch (ex) {
      err.textContent = ex.message || 'Error al registrar.';
    }
  });
}

export function initLoginPage() {
  const form = $('#login-form');
  const err = $('#login-error');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.textContent = '';
    const data = Object.fromEntries(new FormData(form));
    try {
      await login({ email: data.email, password: data.password });
      window.location.href = '../admin.html';
    } catch (ex) {
      err.textContent = ex.message || 'No fue posible iniciar sesión';
    }
  });
}
