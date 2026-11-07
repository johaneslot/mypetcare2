import { createFileRoute } from "@tanstack/react-router";
import { RoleGuard } from "@/components/RoleGuard";

export const Route = createFileRoute("/provider")({
  head: () => ({ meta: [{ title: "Panel del Proveedor de Servicios — PetCare" }, { name: "robots", content: "noindex" }] }),
  component: () => <RoleGuard role="provider" />,
});
