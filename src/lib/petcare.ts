// Pure PetCare domain rules (no React, no storage) so they can move to a backend later.
export const CATEGORIES = ["Veterinaria", "Peluquería", "Paseador"] as const;
export type Category = (typeof CATEGORIES)[number];
export const MIN_DESCRIPTION = 20;
export const MSG_NO_RESULTS = "No se encontraron resultados para los criterios seleccionados";
export const AVATARS = ["🐶", "🐱", "🐾", "🩺", "✂️", "🦮", "🐰", "🐦"];

export interface ProviderProfile {
  email: string;
  business: string;
  avatar: string;
  city: string;
  phone: string;
  description: string;
}
export interface Service {
  id: string;
  providerEmail: string;
  title: string;
  category: Category;
  description: string;
  price: number;
  active: boolean;
}
export interface Pet {
  id: string;
  ownerEmail: string;
  name: string;
  species: string;
  breed: string;
  age: string;
  health: string;
}
export type BookingStatus = "pending" | "accepted" | "rejected" | "completed" | "cancelled";
export interface Booking {
  id: string;
  ownerEmail: string;
  providerEmail: string;
  serviceTitle: string;
  business: string;
  petName: string;
  date: string;
  note: string;
  status: BookingStatus;
  seenByOwner: boolean;
}
export interface Contact {
  id: string;
  ownerEmail: string;
  providerEmail: string;
  business: string;
  phone: string;
  at: string;
}
export interface Listing extends Service {
  business: string;
  avatar: string;
  city: string;
  phone: string;
  providerDescription: string;
}

export const STATUS_LABEL: Record<BookingStatus, string> = {
  pending: "Pendiente",
  accepted: "Aceptada",
  rejected: "Rechazada",
  completed: "Completada",
  cancelled: "Cancelada",
};

export type ServiceInput = { title: string; category: Category | ""; description: string; price: string };
export type ServiceErrors = Partial<Record<"title" | "category" | "description" | "price", string>>;
export function validateService(i: ServiceInput): ServiceErrors {
  const e: ServiceErrors = {};
  if (!i.title.trim()) e.title = "El título es obligatorio";
  if (!i.category) e.category = "Selecciona una categoría";
  if (i.description.trim().length < MIN_DESCRIPTION)
    e.description = `La descripción está incompleta (mínimo ${MIN_DESCRIPTION} caracteres)`;
  const p = Number(i.price);
  if (!i.price || Number.isNaN(p) || p <= 0) e.price = "Ingresa un precio válido";
  return e;
}

export type PetInput = { name: string; species: string };
export type PetErrors = Partial<Record<"name" | "species", string>>;
export function validatePet(i: PetInput): PetErrors {
  const e: PetErrors = {};
  if (!i.name.trim()) e.name = "El nombre es obligatorio";
  if (!i.species.trim()) e.species = "La especie es obligatoria";
  return e;
}

export function toListings(services: Service[], profiles: ProviderProfile[]): Listing[] {
  return services
    .filter((s) => s.active)
    .map((s) => {
      const p = profiles.find((x) => x.email === s.providerEmail);
      return {
        ...s,
        business: p?.business || s.providerEmail,
        avatar: p?.avatar || "🐾",
        city: p?.city || "Sin ciudad",
        phone: p?.phone || "",
        providerDescription: p?.description || "",
      };
    });
}

const fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
export function searchListings(
  list: Listing[],
  f: { q: string; category: string; city: string },
): Listing[] {
  const q = fold(f.q.trim());
  return list.filter(
    (l) =>
      (!f.category || l.category === f.category) &&
      (!f.city || fold(l.city) === fold(f.city)) &&
      (!q || fold(`${l.title} ${l.business} ${l.description} ${l.category}`).includes(q)),
  );
}

const TRANSITIONS: Record<BookingStatus, BookingStatus[]> = {
  pending: ["accepted", "rejected", "cancelled"],
  accepted: ["completed"],
  rejected: [],
  completed: [],
  cancelled: [],
};
export const canTransition = (from: BookingStatus, to: BookingStatus) => TRANSITIONS[from].includes(to);

export function whatsappUrl(phone: string, business: string, service: string) {
  const digits = phone.replace(/\D/g, "");
  const text = encodeURIComponent(`Hola ${business}, te contacto desde PetCare por el servicio "${service}".`);
  return `https://wa.me/${digits}?text=${text}`;
}

export const SAMPLE_PROFILES: ProviderProfile[] = [
  { email: "demo-vet@petcare.com", business: "Clínica Huellitas", avatar: "🩺", city: "Bogotá", phone: "573001112233", description: "Veterinaria con 10 años de experiencia, urgencias 24h." },
  { email: "demo-groom@petcare.com", business: "Peluditos Spa", avatar: "✂️", city: "Medellín", phone: "573004445566", description: "Baño, corte y spa para perros y gatos." },
  { email: "demo-walk@petcare.com", business: "Paseos Felices", avatar: "🦮", city: "Bogotá", phone: "573007778899", description: "Paseadores certificados, grupos pequeños." },
  { email: "demo-cali@petcare.com", business: "Vet & Groom Cali", avatar: "🐾", city: "Cali", phone: "573101234567", description: "Servicio integral veterinario y estético." },
];
export const SAMPLE_SERVICES: Service[] = [
  { id: "s1", providerEmail: "demo-vet@petcare.com", title: "Consulta veterinaria general", category: "Veterinaria", description: "Revisión completa, vacunas y desparasitación.", price: 60000, active: true },
  { id: "s2", providerEmail: "demo-groom@petcare.com", title: "Baño y corte completo", category: "Peluquería", description: "Baño con shampoo hipoalergénico, corte y uñas.", price: 45000, active: true },
  { id: "s3", providerEmail: "demo-walk@petcare.com", title: "Paseo de 1 hora", category: "Paseador", description: "Paseo por parques con reporte y fotos.", price: 20000, active: true },
  { id: "s4", providerEmail: "demo-cali@petcare.com", title: "Vacunación a domicilio", category: "Veterinaria", description: "Aplicamos vacunas en la comodidad de tu casa.", price: 55000, active: true },
  { id: "s5", providerEmail: "demo-cali@petcare.com", title: "Spa felino", category: "Peluquería", description: "Baño en seco y cepillado especial para gatos.", price: 40000, active: true },
  { id: "s6", providerEmail: "demo-walk@petcare.com", title: "Paseo nocturno", category: "Paseador", description: "Paseo de 45 minutos al final del día.", price: 18000, active: true },
];
