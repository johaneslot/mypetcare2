import { createFileRoute } from "@tanstack/react-router";
import { Placeholder } from "@/components/RoleGuard";

export const Route = createFileRoute("/provider/schedule")({
  head: () => ({
    meta: [
      { title: "Agenda — PetCare" },
      { name: "description", content: "Organiza tu disponibilidad y citas." },
      { property: "og:title", content: "Agenda — PetCare" },
      { property: "og:description", content: "Organiza tu disponibilidad y citas." },
    ],
  }),
  component: () => <Placeholder title="Agenda" icon="🗓️" desc="Organiza tu disponibilidad y citas." />,
});
