import { Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { dashboardFor, type Role } from "@/lib/auth";

export function RoleGuard({ role }: { role: Role }) {
  const { ready, session, justLoggedOut } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (!ready) return;
    if (!session && justLoggedOut) navigate({ to: "/", replace: true });
    else if (!session) navigate({ to: "/auth", search: { mode: "login" }, replace: true });
    else if (session.role !== role) navigate({ to: dashboardFor(session.role), replace: true });
  }, [ready, session, justLoggedOut, role, navigate]);

  if (!ready || !session || session.role !== role)
    return <div className="grid min-h-[50vh] place-items-center text-muted-foreground">Verificando acceso…</div>;
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <Outlet />
    </main>
  );
}

export function Placeholder({ title, desc, icon }: { title: string; desc: string; icon: string }) {
  return (
    <div className="rounded-3xl border border-border bg-card p-10 text-center shadow-soft">
      <div className="text-5xl">{icon}</div>
      <h1 className="mt-4 text-3xl font-extrabold">{title}</h1>
      <p className="mx-auto mt-2 max-w-md text-muted-foreground">{desc}</p>
      <span className="mt-6 inline-block rounded-full bg-secondary px-4 py-1 text-sm font-bold text-secondary-foreground">Próximamente</span>
    </div>
  );
}
