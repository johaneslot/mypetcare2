# Mypetcare2

Actúa como un Ingeniero de Software Full-Stack experto en UX/UI. Quiero desarrollar un prototipo web interactivo y funcional (MVP) que después podamos escalar como aplicación web para una plataforma llamada "PetCare", orientada al cuidado de mascotas. 

En esta fase inicial, configura el entorno base siguiendo estos lineamientos de diseño y arquitectura:

1. Consistencia Visual (RQNF05): Usa una interfaz web intuitiva, amigable, limpia y responsiva (adaptable a escritorio). Utiliza una paleta de colores cálida orientada al cuidado de mascotas (tonos pastel suaves, verde veterinario, azul amigable o naranja suave).

2. Arquitectura de Roles: El sistema debe simular dos flujos o paneles de usuario completamente diferenciados desde la interfaz:

   - Rol 1: Dueño de Mascota

   - Rol 2: Proveedor de Servicios

3. Barra de navegación (Navbar): Debe ser persistente y adaptarse según el rol seleccionado para permitir la navegación entre las pantallas que desarrollaremos más adelante. Incluye un botón visible para simular el "Cierre de Sesión" (RQF08) que devuelva al usuario a la pantalla de bienvenida o login.
Por favor, genera la landing page de bienvenida y la estructura general de navegación con rutas simuladas para comenzar.

Luego que tengas esa parte inicial vamos a implementar el módulo de autenticación (Registro e Inicio de Sesión) bajo las historias de usuario HU01 y HU02. Crea una pantalla unificada o componentes interactivos para Login y Registro que cumplan las siguientes reglas:

1. Registro de Usuarios (RQF01 / HU01):
   - Formulario con campos: Correo electrónico, Contraseña y un Selector de Rol obligatorio (Dropdown o Radio buttons con opciones: "Dueño de Mascota" o "Proveedor de Servicios").
   - Criterio de Aceptación: Si los campos están vacíos, resalta los campos con advertencias en rojo. Si el correo electrónico ya existe (simula que 'test@petcare.com' ya existe), muestra un mensaje de error: "Este correo electrónico ya está registrado".
2. Inicio de Sesión (RQF02 / HU02):
   - Formulario con campos: Correo electrónico y Contraseña.
   - Criterio de Aceptación: Si las credenciales son correctas, redirige dinámicamente al Dashboard correspondiente según su rol. Si las credenciales son incorrectas, muestra en pantalla de forma clara: "Correo o contraseña incorrectos".
3. Control de Accesos: Añade un mecanismo en el frontend (estado global simulado) para que el Dashboard de Proveedor no muestre opciones de Dueño y viceversa.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://mypetcare2.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/bc14b12a-f592-4477-97d0-90af58586223).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
