import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth-context";
import { usePetCare } from "@/lib/petcare-store";
import { BookingCard } from "@/components/BookingCard";
import { btnGhost, Empty, PageTitle } from "@/components/ui-kit";

export const Route = createFileRoute("/provider/schedule")({
  head: () => ({
    meta: [
      { title: "Agenda — PetCare" },
      { name: "description", content: "Tus citas aceptadas con dueños de mascotas." },
      { property: "og:title", content: "Agenda — PetCare" },
      { property: "og:description", content: "Tus citas aceptadas con dueños de mascotas." },
    ],
  }),
  component: SchedulePage,
});

function SchedulePage() {
  const { session } = useAuth();
  const { bookings, setBookingStatus } = usePetCare();
  const mine = bookings
    .filter((b) => b.providerEmail === session!.email && (b.status === "accepted" || b.status === "completed"))
    .sort((a, b) => a.date.localeCompare(b.date));
  return (
    <div>
      <PageTitle icon="🗓️" title="Agenda" desc="Citas aceptadas, ordenadas por fecha." />
      {mine.length === 0 ? (
        <Empty>No tienes citas agendadas. Acepta solicitudes para verlas aquí.</Empty>
      ) : (
        <div className="space-y-3">
          {mine.map((b) => (
            <BookingCard key={b.id} b={b} who={b.ownerEmail} actions={b.status === "accepted" ? (
              <button className={btnGhost} onClick={() => setBookingStatus(b.id, "completed")}>Marcar completada</button>
            ) : undefined} />
          ))}
        </div>
      )}
    </div>
  );
}
