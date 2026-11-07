import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  canTransition,
  SAMPLE_PROFILES,
  SAMPLE_SERVICES,
  toListings,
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
    listings: toListings([...data.services, ...SAMPLE_SERVICES], [...data.profiles, ...SAMPLE_PROFILES]),
    saveProfile: (p) => up((d) => ({ ...d, profiles: [...d.profiles.filter((x) => x.email !== p.email), p] })),
    upsertService: (s) => up((d) => ({ ...d, services: upsert(d.services, { ...s, id: s.id ?? uid() }) })),
    toggleService: (id) =>
      up((d) => ({ ...d, services: d.services.map((s) => (s.id === id ? { ...s, active: !s.active } : s)) })),
    upsertPet: (p) => up((d) => ({ ...d, pets: upsert(d.pets, { ...p, id: p.id ?? uid() }) })),
    deletePet: (id) => up((d) => ({ ...d, pets: d.pets.filter((p) => p.id !== id) })),
    addContact: (c) =>
      up((d) => ({ ...d, contacts: [{ ...c, id: uid(), at: new Date().toISOString() }, ...d.contacts] })),
    requestBooking: (b) =>
      up((d) => ({ ...d, bookings: [{ ...b, id: uid(), status: "pending", seenByOwner: true }, ...d.bookings] })),
    setBookingStatus: (id, status) =>
      up((d) => ({
        ...d,
        bookings: d.bookings.map((b) =>
          b.id === id && canTransition(b.status, status)
            ? { ...b, status, seenByOwner: status === "cancelled" }
            : b,
        ),
      })),
    markOwnerSeen: (email) =>
      up((d) =>
        d.bookings.some((b) => b.ownerEmail === email && !b.seenByOwner)
          ? { ...d, bookings: d.bookings.map((b) => (b.ownerEmail === email ? { ...b, seenByOwner: true } : b)) }
          : d,
      ),
  };
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function usePetCare() {
  const c = useContext(Ctx);
  if (!c) throw new Error("usePetCare must be used inside PetCareProvider");
  return c;
}
