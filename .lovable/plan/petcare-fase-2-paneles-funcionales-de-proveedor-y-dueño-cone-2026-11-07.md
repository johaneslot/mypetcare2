# PetCare — Fase 2: Paneles funcionales de Proveedor y Dueño conectados

Todo se guarda en el navegador, igual que las cuentas, así que un Dueño y un Proveedor que usan el mismo navegador ven los mismos datos compartidos. Más adelante se puede pasar a Lovable Cloud.

## Panel del Proveedor

**Perfil Comercial (`/provider/profile`)**
- Formulario editable: Nombre del negocio, Foto de perfil (avatar con iniciales o elegir entre varios avatares de mascotas), Ciudad, Teléfono/WhatsApp y Descripción.
- Botón "Guardar" con aviso de confirmación. Estos datos aparecen en las tarjetas que ve el Dueño.

**Mis Servicios (`/provider/services`)**
- Formulario: Título, Categoría (Veterinaria, Peluquería, Paseador), Descripción y Precio estimado.
- Si falta la categoría o la descripción es muy corta (menos de 20 caracteres), no se publica y aparece una alerta roja explicando qué falta.
- Al pulsar "Publicar" el servicio queda "Activo" y se lista abajo en una cuadrícula con botones "Editar" (carga el formulario) e "Inactivar / Activar". Los inactivos no aparecen en la búsqueda del Dueño.

**Solicitudes (`/provider/requests`)**
- Lista de solicitudes de reserva enviadas por Dueños (mascota, servicio, fecha, nota), con botones "Aceptar" y "Rechazar".

**Agenda (`/provider/schedule`)**
- Reservas aceptadas, ordenadas por fecha, y opción de marcarlas como "Completada".

**Inicio**: contadores reales (servicios activos, solicitudes pendientes, próximas citas).

## Panel del Dueño

**Mis Mascotas (`/owner/pets`)**
- Formulario: Nombre, Especie, Raza, Edad y Observaciones de salud (nombre y especie obligatorios).
- Cada mascota se muestra como tarjeta con botones "Editar" y "Eliminar".

**Buscar Servicios (`/owner/services`)**
- Barra de búsqueda por palabra clave y dos filtros desplegables: Categoría y Ciudad/Zona (con opción "Todas").
- Siempre hay 6 servicios de ejemplo (de varias ciudades y las 3 categorías) además de los publicados por proveedores, para que la búsqueda funcione desde el inicio.
- Al buscar o cambiar filtros aparece una animación de tarjetas en carga durante ~1 segundo.
- Sin coincidencias: "No se encontraron resultados para los criterios seleccionados".
- Tarjetas con foto, nombre del negocio, precio estimado y categoría.
- Al hacer clic se abre una ventana con toda la información del proveedor y:
  - Botón destacado "Contactar por WhatsApp": abre WhatsApp en una pestaña nueva con un mensaje ya escrito y guarda al proveedor en el "Historial de Contactos".
  - Botón "Solicitar reserva": elegir mascota, fecha/hora y nota. La solicitud llega a Solicitudes del Proveedor.

**Mis Reservas (`/owner/bookings`)**
- Pestañas: "Reservas" (estado Pendiente / Aceptada / Rechazada / Completada, con opción de cancelar si está pendiente) e "Historial de Contactos" (proveedor, fecha y botón para volver a escribir).

**Inicio**: contadores reales (mascotas, reservas próximas, contactos).

## Conexión Dueño ↔ Proveedor

```text
Dueño solicita reserva -> Pendiente -> aparece en Solicitudes del Proveedor
Proveedor Acepta -> Aceptada (Agenda del proveedor + Mis Reservas del dueño)
Proveedor Rechaza -> Rechazada (visible para el dueño)
Proveedor Completa -> Completada
Dueño cancela (si está pendiente) -> desaparece de Solicitudes
```
Ambos paneles muestran una burbuja con el número de novedades en el menú (solicitudes pendientes para el Proveedor, respuestas nuevas para el Dueño).

## Detalles técnicos
- Nuevo `src/lib/petcare.ts` con reglas puras (validar servicio, validar mascota, filtrar búsqueda, transiciones de estado de reservas, datos de ejemplo) y `src/lib/petcare-store.tsx` (contexto + localStorage) montado en `__root.tsx` junto al de auth.
- Cada registro guarda el correo del dueño/proveedor para filtrar por usuario.
- Componentes shadcn existentes (dialog, select, tabs, skeleton, sonner para avisos).
- Pruebas unitarias: categoría vacía y descripción incompleta bloquean la publicación, servicios inactivos no salen en búsqueda, búsqueda sin coincidencias devuelve vacío, transiciones válidas de reservas.
- Registrar en AGENTS.md la regla del nuevo módulo de datos.
