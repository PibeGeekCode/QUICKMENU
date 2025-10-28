# Plan de Sprints (0, 1 y 2)

Este documento describe el alcance y criterios de aceptación para los Sprints 0, 1 y 2 del proyecto QuickMenu: plataforma multi-restaurante local con HTML/CSS/JS.

## Contexto del proyecto

QuickMenu es una plataforma donde múltiples restaurantes se registran y gestionan sus menús de forma independiente:
- **Administradores**: cada restaurante tiene un admin que puede crear/editar/eliminar platos de su carta.
- **Clientes**: navegan el directorio de restaurantes, ven sus menús y agregan platos al carrito.
- **Sin backend**: todo funciona localmente con localStorage para cuentas, menús, sesión y carrito.

## Sprint 0 — Preparación

Alcance:
- Estructura base del proyecto lista para ejecutarse localmente sin dependencias.
- Directorio de restaurantes demo (4 perfiles) con búsqueda, filtros y ordenamiento.
- Sistema de autenticación: registro de restaurante (HU-01) y login/logout (HU-02).
- Datos semilla de restaurantes y menús para pruebas.
- Documento de sprints con backlog inicial y criterios de aceptación.

Criterios de Aceptación:
- Puedo abrir `index.html` y ver un listado de 4 restaurantes con tipo de cocina, ciudad y admin.
- Puedo registrar un nuevo restaurante en `auth/register.html` con nombre, tipo de cocina, ciudad, admin, email y contraseña.
- Puedo iniciar sesión en `auth/login.html` y acceder al panel de administración protegido.
- Existe `README.md` con instrucciones para ejecutar localmente.
- Existe `docs/Sprints.md` con el plan de los sprints.

## Sprint 1 — Mejoras de UI y ordenamiento

Alcance:
- Añadir ordenamiento de restaurantes (por nombre).
- Mantener búsqueda por nombre, tipo de cocina, ciudad o administrador.
- Chips dinámicas de categorías por tipo de cocina (Italiana, Peruana, Mexicana, Japonesa, etc.).
- Contador de resultados actualizado.
- Header dinámico: mostrar "Entrar/Registro" o "Restaurante/Admin/Salir" según sesión.

Criterios de Aceptación:
- Seleccionar un criterio de orden actualiza la grilla sin recargar la página.
- Búsqueda y chips de categoría funcionan correctamente.
- El contador de resultados refleja el número actual de restaurantes renderizados.
- El header muestra el nombre del restaurante del admin autenticado.

## Sprint 2 — Gestión de menús y carrito

Alcance:
- Panel de administración (`admin.html`) con CRUD completo de platos:
  - Ver todos los platos del menú propio.
  - Crear nuevo plato (nombre, categoría, precio, descripción, imagen, disponibilidad).
  - Editar plato existente.
  - Eliminar plato.
- Página pública del restaurante (`restaurant.html?id=X`):
  - Mostrar perfil del restaurante (banner, nombre, cocina, ciudad, descripción).
  - Listar carta de platos disponibles.
  - Botón "Añadir al carrito" en cada plato.
- Carrito persistente en `localStorage`:
  - Agregar platos desde la vista pública del restaurante.
  - Ver carrito en panel lateral con cantidades editables y total.
  - Acciones: vaciar carrito y confirmar pedido (muestra resumen).
- Tarjetas de restaurantes en `index.html` son clicables y llevan a su página pública.

Criterios de Aceptación:
- Como admin autenticado, puedo añadir un nuevo plato y verlo en mi lista.
- Puedo editar el precio o disponibilidad de un plato existente.
- Puedo eliminar un plato y desaparece del listado.
- Como cliente, puedo hacer clic en un restaurante y ver su carta completa.
- Puedo añadir platos al carrito desde la página pública del restaurante.
- El carrito persiste al recargar la página.
- Al confirmar, se muestra un resumen del pedido con total.

---

Notas: Si el PDF "Tarea 2" requiere variaciones adicionales (p. ej., roles, validaciones específicas, reglas de negocio), se ajustará el alcance manteniendo la implementación local con HTML/CSS/JS.
