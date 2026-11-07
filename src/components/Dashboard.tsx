import { Link } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth-context";
import { ROLE_LABEL } from "@/lib/auth";

type Card = { to: string; icon: string; title: string; desc: string };

export function Dashboard({ greeting, cards, stats = [] }: { greeting: string; cards: readonly Card[]; stats?: { label: string; value: number }[] }) {
  const { session } = useAuth();
  return (
    <div>
      <div className="rounded-3xl bg-warm p-8 shadow-soft">
        <span className="rounded-full bg-card px-3 py-1 text-xs font-bold text-primary">{session && ROLE_LABEL[session.role]}</span>
        <h1 className="mt-3 text-3xl font-extrabold md:text-4xl">{greeting}</h1>
        <p className="mt-1 text-muted-foreground">{session?.email}</p>
      </div>
      {stats.length > 0 && (
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {stats.map((st) => (
            <div key={st.label} className="rounded-3xl border border-border bg-card p-5 text-center">
              <div className="text-3xl font-extrabold text-primary">{st.value}</div>
              <div className="text-sm font-semibold text-muted-foreground">{st.label}</div>
            </div>
          ))}
        </div>
      )}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <Link key={c.to} to={c.to} className="group rounded-3xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:shadow-soft">
            <div className="text-4xl">{c.icon}</div>
            <h2 className="mt-3 text-lg font-extrabold group-hover:text-primary">{c.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
