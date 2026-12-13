export type Role = "owner" | "provider";

export interface User {
  email: string;
  password: string;
  role: Role;
}

export const ROLE_LABEL: Record<Role, string> = {
  owner: "Dueño de Mascota",
  provider: "Proveedor de Servicios",
};

export const MSG_DUPLICATE = "Este correo electrónico ya está registrado";
export const MSG_BAD_CREDENTIALS = "Correo o contraseña incorrectos";

/**
 * 1. ABSTRACCIÓN Y ENCAPSULAMIENTO: Clase base abstracta Usuario
 */
export abstract class Usuario {
  protected readonly _email: string;
  protected _password: string;
  public readonly role: Role;

  constructor(email: string, password: string, role: Role) {
    this._email = email.trim().toLowerCase();
    this._password = password;
    this.role = role;
  }

  public get email(): string {
    return this._email;
  }

  public get password(): string {
    return this._password;
  }

  public verificarCredenciales(emailInput: string, passwordInput: string): boolean {
    return this._email === emailInput.trim().toLowerCase() && this._password === passwordInput;
  }

  public toDTO(): User {
    return {
      email: this._email,
      password: this._password,
      role: this.role,
    };
  }

  // Método abstracto para aplicar POLIMORFISMO en las subclases
  public abstract obtenerRutaDashboard(): "/owner" | "/provider";
}

/**
 * 2. HERENCIA Y POLIMORFISMO: Subclase Dueño de Mascota
 */
export class DuenoMascota extends Usuario {
  constructor(email: string, password: string) {
    super(email, password, "owner");
  }

  public override obtenerRutaDashboard(): "/owner" {
    return "/owner";
  }
}

/**
 * 2. HERENCIA Y POLIMORFISMO: Subclase Proveedor de Servicios
 */
export class ProveedorServicios extends Usuario {
  constructor(email: string, password: string) {
    super(email, password, "provider");
  }

  public override obtenerRutaDashboard(): "/provider" {
    return "/provider";
  }
}

/**
 * 3. CLASE GESTORA DE AUTENTICACIÓN (Fábrica y Validaciones)
 */
export interface RegisterErrors {
  email?: string;
  password?: string;
  role?: string;
  form?: string;
}

export class AuthManager {
  public static crearInstanciaUsuario(data: User): Usuario {
    return data.role === "owner"
      ? new DuenoMascota(data.email, data.password)
      : new ProveedorServicios(data.email, data.password);
  }

  public static validarRegistro(
    usuariosExistentes: User[],
    input: { email: string; password: string; role: Role | "" }
  ): RegisterErrors {
    const errors: RegisterErrors = {};
    const emailNorm = input.email.trim().toLowerCase();

    if (!emailNorm) errors.email = "El correo electrónico es obligatorio";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNorm)) errors.email = "Ingresa un correo válido";

    if (!input.password) errors.password = "La contraseña es obligatoria";
    else if (input.password.length < 6) errors.password = "Mínimo 6 caracteres";

    if (!input.role) errors.role = "Selecciona un rol";

    if (!errors.email && usuariosExistentes.some((u) => u.email.trim().toLowerCase() === emailNorm)) {
      errors.form = MSG_DUPLICATE;
    }

    return errors;
  }

  public static autenticar(usuarios: User[], email: string, password: string): Usuario | null {
    const instancias = usuarios.map((u) => this.crearInstanciaUsuario(u));
    return instancias.find((inst) => inst.verificarCredenciales(email, password)) ?? null;
  }
}

export const DEMO_USERS: User[] = [
  new DuenoMascota("test@petcare.com", "123456").toDTO(),
  new ProveedorServicios("proveedor@petcare.com", "123456").toDTO(),
];

export const validateRegister = (
  users: User[],
  input: { email: string; password: string; role: Role | "" }
): RegisterErrors => AuthManager.validarRegistro(users, input);

export const authenticate = (users: User[], email: string, password: string): User | null => {
  const usuario = AuthManager.autenticar(users, email, password);
  return usuario ? usuario.toDTO() : null;
};

export const dashboardFor = (role: Role): "/owner" | "/provider" => {
  const temp = AuthManager.crearInstanciaUsuario({ email: "", password: "", role });
  return temp.obtenerRutaDashboard();
};