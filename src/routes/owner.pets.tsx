import { createFileRoute } from "@tanstack/react-router";
import { Placeholder } from "@/components/RoleGuard";

export const Route = createFileRoute("/owner/pets")({
  head: () => ({
    meta: [
      { title: "Mis Mascotas — PetCare" },
      { name: "description", content: "Registra y administra los perfiles de tus mascotas." },
      { property: "og:title", content: "Mis Mascotas — PetCare" },
      { property: "og:description", content: "Registra y administra los perfiles de tus mascotas." },
    ],
  }),
  component: () => <Placeholder title="Mis Mascotas" icon="🐶" desc="Registra y administra los perfiles de tus mascotas." />,
});
