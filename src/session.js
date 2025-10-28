// Renderiza acciones de sesión en el header (Entrar/Registro o Admin/Salir)
// Sin dependencias de import para que funcione incluso si se abre como archivo; usa localStorage directamente.

const SESSION_KEY = 'quickmenu:session';
const ACCOUNTS_KEY = 'quickmenu:accounts';

function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function logout() {
  localStorage.removeItem(SESSION_KEY);
}

function renderSessionArea() {
  const el = document.getElementById('session-area');
  if (!el) return;
  const sess = getSession();
  el.innerHTML = '';
  if (sess) {
    // Leer cuenta para mostrar nombre o restaurante
    let acc = null;
    try {
      const raw = localStorage.getItem(ACCOUNTS_KEY);
      const accounts = raw ? JSON.parse(raw) : {};
      acc = accounts[sess.email] || null;
    } catch {}

    if (acc) {
      const userChip = document.createElement('span');
      userChip.className = 'user-chip';
      userChip.title = `${acc.adminName} — ${acc.restaurant}`;
      userChip.textContent = acc.restaurant || acc.adminName || 'Admin';
      el.appendChild(userChip);
    }

    const admin = document.createElement('a');
    admin.href = 'admin.html';
    admin.className = 'icon-btn link-btn';
    admin.textContent = 'Admin';

    const salir = document.createElement('button');
    salir.type = 'button';
    salir.className = 'icon-btn';
    salir.textContent = 'Salir';
    salir.addEventListener('click', () => {
      logout();
      // Mantener al usuario en la misma página tras cerrar sesión
      window.location.reload();
    });

    el.appendChild(admin);
    el.appendChild(salir);
  } else {
    const entrar = document.createElement('a');
    entrar.href = 'auth/login.html';
    entrar.className = 'icon-btn link-btn';
    entrar.textContent = 'Entrar';

    const registro = document.createElement('a');
    registro.href = 'auth/register.html';
    registro.className = 'icon-btn link-btn';
    registro.textContent = 'Registro';

    el.appendChild(entrar);
    el.appendChild(registro);
  }
}

document.addEventListener('DOMContentLoaded', renderSessionArea);
