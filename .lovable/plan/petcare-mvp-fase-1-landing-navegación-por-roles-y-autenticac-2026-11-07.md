# PetCare MVP — Fase 1: Landing, navegación por roles y autenticación simulada

## Qué se construye
- **Landing de bienvenida** (`/`): portada cálida con ilustración de mascotas, explicación de la plataforma, beneficios para Dueños y Proveedores, botones "Iniciar sesión" y "Registrarse".
- **Pantalla unificada de autenticación** (`/auth`) con pestañas Login / Registro.
  - Registro: correo, contraseña y selector de rol obligatorio (botones de opción: Dueño de Mascota / Proveedor de Servicios). Campos vacíos se marcan en rojo con mensaje. `test@petcare.com` muestra "Este correo electrónico ya está registrado". Al registrarse, entra directo a su panel.
  - Login: correo y contraseña. Si coincide, redirige al panel según su rol; si no, muestra "Correo o contraseña incorrectos".
  - Cuentas demo precargadas: `test@petcare.com` (Dueño) y `proveedor@petcare.com` (Proveedor), contraseña `123456`, mostradas en la pantalla para facilitar pruebas.
- **Panel Dueño** (`/owner/...`): Inicio, Mis Mascotas, Buscar Servicios, Mis Reservas, Perfil (pantallas de marcador para fases siguientes).
- **Panel Proveedor** (`/provider/...`): Inicio, Mis Servicios, Agenda, Solicitudes, Perfil.
- **Navbar persistente** que cambia según el rol, muestra el correo y rol del usuario y un botón visible "Cerrar sesión" que regresa a la bienvenida. Menú plegable en pantallas pequeñas.
- **Control de accesos**: un Dueño que intenta abrir una ruta de Proveedor (o viceversa) es redirigido a su propio panel; sin sesión, se redirige a `/auth`.

## Diseño
Paleta cálida pastel: verde veterinario como color principal, naranja suave como acento, fondos crema, azul amigable secundario. Tipografía redondeada y amigable (Nunito para títulos y texto). Tarjetas con bordes suaves y sombras ligeras.

## Detalles técnicos
- Estado global simulado con React Context + localStorage (usuarios registrados y sesión), sin backend en esta fase; preparado para migrar a Lovable Cloud luego.
- Rutas TanStack: `index`, `auth`, layouts `owner.tsx` y `provider.tsx` con guardia de rol y `<Outlet />`, más hijas por pantalla. Cada ruta con su `head()`.
- Validación con zod; tokens de color en `src/styles.css`.
- Pruebas unitarias para las reglas: correo duplicado, credenciales incorrectas, redirección por rol.
