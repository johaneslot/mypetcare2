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
export type PetInput = { name: string; species: string };
export type PetErrors = Partial<Record<"name" | "species", string>>;

/**
 * CLASE DE ENTIDAD: Mascota
 */
export class Mascota {
  constructor(
    public readonly id: string,
    public readonly ownerEmail: string,
    public name: string,
    public species: string,
    public breed: string = "",
    public age: string = "",
    public health: string = ""
  ) {}

  public static validar(input: PetInput): PetErrors {
    const errors: PetErrors = {};
    if (!input.name.trim()) errors.name = "El nombre es obligatorio";
    if (!input.species.trim()) errors.species = "La especie es obligatoria";
    return errors;
  }

  public toDTO(): Pet {
    return {
      id: this.id,
      ownerEmail: this.ownerEmail,
      name: this.name,
      species: this.species,
      breed: this.breed,
      age: this.age,
      health: this.health,
    };
  }
}

/**
 * CLASE DE ENTIDAD: Servicio
 */
export class Servicio {
  constructor(
    public readonly id: string,
    public readonly providerEmail: string,
    public title: string,
    public category: Category,
    public description: string,
    public price: number,
    private _active: boolean = true
  ) {}

  public get active(): boolean {
    return this._active;
  }

  public alternarDisponibilidad(): void {
    this._active = !this._active;
  }

  public static validar(input: ServiceInput): ServiceErrors {
    const errors: ServiceErrors = {};
    if (!input.title.trim()) errors.title = "El título es obligatorio";
    if (!input.category) errors.category = "Selecciona una categoría";
    if (input.description.trim().length < MIN_DESCRIPTION) {
      errors.description = `La descripción está incompleta (mínimo ${MIN_DESCRIPTION} caracteres)`;
    }
    const p = Number(input.price);
    if (!input.price || Number.isNaN(p) || p <= 0) errors.price = "Ingresa un precio válido";
    return errors;
  }

  public toListing(perfil?: ProviderProfile): Listing {
    return {
      id: this.id,
      providerEmail: this.providerEmail,
      title: this.title,
      category: this.category,
      description: this.description,
      price: this.price,
      active: this._active,
      business: perfil?.business || this.providerEmail,
      avatar: perfil?.avatar || "🐾",
      city: perfil?.city || "Sin ciudad",
      phone: perfil?.phone || "",
      providerDescription: perfil?.description || "",
    };
  }

  public toDTO(): Service {
    return {
      id: this.id,
      providerEmail: this.providerEmail,
      title: this.title,
      category: this.category,
      description: this.description,
      price: this.price,
      active: this._active,
    };
  }
}

/**
 * CLASE DE ENTIDAD: Reserva (Máquina de estados encapsulada)
 */
export class Reserva {
  private static readonly TRANSICIONES_VALIDAS: Record<BookingStatus, BookingStatus[]> = {
    pending: ["accepted", "rejected", "cancelled"],
    accepted: ["completed"],
    rejected: [],
    completed: [],
    cancelled: [],
  };

  constructor(
    public readonly id: string,
    public readonly ownerEmail: string,
    public readonly providerEmail: string,
    public readonly serviceTitle: string,
    public readonly business: string,
    public readonly petName: string,
    public readonly date: string,
    public readonly note: string,
    private _status: BookingStatus = "pending",
    private _seenByOwner: boolean = true
  ) {}

  public get status(): BookingStatus {
    return this._status;
  }

  public get seenByOwner(): boolean {
    return this._seenByOwner;
  }

  public static puedeTransicionar(desde: BookingStatus, hacia: BookingStatus): boolean {
    return Reserva.TRANSICIONES_VALIDAS[desde].includes(hacia);
  }

  public cambiarEstado(nuevoEstado: BookingStatus): boolean {
    if (!Reserva.puedeTransicionar(this._status, nuevoEstado)) {
      return false;
    }
    this._status = nuevoEstado;
    this._seenByOwner = nuevoEstado === "cancelled";
    return true;
  }

  public toDTO(): Booking {
    return {
      id: this.id,
      ownerEmail: this.ownerEmail,
      providerEmail: this.providerEmail,
      serviceTitle: this.serviceTitle,
      business: this.business,
      petName: this.petName,
      date: this.date,
      note: this.note,
      status: this._status,
      seenByOwner: this._seenByOwner,
    };
  }
}

/**
 * CLASE GESTORA DE CATÁLOGO Y BÚSQUEDAS
 */
export class CatalogoServicios {
  private static normalizarTexto(texto: string): string {
    return texto
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  public static generarListadoActivo(servicios: Service[], perfiles: ProviderProfile[]): Listing[] {
    return servicios
      .map((s) => new Servicio(s.id, s.providerEmail, s.title, s.category, s.description, s.price, s.active))
      .filter((instancia) => instancia.active)
      .map((instancia) => {
        const perfil = perfiles.find((p) => p.email === instancia.providerEmail);
        return instancia.toListing(perfil);
      });
  }

  public static filtrar(listado: Listing[], filtros: { q: string; category: string; city: string }): Listing[] {
    const query = this.normalizarTexto(filtros.q.trim());
    return listado.filter(
      (item) =>
        (!filtros.category || item.category === filtros.category) &&
        (!filtros.city || this.normalizarTexto(item.city) === this.normalizarTexto(filtros.city)) &&
        (!query ||
          this.normalizarTexto(`${item.title} ${item.business} ${item.description} ${item.category}`).includes(query))
    );
  }

  public static generarEnlaceWhatsApp(phone: string, business: string, service: string): string {
    const digits = phone.replace(/\D/g, "");
    const text = encodeURIComponent(`Hola ${business}, te contacto desde PetCare por el servicio "${service}".`);
    return `https://wa.me/${digits}?text=${text}`;
  }
}

// ============================================================================
// ADAPTADORES DE COMPATIBILIDAD Y DATOS SEMILLA
// ============================================================================
export const validateService = (i: ServiceInput): ServiceErrors => Servicio.validar(i);
export const validatePet = (i: PetInput): PetErrors => Mascota.validar(i);
export const toListings = (services: Service[], profiles: ProviderProfile[]): Listing[] =>
  CatalogoServicios.generarListadoActivo(services, profiles);
export const searchListings = (list: Listing[], f: { q: string; category: string; city: string }): Listing[] =>
  CatalogoServicios.filtrar(list, f);
export const canTransition = (from: BookingStatus, to: BookingStatus): boolean => Reserva.puedeTransicionar(from, to);
export const whatsappUrl = (phone: string, business: string, service: string): string =>
  CatalogoServicios.generarEnlaceWhatsApp(phone, business, service);

export const SAMPLE_PROFILES: ProviderProfile[] = [
  { email: "demo-vet@petcare.com", business: "Clínica Huellitas", avatar: "🩺", city: "Bogotá", phone: "573001112233", description: "Veterinaria con 10 años de experiencia, urgencias 24h." },
  { email: "demo-groom@petcare.com", business: "Peluditos Spa", avatar: "✂️", city: "Medellín", phone: "573004445566", description: "Baño, corte y spa para perros y gatos." },
  { email: "demo-walk@petcare.com", business: "Paseos Felices", avatar: "🦮", city: "Bogotá", phone: "573007778899", description: "Paseadores certificados, grupos pequeños." },
  { email: "demo-cali@petcare.com", business: "Vet & Groom Cali", avatar: "🐾", city: "Cali", phone: "573101234567", description: "Servicio integral veterinario y estético." },
];

export const SAMPLE_SERVICES: Service[] = [
  new Servicio("s1", "demo-vet@petcare.com", "Consulta veterinaria general", "Veterinaria", "Revisión completa, vacunas y desparasitación.", 60000, true).toDTO(),
  new Servicio("s2", "demo-groom@petcare.com", "Baño y corte completo", "Peluquería", "Baño con shampoo hipoalergénico, corte y uñas.", 45000, true).toDTO(),
  new Servicio("s3", "demo-walk@petcare.com", "Paseo de 1 hora", "Paseador", "Paseo por parques con reporte y fotos.", 20000, true).toDTO(),
  new Servicio("s4", "demo-cali@petcare.com", "Vacunación a domicilio", "Veterinaria", "Aplicamos vacunas en la comodidad de tu casa.", 55000, true).toDTO(),
  new Servicio("s5", "demo-cali@petcare.com", "Spa felino", "Peluquería", "Baño en seco y cepillado especial para gatos.", 40000, true).toDTO(),
  new Servicio("s6", "demo-walk@petcare.com", "Paseo nocturno", "Paseador", "Paseo de 45 minutos al final del día.", 18000, true).toDTO(),
];