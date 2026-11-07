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

export const DEMO_USERS: User[] = [
  { email: "test@petcare.com", password: "123456", role: "owner" },
  { email: "proveedor@petcare.com", password: "123456", role: "provider" },
];

export const MSG_DUPLICATE = "Este correo electrónico ya está registrado";
export const MSG_BAD_CREDENTIALS = "Correo o contraseña incorrectos";

const norm = (e: string) => e.trim().toLowerCase();

export interface RegisterErrors {
  email?: string | undefined;
  password?: string | undefined;
  role?: string | undefined;
  form?: string | undefined;
}

export function validateRegister(
  users: User[],
  input: { email: string; password: string; role: Role | "" },
): RegisterErrors {
  const errors: RegisterErrors = {};
  const email = norm(input.email);
  if (!email) errors.email = "El correo electrónico es obligatorio";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Ingresa un correo válido";
  if (!input.password) errors.password = "La contraseña es obligatoria";
  else if (input.password.length < 6) errors.password = "Mínimo 6 caracteres";
  if (!input.role) errors.role = "Selecciona un rol";
  if (!errors.email && users.some((u) => norm(u.email) === email)) errors.form = MSG_DUPLICATE;
  return errors;
}

export function authenticate(users: User[], email: string, password: string): User | null {
  return users.find((u) => norm(u.email) === norm(email) && u.password === password) ?? null;
}

export function dashboardFor(role: Role): "/owner" | "/provider" {
  return role === "owner" ? "/owner" : "/provider";
}
