import type { ReactNode } from "react";

export const inputCls =
  "w-full rounded-xl border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring";
export const errCls = (bad?: string | undefined) => (bad ? "border-destructive" : "border-input");

export function Field({ label, error, children }: { label: string; error?: string | undefined; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-bold">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs font-semibold text-destructive">{error}</span>}
    </label>
  );
}

export function PageTitle({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div className="mb-6">
      <h1 className="text-3xl font-extrabold">
        {icon} {title}
      </h1>
      <p className="text-muted-foreground">{desc}</p>
    </div>
  );
}

export const btn = "rounded-full px-4 py-2 text-sm font-bold transition hover:opacity-90 disabled:opacity-50";
export const btnPrimary = `${btn} bg-primary text-primary-foreground`;
export const btnAccent = `${btn} bg-accent text-accent-foreground`;
export const btnGhost = `${btn} border border-border bg-card hover:bg-muted`;
export const panel = "rounded-3xl border border-border bg-card p-6 shadow-soft";

export function Empty({ children }: { children: ReactNode }) {
  return <div className="rounded-3xl border border-dashed border-border p-8 text-center text-muted-foreground">{children}</div>;
}
