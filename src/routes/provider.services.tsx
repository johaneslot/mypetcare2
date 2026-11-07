import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { AlertTriangle } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { usePetCare } from "@/lib/petcare-store";
import { CATEGORIES, validateService, type ServiceErrors, type ServiceInput } from "@/lib/petcare";
import { btnGhost, btnPrimary, Empty, errCls, Field, inputCls, PageTitle, panel } from "@/components/ui-kit";

export const Route = createFileRoute("/provider/services")({
  head: () => ({
    meta: [
      { title: "Mis Servicios — PetCare" },
      { name: "description", content: "Publica y edita los servicios que ofreces." },
      { property: "og:title", content: "Mis Servicios — PetCare" },
      { property: "og:description", content: "Publica y edita los servicios que ofreces." },
    ],
  }),
  component: ServicesPage,
});

const BLANK: ServiceInput = { title: "", category: "", description: "", price: "" };

function ServicesPage() {
  const { session } = useAuth();
  const { services, profiles, upsertService, toggleService } = usePetCare();
  const email = session!.email;
  const mine = services.filter((s) => s.providerEmail === email);
  const hasProfile = profiles.some((p) => p.email === email);
  const [f, setF] = useState<ServiceInput>(BLANK);
  const [editing, setEditing] = useState<string | null>(null);
  const [errors, setErrors] = useState<ServiceErrors>({});

  const set = (k: keyof ServiceInput) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value } as ServiceInput);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er = validateService(f);
    setErrors(er);
    if (Object.keys(er).length || !f.category) return;
    const prev = mine.find((s) => s.id === editing);
    upsertService({
      ...(editing ? { id: editing } : {}),
      providerEmail: email,
      title: f.title.trim(),
      category: f.category,
      description: f.description.trim(),
      price: Number(f.price),
      active: prev ? prev.active : true,
    });
    toast.success(editing ? "Servicio actualizado" : "Servicio publicado como Activo");
    setF(BLANK);
    setEditing(null);
  };

  return (
    <div>
      <PageTitle icon="🧰" title="Mis Servicios" desc="Publica servicios para que los dueños te encuentren." />
      {!hasProfile && (
        <div className="mb-4 rounded-2xl bg-secondary p-4 text-sm font-semibold text-secondary-foreground">
          Completa tu <Link to="/provider/profile" className="underline">Perfil Comercial</Link> para que tu nombre y ciudad aparezcan en las búsquedas.
        </div>
      )}
      <form onSubmit={submit} className={`${panel} grid gap-4 sm:grid-cols-2`}>
        <h2 className="text-xl font-extrabold sm:col-span-2">{editing ? "Editar servicio" : "Publicar nuevo servicio"}</h2>
        {Object.keys(errors).length > 0 && (
          <div role="alert" className="flex gap-2 rounded-2xl border border-destructive bg-destructive/10 p-3 text-sm font-semibold text-destructive sm:col-span-2">
            <AlertTriangle className="h-5 w-5 shrink-0" />
            <div>No se puede publicar: {Object.values(errors).join(". ")}.</div>
          </div>
        )}
        <Field label="Título del servicio" error={errors.title}>
          <input className={`${inputCls} ${errCls(errors.title)}`} value={f.title} onChange={set("title")} />
        </Field>
        <Field label="Categoría" error={errors.category}>
          <select className={`${inputCls} ${errCls(errors.category)}`} value={f.category} onChange={set("category")}>
            <option value="">Selecciona…</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field label="Descripción" error={errors.description}>
            <textarea rows={3} className={`${inputCls} ${errCls(errors.description)}`} value={f.description} onChange={set("description")} />
          </Field>
        </div>
        <Field label="Precio estimado (COP)" error={errors.price}>
          <input type="number" min="0" className={`${inputCls} ${errCls(errors.price)}`} value={f.price} onChange={set("price")} />
        </Field>
        <div className="flex items-end gap-2">
          <button className={btnPrimary}>{editing ? "Guardar cambios" : "Publicar"}</button>
          {editing && <button type="button" className={btnGhost} onClick={() => { setEditing(null); setF(BLANK); setErrors({}); }}>Cancelar</button>}
        </div>
      </form>

      <h2 className="mb-3 mt-8 text-xl font-extrabold">Mi catálogo ({mine.length})</h2>
      {mine.length === 0 ? (
        <Empty>Aún no has publicado servicios.</Empty>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mine.map((s) => (
            <div key={s.id} className={`${panel} ${s.active ? "" : "opacity-60"}`}>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold">{s.category}</span>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${s.active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                  {s.active ? "Activo" : "Inactivo"}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-extrabold">{s.title}</h3>
              <p className="mt-1 line-clamp-3 text-sm text-muted-foreground">{s.description}</p>
              <p className="mt-2 font-extrabold text-primary">${s.price.toLocaleString("es-CO")}</p>
              <div className="mt-4 flex gap-2">
                <button className={btnGhost} onClick={() => { setEditing(s.id); setErrors({}); setF({ title: s.title, category: s.category, description: s.description, price: String(s.price) }); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Editar</button>
                <button className={btnGhost} onClick={() => toggleService(s.id)}>{s.active ? "Inactivar" : "Activar"}</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
