import { createFileRoute } from "@tanstack/react-router";
import { Placeholder } from "@/components/RoleGuard";

export const Route = createFileRoute("/provider/profile")({
  head: () => ({
    meta: [
      { title: "Mi Perfil Profesional — PetCare" },
      { name: "description", content: "Muestra tu experiencia y certificaciones." },
      { property: "og:title", content: "Mi Perfil Profesional — PetCare" },
      { property: "og:description", content: "Muestra tu experiencia y certificaciones." },
    ],
  }),
  component: () => <Placeholder title="Mi Perfil Profesional" icon="🩺" desc="Muestra tu experiencia y certificaciones." />,
});
