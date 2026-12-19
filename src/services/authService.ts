import { INITIAL_USERS } from "@/data/users";
import { readStorage, writeStorage } from "@/services/storage";
import type { AuthSession, LoginInput, RegisterInput, User } from "@/types";

const USERS_KEY = "oyin_fabs_users_v1";
const SESSION_KEY = "oyin_fabs_session_v1";

export const authService = {
  async getUsers(): Promise<User[]> {
    return readStorage<User[]>(USERS_KEY, INITIAL_USERS);
  },

  async getSession(): Promise<AuthSession | null> {
    return readStorage<AuthSession | null>(SESSION_KEY, null);
  },

  async login(input: LoginInput): Promise<AuthSession> {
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
      walletBalance: 250,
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
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(SESSION_KEY);
    }
  },
};
