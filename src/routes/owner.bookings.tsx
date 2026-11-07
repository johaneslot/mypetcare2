import { createFileRoute } from "@tanstack/react-router";
import { Placeholder } from "@/components/RoleGuard";

export const Route = createFileRoute("/owner/bookings")({
  head: () => ({
    meta: [
      { title: "Mis Reservas — PetCare" },
      { name: "description", content: "Consulta y gestiona tus reservas de servicios." },
      { property: "og:title", content: "Mis Reservas — PetCare" },
      { property: "og:description", content: "Consulta y gestiona tus reservas de servicios." },
    ],
  }),
  component: () => <Placeholder title="Mis Reservas" icon="📅" desc="Consulta y gestiona tus reservas de servicios." />,
});
