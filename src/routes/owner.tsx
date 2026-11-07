import { createFileRoute } from "@tanstack/react-router";
import { RoleGuard } from "@/components/RoleGuard";

export const Route = createFileRoute("/owner")({
  head: () => ({ meta: [{ title: "Panel del Dueño de Mascota — PetCare" }, { name: "robots", content: "noindex" }] }),
  component: () => <RoleGuard role="owner" />,
});
