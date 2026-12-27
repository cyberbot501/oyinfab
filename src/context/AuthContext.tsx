"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { authService } from "@/services/authService";
import type { LoginInput, RegisterInput, User } from "@/types";

export interface AuthContextValue {
  user: User | null;
  users: User[];
  isLoading: boolean;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (input: LoginInput) => Promise<User>;
  register: (input: RegisterInput) => Promise<User>;
  logout: () => Promise<void>;
  loadUsers: () => Promise<User[]>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function hydrate() {
      try {
        const session = await authService.getSession();
        if (active) setUser(session?.user ?? null);
      } catch (error) {
        console.error("Could not restore account session", error);
        if (active) setUser(null);
      } finally {
        if (active) setIsLoading(false);
      }
    }
    void hydrate();
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (input: LoginInput): Promise<User> => {
    const session = await authService.login(input);
    setUser(session.user);
    return session.user;
  }, []);

  const register = useCallback(async (input: RegisterInput): Promise<User> => {
    const session = await authService.register(input);
    setUsers((previous) => [...previous.filter((user) => user.id !== session.user.id), session.user]);
    setUser(session.user);
    return session.user;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
  }, []);

  const loadUsers = useCallback(async () => {
    const allUsers = await authService.getUsers();
    setUsers(allUsers);
    return allUsers;
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      users,
      isLoading,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === "admin",
      login,
      register,
      logout,
      loadUsers,
    }),
    [user, users, isLoading, login, register, logout, loadUsers]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
