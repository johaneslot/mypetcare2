import { Link, useNavigate } from "@tanstack/react-router";
import { LogOut, Menu, PawPrint, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { ROLE_LABEL } from "@/lib/auth";
import { usePetCare } from "@/lib/petcare-store";

const OWNER_LINKS = [
  { to: "/owner", label: "Inicio" },
  { to: "/owner/pets", label: "Mis Mascotas" },
  { to: "/owner/services", label: "Buscar Servicios" },
  { to: "/owner/bookings", label: "Mis Reservas" },
  { to: "/owner/profile", label: "Perfil" },
] as const;
const PROVIDER_LINKS = [
  { to: "/provider", label: "Inicio" },
  { to: "/provider/services", label: "Mis Servicios" },
  { to: "/provider/schedule", label: "Agenda" },
  { to: "/provider/requests", label: "Solicitudes" },
  { to: "/provider/profile", label: "Perfil" },
] as const;

export function Navbar() {
  const { session, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const { bookings } = usePetCare();
  const badge: Record<string, number> = {
    "/provider/requests": bookings.filter((b) => b.providerEmail === session?.email && b.status === "pending").length,
    "/owner/bookings": bookings.filter((b) => b.ownerEmail === session?.email && !b.seenByOwner).length,
  };
  const Badge = ({ to }: { to: string }) => (badge[to] ? <span className="ml-1 rounded-full bg-accent px-1.5 text-xs font-bold text-accent-foreground">{badge[to]}</span> : null);
  const links = session?.role === "owner" ? OWNER_LINKS : session?.role === "provider" ? PROVIDER_LINKS : [];

  const doLogout = () => {
    setOpen(false);
    logout();
    navigate({ to: "/" });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
        <Link to={session ? (session.role === "owner" ? "/owner" : "/provider") : "/"} className="flex items-center gap-2 text-xl font-extrabold text-primary">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground"><PawPrint className="h-5 w-5" /></span>
          PetCare
        </Link>
        <nav className="ml-6 hidden flex-1 gap-1 md:flex">
          {links.map((l) => (
            <Link key={l.to} to={l.to} activeOptions={{ exact: true }} className="rounded-full px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground" activeProps={{ className: "bg-secondary text-secondary-foreground" }}>
              {l.label}<Badge to={l.to} />
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          {session ? (
            <>
              <div className="hidden text-right leading-tight lg:block">
                <div className="text-sm font-bold">{session.email}</div>
                <div className="text-xs text-muted-foreground">{ROLE_LABEL[session.role]}</div>
              </div>
              <button onClick={doLogout} className="hidden items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-bold text-accent-foreground transition hover:opacity-90 md:inline-flex">
                <LogOut className="h-4 w-4" /> Cerrar sesión
              </button>
              <button className="rounded-full p-2 md:hidden" onClick={() => setOpen(!open)} aria-label="Menú">
                {open ? <X /> : <Menu />}
              </button>
            </>
          ) : (
            <>
              <Link to="/auth" search={{ mode: "login" }} className="rounded-full px-4 py-2 text-sm font-bold text-foreground hover:bg-muted">Iniciar sesión</Link>
              <Link to="/auth" search={{ mode: "register" }} className="rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground shadow-soft hover:opacity-90">Registrarse</Link>
            </>
          )}
        </div>
      </div>
      {open && session && (
        <div className="border-t border-border px-4 py-3 md:hidden">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-semibold hover:bg-muted">{l.label}<Badge to={l.to} /></Link>
          ))}
          <button onClick={doLogout} className="mt-2 flex w-full items-center gap-2 rounded-lg bg-accent px-3 py-2 font-bold text-accent-foreground">
            <LogOut className="h-4 w-4" /> Cerrar sesión
          </button>
        </div>
      )}
    </header>
  );
}
