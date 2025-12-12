import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { userApi } from "../api/user.api";
import { Role, User } from "../types/models";

interface AuthState {
  user?: User;
  token?: string;
  role?: Role;
  loading: boolean;
  error?: string;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role: Role) => Promise<void>;
  logout: () => void;
  hydrateFromToken: () => Promise<void>;
}

export const authStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: undefined,
      token: undefined,
      role: undefined,
      loading: false,
      error: undefined,
      login: async (email, password) => {
        set({ loading: true, error: undefined });
        try {
          if (__DEV__) {
            // Useful to confirm button press wiring during manual testing.
            // eslint-disable-next-line no-console
            console.log("auth.login request ->", email);
          }
          const res = await userApi.login(email, password);
          set({
            user: res.user,
            token: res.token,
            role: res.user.role,
            loading: false
          });
        } catch (err) {
          if (__DEV__) {
            // eslint-disable-next-line no-console
            console.log("auth.login error ->", err);
          }
          set({ error: "Login failed", loading: false });
        }
      },
      register: async (name, email, password, role) => {
        set({ loading: true, error: undefined });
        try {
          if (__DEV__) {
            // eslint-disable-next-line no-console
            console.log("auth.register request ->", email, role);
          }
          const res = await userApi.register(name, email, password, role);
          set({
            user: res.user,
            token: res.token,
            role: res.user.role,
            loading: false
          });
        } catch (err) {
          if (__DEV__) {
            // eslint-disable-next-line no-console
            console.log("auth.register error ->", err);
          }
          set({ error: "Registration failed", loading: false });
        }
      },
      logout: () => {
        set({ user: undefined, token: undefined, role: undefined });
      },
      hydrateFromToken: async () => {
        if (!get().token) return;
        try {
          const me = await userApi.me();
          set({ user: me, role: me.role });
        } catch (err) {
          set({ user: undefined, token: undefined, role: undefined });
        }
      }
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => AsyncStorage)
    }
  )
);

