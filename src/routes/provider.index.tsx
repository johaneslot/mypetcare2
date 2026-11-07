import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/Dashboard";
import { useAuth } from "@/lib/auth-context";
import { usePetCare } from "@/lib/petcare-store";

export const Route = createFileRoute("/provider/")({
  head: () => ({
    meta: [
      { title: "Inicio Proveedor — PetCare" },
      { name: "description", content: "Gestiona tus servicios para mascotas en PetCare." },
      { property: "og:title", content: "Inicio Proveedor — PetCare" },
      { property: "og:description", content: "Gestiona tus servicios para mascotas en PetCare." },
    ],
  }),
  component: Home,
});

function Home() {
  const { session } = useAuth();
  const { services, bookings } = usePetCare();
  const e = session?.email;
  return (
    <Dashboard
      stats={[
        { label: "Servicios activos", value: services.filter((s) => s.providerEmail === e && s.active).length },
        { label: "Solicitudes pendientes", value: bookings.filter((b) => b.providerEmail === e && b.status === "pending").length },
        { label: "Citas agendadas", value: bookings.filter((b) => b.providerEmail === e && b.status === "accepted").length },
      ]}
      greeting="Bienvenido a tu espacio profesional 🩺"
      cards={[
        { to: "/provider/services", icon: "🧰", title: "Mis Servicios", desc: "Lo que ofreces" },
        { to: "/provider/schedule", icon: "🗓️", title: "Agenda", desc: "Disponibilidad" },
        { to: "/provider/requests", icon: "📨", title: "Solicitudes", desc: "Pendientes" },
        { to: "/provider/profile", icon: "🩺", title: "Perfil", desc: "Tu experiencia" },
      ]}
    />
  );
}
