import { createFileRoute } from "@tanstack/react-router";
import { Placeholder } from "@/components/RoleGuard";

export const Route = createFileRoute("/owner/services")({
  head: () => ({
    meta: [
      { title: "Buscar Servicios — PetCare" },
      { name: "description", content: "Encuentra paseadores, veterinarios y cuidadores cerca de ti." },
      { property: "og:title", content: "Buscar Servicios — PetCare" },
      { property: "og:description", content: "Encuentra paseadores, veterinarios y cuidadores cerca de ti." },
    ],
  }),
  component: () => <Placeholder title="Buscar Servicios" icon="🔎" desc="Encuentra paseadores, veterinarios y cuidadores cerca de ti." />,
});
