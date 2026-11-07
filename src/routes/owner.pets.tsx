import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";
import { usePetCare } from "@/lib/petcare-store";
import { validatePet, type PetErrors } from "@/lib/petcare";
import { btnGhost, btnPrimary, Empty, errCls, Field, inputCls, PageTitle, panel } from "@/components/ui-kit";

export const Route = createFileRoute("/owner/pets")({
  head: () => ({
    meta: [
      { title: "Mis Mascotas — PetCare" },
      { name: "description", content: "Registra y administra los perfiles de tus mascotas." },
      { property: "og:title", content: "Mis Mascotas — PetCare" },
      { property: "og:description", content: "Registra y administra los perfiles de tus mascotas." },
    ],
  }),
  component: PetsPage,
});

const BLANK = { name: "", species: "", breed: "", age: "", health: "" };
const icon = (s: string) => (/gat/i.test(s) ? "🐱" : /perr/i.test(s) ? "🐶" : /ave|p[aá]jar/i.test(s) ? "🐦" : /conej/i.test(s) ? "🐰" : "🐾");

function PetsPage() {
  const { session } = useAuth();
  const { pets, upsertPet, deletePet } = usePetCare();
  const email = session!.email;
  const mine = pets.filter((p) => p.ownerEmail === email);
  const [f, setF] = useState(BLANK);
  const [editing, setEditing] = useState<string | null>(null);
  const [errors, setErrors] = useState<PetErrors>({});
  const set = (k: keyof typeof BLANK) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er = validatePet(f);
    setErrors(er);
    if (Object.keys(er).length) return;
    upsertPet({ ...(editing ? { id: editing } : {}), ownerEmail: email, ...f });
    toast.success(editing ? "Mascota actualizada" : "Mascota registrada");
    setF(BLANK);
    setEditing(null);
  };

  return (
    <div>
      <PageTitle icon="🐶" title="Mis Mascotas" desc="Registra a tus peludos y su información de salud." />
      <form onSubmit={submit} className={`${panel} grid gap-4 sm:grid-cols-2 lg:grid-cols-4`}>
        <h2 className="text-xl font-extrabold sm:col-span-2 lg:col-span-4">{editing ? "Editar mascota" : "Registrar mascota"}</h2>
        <Field label="Nombre" error={errors.name}><input className={`${inputCls} ${errCls(errors.name)}`} value={f.name} onChange={set("name")} /></Field>
        <Field label="Especie" error={errors.species}>
          <input list="species" className={`${inputCls} ${errCls(errors.species)}`} value={f.species} onChange={set("species")} placeholder="Perro, Gato…" />
          <datalist id="species"><option>Perro</option><option>Gato</option><option>Ave</option><option>Conejo</option></datalist>
        </Field>
        <Field label="Raza"><input className={`${inputCls} ${errCls()}`} value={f.breed} onChange={set("breed")} /></Field>
        <Field label="Edad"><input className={`${inputCls} ${errCls()}`} value={f.age} onChange={set("age")} placeholder="3 años" /></Field>
        <div className="sm:col-span-2 lg:col-span-4">
          <Field label="Observaciones de salud"><textarea rows={2} className={`${inputCls} ${errCls()}`} value={f.health} onChange={set("health")} placeholder="Alergias, vacunas, medicamentos…" /></Field>
        </div>
        <div className="flex gap-2 sm:col-span-2 lg:col-span-4">
          <button className={btnPrimary}>{editing ? "Guardar cambios" : "Guardar mascota"}</button>
          {editing && <button type="button" className={btnGhost} onClick={() => { setEditing(null); setF(BLANK); setErrors({}); }}>Cancelar</button>}
        </div>
      </form>

      <h2 className="mb-3 mt-8 text-xl font-extrabold">Mis peludos ({mine.length})</h2>
      {mine.length === 0 ? <Empty>Aún no registras mascotas.</Empty> : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mine.map((p) => (
            <div key={p.id} className={panel}>
              <div className="flex items-center gap-3">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-warm text-3xl">{icon(p.species)}</div>
                <div>
                  <h3 className="text-lg font-extrabold">{p.name}</h3>
                  <p className="text-sm text-muted-foreground">{[p.species, p.breed, p.age].filter(Boolean).join(" · ")}</p>
                </div>
              </div>
              {p.health && <p className="mt-3 rounded-xl bg-muted p-3 text-sm">🩺 {p.health}</p>}
              <div className="mt-4 flex gap-2">
                <button className={btnGhost} onClick={() => { setEditing(p.id); setErrors({}); setF({ name: p.name, species: p.species, breed: p.breed, age: p.age, health: p.health }); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Editar</button>
                <button className={btnGhost} onClick={() => { deletePet(p.id); toast("Mascota eliminada"); }}>Eliminar</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
