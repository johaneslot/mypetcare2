import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/Dashboard";

export const Route = createFileRoute("/provider/")({
  head: () => ({
    meta: [
      { title: "Inicio Proveedor — PetCare" },
      { name: "description", content: "Gestiona tus servicios para mascotas en PetCare." },
      { property: "og:title", content: "Inicio Proveedor — PetCare" },
      { property: "og:description", content: "Gestiona tus servicios para mascotas en PetCare." },
    ],
  }),
  component: () => (
    <Dashboard
      greeting="Bienvenido a tu espacio profesional 🩺"
      cards={[
        { to: "/provider/services", icon: "🧰", title: "Mis Servicios", desc: "Lo que ofreces" },
        { to: "/provider/schedule", icon: "🗓️", title: "Agenda", desc: "Disponibilidad" },
        { to: "/provider/requests", icon: "📨", title: "Solicitudes", desc: "Pendientes" },
        { to: "/provider/profile", icon: "🩺", title: "Perfil", desc: "Tu experiencia" },
      ]}
    />
  ),
});
