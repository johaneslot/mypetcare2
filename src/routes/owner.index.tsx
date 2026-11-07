import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/Dashboard";
import { useAuth } from "@/lib/auth-context";
import { usePetCare } from "@/lib/petcare-store";

export const Route = createFileRoute("/owner/")({
  head: () => ({
    meta: [
      { title: "Inicio Dueño — PetCare" },
      { name: "description", content: "Tu panel para cuidar a tus mascotas en PetCare." },
      { property: "og:title", content: "Inicio Dueño — PetCare" },
      { property: "og:description", content: "Tu panel para cuidar a tus mascotas en PetCare." },
    ],
  }),
  component: Home,
});

function Home() {
  const { session } = useAuth();
  const { pets, bookings, contacts } = usePetCare();
  const e = session?.email;
  return (
    <Dashboard
      stats={[
        { label: "Mascotas", value: pets.filter((p) => p.ownerEmail === e).length },
        { label: "Reservas activas", value: bookings.filter((b) => b.ownerEmail === e && (b.status === "pending" || b.status === "accepted")).length },
        { label: "Contactos", value: contacts.filter((c) => c.ownerEmail === e).length },
      ]}
      greeting="¡Hola! ¿Cómo están tus peludos hoy? 🐾"
      cards={[
        { to: "/owner/pets", icon: "🐶", title: "Mis Mascotas", desc: "Perfiles y salud" },
        { to: "/owner/services", icon: "🔎", title: "Buscar Servicios", desc: "Paseos, vet, guardería" },
        { to: "/owner/bookings", icon: "📅", title: "Mis Reservas", desc: "Próximas citas" },
        { to: "/owner/profile", icon: "👤", title: "Perfil", desc: "Tus datos" },
      ]}
    />
  );
}
