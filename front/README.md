# GALOPÉ: frontend
Aplicación React de GALOPÉ. Consume la API que está en `../back`.

## Cómo levantarlo

Requisitos: Node.js 22.22 o superior y la API corriendo (ver `../back/README.md`).

1. Instalar las dependencias:
   ```
   npm install
   ```
2. Crear `front/.env` copiando `.env.example`:

   | Variable | Qué es |
   |---|---|
   | `VITE_API_URL` | URL de la API, por ejemplo `http://localhost:2026/api` |

3. Iniciar en modo desarrollo:
   ```
   npm run dev
   ```
   La app se abre en `http://localhost:5173`.

## Rutas

| Tipo | Rutas |
|---|---|
| Públicas | `/`, `/login`, `/register`, `/lugares` |
| Con sesión | `/viajes`, `/viajes/nuevo`, `/viajes/:id`, `/viajes/:id/editar`, `/avisos`, `/avisos/nuevo`, `/perfil` |
| Solo admin | `/admin/usuarios`, `/admin/lugares`, `/admin/lugares/nuevo`, `/admin/lugares/:id/editar` |

Las rutas con sesión están envueltas en `ProtectedRoute`: si no hay sesión, manda al login.
Las de admin usan `ProtectedRoute roles={["admin"]}`: si el usuario no es admin, lo manda a
`/viajes`. La seguridad real está en la API, que vuelve a revisar el token y el rol en cada pedido.

## Estructura

```
src/
├── components/   piezas reutilizables (Button, Nav, formularios, tarjetas...)
├── context/      sesión del usuario (Context API)
├── hooks/        useTrip, useGeolocation
├── pages/        una por pantalla (auth, viajes, avisos, lugares, admin, perfil, home)
├── schemas/      esquemas de Zod, los mismos que usa la API
├── services/     toda la comunicación con la API (las vistas no hacen fetch)
├── utils/        formato de fechas, destinos, categorías, almacenamiento local
└── main.jsx      rutas de la aplicación
```