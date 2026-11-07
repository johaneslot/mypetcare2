import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { authenticate, DEMO_USERS, validateRegister, type Role, type User } from "./auth";

interface Session {
  email: string;
  role: Role;
}
interface AuthCtx {
  ready: boolean;
  justLoggedOut: boolean;
  session: Session | null;
  login: (email: string, password: string) => Session | null;
  register: (email: string, password: string, role: Role | "") => ReturnType<typeof validateRegister> & { session?: Session | undefined };
  logout: () => void;
}

const Ctx = createContext<AuthCtx | null>(null);
const USERS_KEY = "petcare_users";
const SESSION_KEY = "petcare_session";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [justLoggedOut, setJustLoggedOut] = useState(false);
  const [users, setUsers] = useState<User[]>(DEMO_USERS);
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    try {
      const u = JSON.parse(localStorage.getItem(USERS_KEY) || "null");
      if (Array.isArray(u)) setUsers([...DEMO_USERS, ...u]);
      const s = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
      if (s?.email && s?.role) setSession(s);
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  const start = (s: Session) => {
    setJustLoggedOut(false);
    setSession(s);
    localStorage.setItem(SESSION_KEY, JSON.stringify(s));
    return s;
  };

  const value: AuthCtx = {
    ready,
    justLoggedOut,
    session,
    login: (email, password) => {
      const u = authenticate(users, email, password);
      return u ? start({ email: u.email, role: u.role }) : null;
    },
    register: (email, password, role) => {
      const errors = validateRegister(users, { email, password, role });
      if (Object.keys(errors).length || !role) return errors;
      const nu: User = { email: email.trim().toLowerCase(), password, role };
      const next = [...users, nu];
      setUsers(next);
      localStorage.setItem(USERS_KEY, JSON.stringify(next.filter((x) => !DEMO_USERS.includes(x))));
      return { session: start({ email: nu.email, role }) };
    },
    logout: () => {
      setJustLoggedOut(true);
      setSession(null);
      localStorage.removeItem(SESSION_KEY);
    },
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be used inside AuthProvider");
  return c;
}
