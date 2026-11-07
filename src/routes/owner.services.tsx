import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { MapPin, MessageCircle, Search } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { usePetCare } from "@/lib/petcare-store";
import { CATEGORIES, MSG_NO_RESULTS, searchListings, whatsappUrl, type Listing } from "@/lib/petcare";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { btnGhost, btnPrimary, errCls, Field, inputCls, PageTitle } from "@/components/ui-kit";

export const Route = createFileRoute("/owner/services")({
  head: () => ({
    meta: [
      { title: "Buscar Servicios — PetCare" },
      { name: "description", content: "Encuentra paseadores, veterinarios y peluquerías cerca de ti." },
      { property: "og:title", content: "Buscar Servicios — PetCare" },
      { property: "og:description", content: "Encuentra paseadores, veterinarios y peluquerías cerca de ti." },
    ],
  }),
  component: SearchPage,
});

const price = (n: number) => `$${n.toLocaleString("es-CO")}`;

function SearchPage() {
  const { listings } = usePetCare();
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [city, setCity] = useState("");
  const [filters, setFilters] = useState({ q: "", category: "", city: "" });
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Listing | null>(null);
  const cities = useMemo(() => [...new Set(listings.map((l) => l.city))].sort(), [listings]);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, [filters]);
  useEffect(() => setFilters((f) => ({ ...f, category, city })), [category, city]);

  const results = searchListings(listings, filters);

  return (
    <div>
      <PageTitle icon="🔎" title="Buscar Servicios" desc="Encuentra el cuidado ideal para tu mascota." />
      <form onSubmit={(e) => { e.preventDefault(); setFilters({ q, category, city }); }} className="grid gap-3 rounded-3xl border border-border bg-card p-4 shadow-soft md:grid-cols-[1fr_200px_200px_auto]">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <input aria-label="Palabra clave" className={`${inputCls} ${errCls()} pl-9`} placeholder="Ej: baño, vacuna, paseo…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <select aria-label="Categoría" className={`${inputCls} ${errCls()}`} value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Todas las categorías</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select aria-label="Ciudad" className={`${inputCls} ${errCls()}`} value={city} onChange={(e) => setCity(e.target.value)}>
          <option value="">Todas las ciudades</option>
          {cities.map((c) => <option key={c}>{c}</option>)}
        </select>
        <button className={btnPrimary}>Buscar</button>
      </form>

      <div className="mt-6">
        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-3xl border border-border bg-card p-5">
                <Skeleton className="h-28 w-full rounded-2xl" />
                <Skeleton className="mt-4 h-5 w-2/3" />
                <Skeleton className="mt-2 h-4 w-1/3" />
              </div>
            ))}
          </div>
        ) : results.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border p-10 text-center font-bold text-muted-foreground">{MSG_NO_RESULTS}</div>
        ) : (
          <div className="grid gap-5 animate-in fade-in sm:grid-cols-2 lg:grid-cols-3">
            {results.map((l) => (
              <button key={l.id} onClick={() => setSelected(l)} className="group rounded-3xl border border-border bg-card p-5 text-left transition hover:-translate-y-1 hover:shadow-soft">
                <div className="grid h-28 place-items-center rounded-2xl bg-warm text-6xl">{l.avatar}</div>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-secondary px-3 py-0.5 text-xs font-bold text-secondary-foreground">{l.category}</span>
                  <span className="font-extrabold text-primary">{price(l.price)}</span>
                </div>
                <h3 className="mt-2 text-lg font-extrabold group-hover:text-primary">{l.business}</h3>
                <p className="text-sm text-muted-foreground">{l.title}</p>
                <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3 w-3" /> {l.city}</p>
              </button>
            ))}
          </div>
        )}
      </div>
      <DetailModal listing={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

function DetailModal({ listing, onClose }: { listing: Listing | null; onClose: () => void }) {
  const { session } = useAuth();
  const { pets, addContact, requestBooking } = usePetCare();
  const myPets = pets.filter((p) => p.ownerEmail === session?.email);
  const [booking, setBooking] = useState(false);
  const [pet, setPet] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  const [err, setErr] = useState<Partial<Record<"pet" | "date", string>>>({});
  useEffect(() => { setBooking(false); setErr({}); setNote(""); setDate(""); setPet(""); }, [listing?.id]);
  if (!listing || !session) return null;

  const contact = () => {
    addContact({ ownerEmail: session.email, providerEmail: listing.providerEmail, business: listing.business, phone: listing.phone });
    window.open(whatsappUrl(listing.phone, listing.business, listing.title), "_blank", "noopener");
    toast.success("Guardado en tu Historial de Contactos");
  };
  const submit = () => {
    const e: Partial<Record<"pet" | "date", string>> = {};
    if (!pet) e.pet = "Selecciona una mascota";
    if (!date) e.date = "Elige fecha y hora";
    else if (new Date(date) < new Date()) e.date = "La fecha debe ser futura";
    setErr(e);
    if (Object.keys(e).length) return;
    requestBooking({ ownerEmail: session.email, providerEmail: listing.providerEmail, serviceTitle: listing.title, business: listing.business, petName: pet, date, note: note.trim() });
    toast.success("Solicitud enviada al proveedor");
    onClose();
  };

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-warm text-5xl">{listing.avatar}</div>
          <DialogTitle className="text-center text-2xl font-extrabold">{listing.business}</DialogTitle>
          <DialogDescription className="text-center">{listing.category} · {listing.city}</DialogDescription>
        </DialogHeader>
        <div className="space-y-3 text-sm">
          <div className="rounded-2xl bg-muted p-4">
            <div className="flex justify-between font-extrabold"><span>{listing.title}</span><span className="text-primary">{price(listing.price)}</span></div>
            <p className="mt-1 text-muted-foreground">{listing.description}</p>
          </div>
          {listing.providerDescription && <p><b>Sobre el proveedor:</b> {listing.providerDescription}</p>}
          {listing.phone && <p><b>Teléfono:</b> {listing.phone}</p>}
        </div>
        <button onClick={contact} disabled={!listing.phone} className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3 text-base font-extrabold text-primary-foreground shadow-soft hover:opacity-90 disabled:opacity-50">
          <MessageCircle className="h-5 w-5" /> Contactar por WhatsApp
        </button>
        {!booking ? (
          <button className={`${btnGhost} w-full`} onClick={() => setBooking(true)}>📅 Solicitar reserva</button>
        ) : myPets.length === 0 ? (
          <p className="rounded-2xl bg-secondary p-3 text-sm font-semibold text-secondary-foreground">
            Primero registra una mascota en <Link to="/owner/pets" className="underline">Mis Mascotas</Link>.
          </p>
        ) : (
          <div className="space-y-3 rounded-2xl border border-border p-4">
            <Field label="Mascota" error={err.pet}>
              <select className={`${inputCls} ${errCls(err.pet)}`} value={pet} onChange={(e) => setPet(e.target.value)}>
                <option value="">Selecciona…</option>
                {myPets.map((p) => <option key={p.id}>{p.name}</option>)}
              </select>
            </Field>
            <Field label="Fecha y hora" error={err.date}>
              <input type="datetime-local" className={`${inputCls} ${errCls(err.date)}`} value={date} onChange={(e) => setDate(e.target.value)} />
            </Field>
            <Field label="Nota (opcional)"><textarea rows={2} className={`${inputCls} ${errCls()}`} value={note} onChange={(e) => setNote(e.target.value)} /></Field>
            <button className={`${btnPrimary} w-full`} onClick={submit}>Enviar solicitud</button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
