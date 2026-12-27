import { INITIAL_USERS } from "@/data/users";
import { createBrowserSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { readStorage, writeStorage } from "@/services/storage";
import type { AuthSession, LoginInput, RegisterInput, User } from "@/types";

const USERS_KEY = "oyin_fabs_users_ngn_v2";
const SESSION_KEY = "oyin_fabs_session_ngn_v2";

function toUser(profile: Record<string, unknown>, emailFallback = ""): User {
  const name = String(profile.full_name ?? "Oyinfab customer");
  return {
    id: String(profile.id), name,
    email: String(profile.email ?? emailFallback),
    role: profile.role === "admin" ? "admin" : "customer",
    avatarInitials: name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("") || "OF",
    joinedAt: String(profile.created_at ?? new Date(0).toISOString()),
    walletBalance: Number(profile.wallet_balance ?? 0),
  };
}

async function getSupabaseUser(userId: string, emailFallback: string) {
  const { data, error } = await createBrowserSupabaseClient().from("profiles").select("*").eq("id", userId).single();
  if (error) throw new Error(`Could not load account profile: ${error.message}`);
  return toUser(data as Record<string, unknown>, emailFallback);
}

export const authService = {
  async getUsers(): Promise<User[]> {
    if (isSupabaseConfigured()) {
      const { data, error } = await createBrowserSupabaseClient().from("profiles").select("*").order("created_at", { ascending: false });
      if (error) {
        if (error.code === "42501") return [];
        throw new Error(`Could not load customers: ${error.message}`);
      }
      return (data ?? []).map((profile) => toUser(profile as Record<string, unknown>));
    }
    return readStorage<User[]>(USERS_KEY, INITIAL_USERS);
  },

  async getSession(): Promise<AuthSession | null> {
    if (isSupabaseConfigured()) {
      const { data, error } = await createBrowserSupabaseClient().auth.getSession();
      if (error) throw new Error(`Could not restore session: ${error.message}`);
      const session = data.session;
      if (!session?.user) return null;
      return { user: await getSupabaseUser(session.user.id, session.user.email ?? ""), token: session.access_token };
    }
    return readStorage<AuthSession | null>(SESSION_KEY, null);
  },

  async login(input: LoginInput): Promise<AuthSession> {
    if (isSupabaseConfigured()) {
      const { data, error } = await createBrowserSupabaseClient().auth.signInWithPassword({ email: input.email, password: input.password });
      if (error || !data.user || !data.session) throw new Error(error?.message ?? "Sign in failed.");
      return { user: await getSupabaseUser(data.user.id, data.user.email ?? input.email), token: data.session.access_token };
    }
    const users = await this.getUsers();
    const found = users.find(
      (u) => u.email.toLowerCase() === input.email.toLowerCase()
    );
    if (!found) {
      throw new Error("Invalid email or password. Try admin@oyinfabs.com or customer@oyinfabs.com.");
    }
    const session: AuthSession = {
      user: found,
      token: `mock-jwt-${found.id}`,
    };
    writeStorage(SESSION_KEY, session);
    return session;
  },

  async register(input: RegisterInput): Promise<AuthSession> {
    if (isSupabaseConfigured()) {
      const { data, error } = await createBrowserSupabaseClient().auth.signUp({
        email: input.email,
        password: input.password,
        options: { data: { full_name: input.name } },
      });
      if (error) throw new Error(error.message);
      if (!data.user || !data.session) {
        throw new Error("Check your email to confirm your account, then sign in.");
      }
      return { user: await getSupabaseUser(data.user.id, input.email), token: data.session.access_token };
    }
    const users = await this.getUsers();
    const exists = users.some(
      (u) => u.email.toLowerCase() === input.email.toLowerCase()
    );
    if (exists) {
      throw new Error("An account with this email already exists.");
    }
    const initials = input.name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("");

    const newUser: User = {
      id: `usr-${Date.now()}`,
      name: input.name,
      email: input.email,
      role: "customer",
      avatarInitials: initials || "OF",
      joinedAt: new Date().toISOString(),
      walletBalance: 0,
    };
    const nextUsers = [...users, newUser];
    writeStorage(USERS_KEY, nextUsers);

    const session: AuthSession = {
      user: newUser,
      token: `mock-jwt-${newUser.id}`,
    };
    writeStorage(SESSION_KEY, session);
    return session;
  },

  async logout(): Promise<void> {
    if (isSupabaseConfigured()) {
      const { error } = await createBrowserSupabaseClient().auth.signOut();
      if (error) throw new Error(`Could not sign out: ${error.message}`);
      return;
    }
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(SESSION_KEY);
    }
  },
};
