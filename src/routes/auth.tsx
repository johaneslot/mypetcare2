import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { AlertCircle, PawPrint } from "lucide-react";
import { z } from "zod";
import { useAuth } from "@/lib/auth-context";
import { dashboardFor, type RegisterErrors, MSG_BAD_CREDENTIALS, ROLE_LABEL, type Role } from "@/lib/auth";

const searchSchema = z.object({ mode: z.enum(["login", "register"]).catch("login") });

export const Route = createFileRoute("/auth")({
  validateSearch: (s) => searchSchema.parse(s),
  head: () => ({
    meta: [
      { title: "Iniciar sesión o registrarse — PetCare" },
      { name: "description", content: "Accede a PetCare como Dueño de Mascota o Proveedor de Servicios." },
      { property: "og:title", content: "Iniciar sesión o registrarse — PetCare" },
      { property: "og:description", content: "Accede a PetCare como Dueño de Mascota o Proveedor de Servicios." },
    ],
  }),
  component: AuthPage,
});

const inputCls = (err?: string) =>
  `w-full rounded-xl border-2 bg-background px-4 py-3 outline-none transition focus:border-primary ${err ? "border-destructive bg-destructive/5" : "border-input"}`;

function FieldError({ msg }: { msg?: string | undefined }) {
  return msg ? <p className="mt-1 text-sm font-semibold text-destructive">{msg}</p> : null;
}

function AuthPage() {
  const { mode } = Route.useSearch();
  const navigate = useNavigate();
  const { login, register, session, ready } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role | "">("");
  const [errors, setErrors] = useState<RegisterErrors>({});

  useEffect(() => {
    if (ready && session) navigate({ to: dashboardFor(session.role), replace: true });
  }, [ready, session, navigate]);

  useEffect(() => setErrors({}), [mode]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (mode === "login") {
      const errs: RegisterErrors = {};
      if (!email.trim()) errs.email = "El correo electrónico es obligatorio";
      if (!password) errs.password = "La contraseña es obligatoria";
      if (Object.keys(errs).length) return setErrors(errs);
      const s = login(email, password);
      if (!s) return setErrors({ form: MSG_BAD_CREDENTIALS });
      navigate({ to: dashboardFor(s.role) });
    } else {
      const res = register(email, password, role);
      if (res.session) navigate({ to: dashboardFor(res.session.role) });
      else {
        const { session: _s, ...errs } = res;
        setErrors(errs);
      }
    }
  };

  const tab = (m: "login" | "register", label: string) => (
    <button
      type="button"
      onClick={() => navigate({ to: "/auth", search: { mode: m } })}
      className={`flex-1 rounded-full py-2 text-sm font-bold transition ${mode === m ? "bg-card text-primary shadow-soft" : "text-muted-foreground"}`}
    >
      {label}
    </button>
  );

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-warm px-4 py-12">
      <div className="mx-auto max-w-md rounded-3xl border border-border bg-card p-8 shadow-soft">
        <div className="mb-6 flex flex-col items-center text-center">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground"><PawPrint /></span>
          <h1 className="mt-3 text-2xl font-extrabold">{mode === "login" ? "¡Qué bueno verte!" : "Crea tu cuenta"}</h1>
        </div>
        <div className="mb-6 flex rounded-full bg-muted p-1">
          {tab("login", "Iniciar sesión")}
          {tab("register", "Registrarse")}
        </div>

        {errors.form && (
          <div role="alert" className="mb-4 flex items-center gap-2 rounded-xl border border-destructive bg-destructive/10 px-4 py-3 text-sm font-bold text-destructive">
            <AlertCircle className="h-4 w-4 shrink-0" /> {errors.form}
          </div>
        )}

        <form onSubmit={submit} noValidate className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-bold" htmlFor="email">Correo electrónico</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls(errors.email)} placeholder="tu@correo.com" maxLength={255} />
            <FieldError msg={errors.email} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-bold" htmlFor="password">Contraseña</label>
            <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls(errors.password)} placeholder="••••••" maxLength={100} />
            <FieldError msg={errors.password} />
          </div>
          {mode === "register" && (
            <fieldset>
              <legend className="mb-1 text-sm font-bold">¿Cómo usarás PetCare?</legend>
              <div className={`grid grid-cols-2 gap-3 rounded-xl ${errors.role ? "ring-2 ring-destructive ring-offset-2" : ""}`}>
                {(["owner", "provider"] as Role[]).map((r) => (
                  <label key={r} className={`cursor-pointer rounded-xl border-2 p-3 text-center text-sm font-bold transition ${role === r ? "border-primary bg-primary/10 text-primary" : "border-input hover:bg-muted"}`}>
                    <input type="radio" name="role" value={r} checked={role === r} onChange={() => setRole(r)} className="sr-only" />
                    <div className="text-2xl">{r === "owner" ? "🐕" : "🩺"}</div>
                    {ROLE_LABEL[r]}
                  </label>
                ))}
              </div>
              <FieldError msg={errors.role} />
            </fieldset>
          )}
          <button type="submit" className="w-full rounded-full bg-primary py-3 font-extrabold text-primary-foreground shadow-soft transition hover:opacity-90">
            {mode === "login" ? "Entrar" : "Crear cuenta"}
          </button>
        </form>

        {mode === "login" && (
          <div className="mt-6 rounded-xl bg-muted p-4 text-xs text-muted-foreground">
            <p className="font-bold text-foreground">Cuentas de prueba (contraseña 123456):</p>
            <p>Dueño: test@petcare.com</p>
            <p>Proveedor: proveedor@petcare.com</p>
          </div>
        )}
      </div>
    </main>
  );
}
