import { createFileRoute } from "@tanstack/react-router";
import { Placeholder } from "@/components/RoleGuard";

export const Route = createFileRoute("/owner/profile")({
  head: () => ({
    meta: [
      { title: "Mi Perfil — PetCare" },
      { name: "description", content: "Actualiza tus datos personales." },
      { property: "og:title", content: "Mi Perfil — PetCare" },
      { property: "og:description", content: "Actualiza tus datos personales." },
    ],
  }),
  component: () => <Placeholder title="Mi Perfil" icon="👤" desc="Actualiza tus datos personales." />,
});
