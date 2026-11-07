import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { usePetCare } from "@/lib/petcare-store";
import { whatsappUrl } from "@/lib/petcare";
import { BookingCard } from "@/components/BookingCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { btnGhost, Empty, PageTitle } from "@/components/ui-kit";

export const Route = createFileRoute("/owner/bookings")({
  head: () => ({
    meta: [
      { title: "Mis Reservas — PetCare" },
      { name: "description", content: "Consulta tus reservas y tu historial de contactos." },
      { property: "og:title", content: "Mis Reservas — PetCare" },
      { property: "og:description", content: "Consulta tus reservas y tu historial de contactos." },
    ],
  }),
  component: BookingsPage,
});

function BookingsPage() {
  const { session } = useAuth();
  const { bookings, contacts, setBookingStatus, markOwnerSeen } = usePetCare();
  const email = session!.email;
  const mine = bookings.filter((b) => b.ownerEmail === email);
  const myContacts = contacts.filter((c) => c.ownerEmail === email);
  const unseen = mine.some((b) => !b.seenByOwner);
  useEffect(() => { if (unseen) markOwnerSeen(email); }, [unseen, email]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div>
      <PageTitle icon="📅" title="Mis Reservas" desc="El estado de tus solicitudes y los proveedores que contactaste." />
      <Tabs defaultValue="bookings">
        <TabsList>
          <TabsTrigger value="bookings">Reservas ({mine.length})</TabsTrigger>
          <TabsTrigger value="contacts">Historial de Contactos ({myContacts.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="bookings" className="mt-4 space-y-3">
          {mine.length === 0 ? <Empty>Aún no tienes reservas. Búscalas en "Buscar Servicios".</Empty> : mine.map((b) => (
            <BookingCard key={b.id} b={b} who={b.business} actions={b.status === "pending" ? (
              <button className={btnGhost} onClick={() => setBookingStatus(b.id, "cancelled")}>Cancelar</button>
            ) : undefined} />
          ))}
        </TabsContent>
        <TabsContent value="contacts" className="mt-4 space-y-3">
          {myContacts.length === 0 ? <Empty>Aún no has contactado proveedores.</Empty> : myContacts.map((c) => (
            <div key={c.id} className="flex items-center gap-3 rounded-3xl border border-border bg-card p-5 shadow-soft">
              <div className="flex-1">
                <h3 className="font-extrabold">{c.business}</h3>
                <p className="text-sm text-muted-foreground">📞 {c.phone} · {new Date(c.at).toLocaleString("es-CO", { dateStyle: "medium", timeStyle: "short" })}</p>
              </div>
              <a className={btnGhost} href={whatsappUrl(c.phone, c.business, "tu servicio")} target="_blank" rel="noopener noreferrer">Escribir de nuevo</a>
            </div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
