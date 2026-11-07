import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";
import { usePetCare } from "@/lib/petcare-store";
import { AVATARS, type ProviderProfile } from "@/lib/petcare";
import { btnPrimary, errCls, Field, inputCls, PageTitle, panel } from "@/components/ui-kit";

export const Route = createFileRoute("/provider/profile")({
  head: () => ({
    meta: [
      { title: "Perfil Comercial — PetCare" },
      { name: "description", content: "Configura los datos de tu negocio para mascotas." },
      { property: "og:title", content: "Perfil Comercial — PetCare" },
      { property: "og:description", content: "Configura los datos de tu negocio para mascotas." },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const { session } = useAuth();
  const { profiles, saveProfile } = usePetCare();
  const email = session!.email;
  const existing = profiles.find((p) => p.email === email);
  const [f, setF] = useState<ProviderProfile>({ email, business: "", avatar: "🐾", city: "", phone: "", description: "" });
  const [errors, setErrors] = useState<Partial<Record<"business" | "city" | "phone", string>>>({});
  useEffect(() => {
    if (existing) setF(existing);
  }, [existing?.email]); // eslint-disable-line react-hooks/exhaustive-deps

  const set = (k: keyof ProviderProfile) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Partial<Record<"business" | "city" | "phone", string>> = {};
    if (!f.business.trim()) er.business = "El nombre del negocio es obligatorio";
    if (!f.city.trim()) er.city = "La ciudad es obligatoria";
    if (f.phone.replace(/\D/g, "").length < 7) er.phone = "Ingresa un teléfono válido";
    setErrors(er);
    if (Object.keys(er).length) { toast.error("Revisa los campos marcados"); return; }
    saveProfile(f);
    toast.success("Perfil guardado");
  };

  return (
    <div>
      <PageTitle icon="🏪" title="Perfil Comercial" desc="Así te verán los dueños de mascotas al buscar servicios." />
      <form onSubmit={submit} className={`${panel} grid gap-5 md:grid-cols-[200px_1fr]`}>
        <div className="text-center">
          <div className="mx-auto grid h-32 w-32 place-items-center rounded-full bg-warm text-6xl shadow-soft">{f.avatar}</div>
          <p className="mt-3 text-sm font-bold">Foto de perfil</p>
          <div className="mt-2 flex flex-wrap justify-center gap-1">
            {AVATARS.map((a) => (
              <button type="button" key={a} onClick={() => setF({ ...f, avatar: a })} className={`h-9 w-9 rounded-full text-xl ${f.avatar === a ? "bg-primary/20 ring-2 ring-primary" : "bg-muted"}`}>
                {a}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nombre / Negocio" error={errors.business}>
            <input className={`${inputCls} ${errCls(errors.business)}`} value={f.business} onChange={set("business")} />
          </Field>
          <Field label="Ubicación / Ciudad" error={errors.city}>
            <input className={`${inputCls} ${errCls(errors.city)}`} value={f.city} onChange={set("city")} placeholder="Bogotá" />
          </Field>
          <Field label="Teléfono / WhatsApp" error={errors.phone}>
            <input className={`${inputCls} ${errCls(errors.phone)}`} value={f.phone} onChange={set("phone")} placeholder="573001234567" />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Descripción">
              <textarea rows={4} className={`${inputCls} ${errCls()}`} value={f.description} onChange={set("description")} />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <button className={btnPrimary}>Guardar perfil</button>
          </div>
        </div>
      </form>
    </div>
  );
}
