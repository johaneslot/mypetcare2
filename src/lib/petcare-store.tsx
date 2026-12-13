import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  CatalogoServicios,
  Mascota,
  Reserva,
  SAMPLE_PROFILES,
  SAMPLE_SERVICES,
  Servicio,
  type Booking,
  type BookingStatus,
  type Contact,
  type Listing,
  type Pet,
  type ProviderProfile,
  type Service,
} from "./petcare";

interface Data {
  profiles: ProviderProfile[];
  services: Service[];
  pets: Pet[];
  bookings: Booking[];
  contacts: Contact[];
}

const EMPTY: Data = { profiles: [], services: [], pets: [], bookings: [], contacts: [] };
const KEY = "petcare_data";
const uid = () => Math.random().toString(36).slice(2, 10);

interface Store extends Data {
  listings: Listing[];
  saveProfile: (p: ProviderProfile) => void;
  upsertService: (s: Omit<Service, "id"> & { id?: string }) => void;
  toggleService: (id: string) => void;
  upsertPet: (p: Omit<Pet, "id"> & { id?: string }) => void;
  deletePet: (id: string) => void;
  addContact: (c: Omit<Contact, "id" | "at">) => void;
  requestBooking: (b: Omit<Booking, "id" | "status" | "seenByOwner">) => void;
  setBookingStatus: (id: string, status: BookingStatus) => void;
  markOwnerSeen: (ownerEmail: string) => void;
}

const Ctx = createContext<Store | null>(null);

export function PetCareProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<Data>(EMPTY);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const d = JSON.parse(localStorage.getItem(KEY) || "null");
      if (d) setData({ ...EMPTY, ...d });
    } catch {
      /* ignore */
    }
    setLoaded(true);
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY && e.newValue) setData({ ...EMPTY, ...JSON.parse(e.newValue) });
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify(data));
  }, [data, loaded]);

  const up = (fn: (d: Data) => Data) => setData((d) => fn(d));
  const upsert = <T extends { id: string }>(arr: T[], item: T) =>
    arr.some((x) => x.id === item.id) ? arr.map((x) => (x.id === item.id ? item : x)) : [item, ...arr];

  const store: Store = {
    ...data,
    listings: CatalogoServicios.generarListadoActivo(
      [...data.services, ...SAMPLE_SERVICES],
      [...data.profiles, ...SAMPLE_PROFILES]
    ),
    saveProfile: (p) => up((d) => ({ ...d, profiles: [...d.profiles.filter((x) => x.email !== p.email), p] })),
    upsertService: (s) =>
      up((d) => {
        const instancia = new Servicio(s.id ?? uid(), s.providerEmail, s.title, s.category, s.description, s.price, s.active);
        return { ...d, services: upsert(d.services, instancia.toDTO()) };
      }),
    toggleService: (id) =>
      up((d) => ({
        ...d,
        services: d.services.map((s) => {
          if (s.id !== id) return s;
          const instancia = new Servicio(s.id, s.providerEmail, s.title, s.category, s.description, s.price, s.active);
          instancia.alternarDisponibilidad();
          return instancia.toDTO();
        }),
      })),
    upsertPet: (p) =>
      up((d) => {
        const instancia = new Mascota(p.id ?? uid(), p.ownerEmail, p.name, p.species, p.breed, p.age, p.health);
        return { ...d, pets: upsert(d.pets, instancia.toDTO()) };
      }),
    deletePet: (id) => up((d) => ({ ...d, pets: d.pets.filter((p) => p.id !== id) })),
    addContact: (c) =>
      up((d) => ({ ...d, contacts: [{ ...c, id: uid(), at: new Date().toISOString() }, ...d.contacts] })),
    requestBooking: (b) =>
      up((d) => {
        const nuevaReserva = new Reserva(
          uid(),
          b.ownerEmail,
          b.providerEmail,
          b.serviceTitle,
          b.business,
          b.petName,
          b.date,
          b.note,
          "pending",
          true
        );
        return { ...d, bookings: [nuevaReserva.toDTO(), ...d.bookings] };
      }),
    setBookingStatus: (id, status) =>
      up((d) => ({
        ...d,
        bookings: d.bookings.map((b) => {
          if (b.id !== id) return b;
          const instancia = new Reserva(
            b.id,
            b.ownerEmail,
            b.providerEmail,
            b.serviceTitle,
            b.business,
            b.petName,
            b.date,
            b.note,
            b.status,
            b.seenByOwner
          );
          instancia.cambiarEstado(status);
          return instancia.toDTO();
        }),
      })),
    markOwnerSeen: (email) =>
      up((d) =>
        d.bookings.some((b) => b.ownerEmail === email && !b.seenByOwner)
          ? { ...d, bookings: d.bookings.map((b) => (b.ownerEmail === email ? { ...b, seenByOwner: true } : b)) }
          : d
      ),
  };

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function usePetCare() {
  const c = useContext(Ctx);
  if (!c) throw new Error("usePetCare must be used inside PetCareProvider");
  return c;
}