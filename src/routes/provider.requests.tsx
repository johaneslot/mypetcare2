import { createFileRoute } from "@tanstack/react-router";
import { Placeholder } from "@/components/RoleGuard";

export const Route = createFileRoute("/provider/requests")({
  head: () => ({
    meta: [
      { title: "Solicitudes — PetCare" },
      { name: "description", content: "Acepta o rechaza solicitudes de dueños." },
      { property: "og:title", content: "Solicitudes — PetCare" },
      { property: "og:description", content: "Acepta o rechaza solicitudes de dueños." },
    ],
  }),
  component: () => <Placeholder title="Solicitudes" icon="📨" desc="Acepta o rechaza solicitudes de dueños." />,
});
