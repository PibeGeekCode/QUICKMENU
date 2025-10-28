# QuickMenu (HTML + CSS + JS)

Plataforma multi-restaurante para ejecutar localmente en VS Code sin frameworks ni backend.

## ¿Qué es QuickMenu?

QuickMenu es una plataforma donde múltiples restaurantes pueden:
- **Registrar su cuenta** (HU-01) con nombre, tipo de cocina y ciudad.
- **Gestionar su menú** de platos desde un panel de administración protegido (HU-02).
- **Aparecer en el directorio público** con búsqueda y filtros por tipo de cocina.
- Los **clientes** navegan restaurantes, ven sus cartas y pueden agregar platos al carrito.

## ¿Qué incluye?

- Estructura simple: `index.html`, `auth/`, `admin.html`, `restaurant.html`, `src/` y `assets/`
- UI responsive con barra de búsqueda y chips de categorías por tipo de cocina
- Sistema de autenticación local (registro, login, sesión en localStorage)
- Gestión de menús: cada admin crea/edita/elimina platos de su restaurante
- Carrito persistente para clientes

## Cómo ejecutar en local

Opción A (rápida): abrir el `index.html` en el navegador
- En VS Code, clic derecho sobre `index.html` > "Reveal in File Explorer"; luego doble clic para abrir en el navegador.

Opción B (recomendada): usar la extensión Live Server de VS Code
1. Instala la extensión "Live Server" (Ritwick Dey).
2. Abre este proyecto en VS Code.
3. Clic derecho en `index.html` > "Open with Live Server".

## Estructura

```
QuickMenu/
├─ index.html
├─ src/
│  ├─ styles.css
│  └─ app.js
└─ assets/
   └─ logo.svg
```

## Personalización

- Cambia los colores en `:root` dentro de `src/styles.css`.
- Ajusta los datos de ejemplo en `DATA` dentro de `src/app.js`.
- Agrega categorías modificando los botones en `index.html` y los valores `categoria` de los ítems.

## Próximos pasos

Para alinear este proyecto con los requisitos de tu PDF "Tarea 2 - Descripción del proyecto", comparte los puntos clave (funcionalidades y restricciones). Con esa info puedo implementar:
- Campos/datos reales y estructura exacta de pantalla(s)
- Reglas de negocio, validaciones o flujos
- Accesibilidad y consideraciones responsivas específicas
- Pruebas mínimas y mejoras de rendimiento
