import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";
import { usePetCare } from "@/lib/petcare-store";
import { BookingCard } from "@/components/BookingCard";
import { btnGhost, btnPrimary, Empty, PageTitle } from "@/components/ui-kit";

export const Route = createFileRoute("/provider/requests")({
  head: () => ({
    meta: [
      { title: "Solicitudes — PetCare" },
      { name: "description", content: "Acepta o rechaza solicitudes de dueños." },
      { property: "og:title", content: "Solicitudes — PetCare" },
      { property: "og:description", content: "Acepta o rechaza solicitudes de dueños." },
    ],
  }),
  component: RequestsPage,
});

function RequestsPage() {
  const { session } = useAuth();
  const { bookings, setBookingStatus } = usePetCare();
  const mine = bookings.filter((b) => b.providerEmail === session!.email);
  const pending = mine.filter((b) => b.status === "pending");
  const past = mine.filter((b) => b.status === "rejected");
  return (
    <div>
      <PageTitle icon="📨" title="Solicitudes" desc="Reservas enviadas por dueños de mascotas." />
      {pending.length === 0 ? (
        <Empty>No tienes solicitudes pendientes.</Empty>
      ) : (
        <div className="space-y-3">
          {pending.map((b) => (
            <BookingCard key={b.id} b={b} who={b.ownerEmail} actions={<>
              <button className={btnPrimary} onClick={() => { setBookingStatus(b.id, "accepted"); toast.success("Reserva aceptada y agregada a tu agenda"); }}>Aceptar</button>
              <button className={btnGhost} onClick={() => { setBookingStatus(b.id, "rejected"); toast("Solicitud rechazada"); }}>Rechazar</button>
            </>} />
          ))}
        </div>
      )}
      {past.length > 0 && (
        <>
          <h2 className="mb-3 mt-8 text-xl font-extrabold">Rechazadas</h2>
          <div className="space-y-3">{past.map((b) => <BookingCard key={b.id} b={b} who={b.ownerEmail} />)}</div>
        </>
      )}
    </div>
  );
}
