import type { ReactNode } from "react";
import { STATUS_LABEL, type Booking } from "@/lib/petcare";

const tone: Record<Booking["status"], string> = {
  pending: "bg-secondary text-secondary-foreground",
  accepted: "bg-primary text-primary-foreground",
  rejected: "bg-destructive text-destructive-foreground",
  completed: "bg-muted text-foreground",
  cancelled: "bg-muted text-muted-foreground",
};

export function BookingCard({ b, who, actions }: { b: Booking; who: string; actions?: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-5 shadow-soft sm:flex-row sm:items-center">
      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg font-extrabold">{b.serviceTitle}</h3>
          <span className={`rounded-full px-3 py-0.5 text-xs font-bold ${tone[b.status]}`}>{STATUS_LABEL[b.status]}</span>
        </div>
        <p className="text-sm text-muted-foreground">
          {who} · 🐾 {b.petName} · 📅 {new Date(b.date).toLocaleString("es-CO", { dateStyle: "medium", timeStyle: "short" })}
        </p>
        {b.note && <p className="mt-1 text-sm">“{b.note}”</p>}
      </div>
      {actions && <div className="flex gap-2">{actions}</div>}
    </div>
  );
}
