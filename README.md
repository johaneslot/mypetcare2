# 🐾 PetCare — Plataforma Web de Servicios para Mascotas

**PetCare** es una aplicación web diseñada como un directorio interactivo y sistema de gestión de citas que conecta a **Dueños de Mascotas** con **Proveedores de Servicios** locales (Veterinaria, Peluquería y Paseadores) de manera centralizada, confiable y segura.

🔗 **Aplicación desplegada:** [Ver PetCare en vivo]
https://mypetcare2.vercel.app/

---

## 🎯 Características Principales (MVP)

* **Autenticación y Control de Acceso por Roles:** Registro e inicio de sesión diferenciados para *Dueños de Mascotas* y *Proveedores de Servicios*, con protección de rutas privadas.
* **Panel del Dueño de Mascota (`/owner`):**
  * Gestión completa de perfiles de mascotas (Nombre, Especie, Raza, Edad y Observaciones de salud).
  * Buscador interactivo con filtros por categoría, ciudad/zona y palabra clave.
  * Contacto directo vía WhatsApp con historial automático de proveedores contactados.
  * Solicitud y seguimiento de citas en tiempo real (Pendiente, Aceptada, Rechazada, Completada, Cancelada).
  * CRUD completo al crear, gestionar, eliminar reservas de servicios y perfiles de los usuarios.
* **Panel del Proveedor de Servicios (`/provider`):**
  * Configuración de perfil comercial (nombre del negocio, avatar, ciudad, teléfono y descripción).
  * Publicación, edición y activación/inactivación de servicios ofertados.
  * Gestión de solicitudes entrantes (aceptar o rechazar) y agenda operativa de citas.

---

## 🏗️ Arquitectura y Programación Orientada a Objetos (POO)

La lógica de negocio del sistema está estructurada en **TypeScript aplicando los pilares de la Programación Orientada a Objetos**:

* **Abstracción y Herencia (`src/lib/auth.ts`):** Clase base abstracta `Usuario` extendida por las subclases `DuenoMascota` y `ProveedorServicios`, aplicando polimorfismo en la resolución de rutas (`obtenerRutaDashboard()`).
* **Encapsulamiento y Entidades (`src/lib/petcare.ts`):** Clases `Mascota`, `Servicio`, `Reserva` (con máquina de estados encapsulada para validar transiciones) y `CatalogoServicios`.
* **Persistencia Sincronizada (`src/lib/petcare-store.tsx`):** Gestión de estado global con React Context y `localStorage`, permitiendo probar la interacción entre ambos roles en el mismo navegador.

---

## 🧪 Cuentas Demo para Pruebas

Para evaluar la plataforma sin necesidad de crear una cuenta desde cero, puedes utilizar las credenciales precargadas en la pantalla de inicio de sesión (`/auth`):

| Rol | Correo Electrónico | Contraseña |
| :--- | :--- | :--- |
| **Dueño de Mascota** | `test@petcare.com` | `123456` |
| **Proveedor de Servicios** | `proveedor@petcare.com` | `123456` |

---

## 🚀 Instalación y Ejecución Local

1. Clonar el repositorio:
   ```bash
   git clone [https://github.com/johaneslot/mypetcare2.git](https://github.com/johaneslot/mypetcare2.git)
   cd mypetcare2
