import { createFileRoute } from "@tanstack/react-router";
import { Placeholder } from "@/components/RoleGuard";

export const Route = createFileRoute("/provider/services")({
  head: () => ({
    meta: [
      { title: "Mis Servicios — PetCare" },
      { name: "description", content: "Publica y edita los servicios que ofreces." },
      { property: "og:title", content: "Mis Servicios — PetCare" },
      { property: "og:description", content: "Publica y edita los servicios que ofreces." },
    ],
  }),
  component: () => <Placeholder title="Mis Servicios" icon="🧰" desc="Publica y edita los servicios que ofreces." />,
});
