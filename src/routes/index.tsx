import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarHeart, HeartPulse, ShieldCheck, Stethoscope } from "lucide-react";
import type { ReactNode } from "react";
import hero from "@/assets/hero-pets.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PetCare — Cuidado de mascotas en un solo lugar" },
      { name: "description", content: "Conecta dueños de mascotas con veterinarios, paseadores y cuidadores de confianza." },
      { property: "og:title", content: "PetCare — Cuidado de mascotas en un solo lugar" },
      { property: "og:description", content: "Conecta dueños de mascotas con veterinarios, paseadores y cuidadores de confianza." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <section className="bg-warm">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="rounded-full bg-card px-4 py-1 text-sm font-bold text-primary">🐾 Bienvenido a PetCare</span>
            <h1 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
              El cuidado que tu mascota <span className="text-primary">merece</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Encuentra veterinarios, paseadores y cuidadores de confianza, o haz crecer tu negocio ofreciendo tus servicios.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/auth" search={{ mode: "register" }} className="rounded-full bg-primary px-7 py-3 font-extrabold text-primary-foreground shadow-soft hover:opacity-90">Comenzar gratis</Link>
              <Link to="/auth" search={{ mode: "login" }} className="rounded-full border-2 border-primary px-7 py-3 font-extrabold text-primary hover:bg-card">Ya tengo cuenta</Link>
            </div>
          </div>
          <img src={hero} alt="Perro y gato felices con su veterinaria" width={1024} height={896} className="w-full rounded-[2rem] shadow-soft" />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-2">
        <RoleCard icon={<HeartPulse />} tone="bg-secondary text-secondary-foreground" title="Para Dueños de Mascota" items={["Perfiles de salud de tus mascotas", "Reserva servicios en minutos", "Historial de citas y recordatorios"]} />
        <RoleCard icon={<Stethoscope />} tone="bg-accent text-accent-foreground" title="Para Proveedores de Servicios" items={["Publica tus servicios", "Gestiona agenda y solicitudes", "Llega a más clientes cerca de ti"]} />
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-20 sm:grid-cols-3">
        {[
          { i: <ShieldCheck />, t: "Confianza", d: "Proveedores verificados" },
          { i: <CalendarHeart />, t: "Fácil", d: "Todo desde tu navegador" },
          { i: <HeartPulse />, t: "Bienestar", d: "Salud y felicidad primero" },
        ].map((f) => (
          <div key={f.t} className="rounded-3xl border border-border bg-card p-6 text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-primary/15 text-primary">{f.i}</div>
            <h3 className="mt-3 font-extrabold">{f.t}</h3>
            <p className="text-sm text-muted-foreground">{f.d}</p>
          </div>
        ))}
      </section>
    </main>
  );
}

function RoleCard({ icon, title, items, tone }: { icon: ReactNode; title: string; items: string[]; tone: string }) {
  return (
    <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
      <div className={`grid h-12 w-12 place-items-center rounded-2xl ${tone}`}>{icon}</div>
      <h2 className="mt-4 text-2xl font-extrabold">{title}</h2>
      <ul className="mt-4 space-y-2 text-muted-foreground">
        {items.map((i) => <li key={i}>✓ {i}</li>)}
      </ul>
    </div>
  );
}
