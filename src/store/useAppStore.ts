import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { DashboardPreferences, User } from "../types";

type Theme = "dark" | "light";
interface AppState {
  user: User | null;
  sidebarOpen: boolean;
  search: string;
  statusFilter: string;
  notifications: string[];
  theme: Theme;
  preferences: DashboardPreferences;
  login: (email: string) => void;
  logout: () => void;
  setSidebar: (open: boolean) => void;
  setSearch: (value: string) => void;
  setStatusFilter: (value: string) => void;
  notify: (message: string) => void;
  clearNotification: () => void;
  toggleTheme: () => void;
  updatePreferences: (value: Partial<DashboardPreferences>) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      sidebarOpen: false,
      search: "",
      statusFilter: "Todos",
      notifications: [],
      theme: "dark",
      preferences: { compactMode: false, emailReports: true, defaultPeriod: "30" },
      login: (email) =>
        set({ user: { name: "Kamilly Araújo", email, role: "Administradora", initials: "KM" } }),
      logout: () => set({ user: null }),
      setSidebar: (sidebarOpen) => set({ sidebarOpen }),
      setSearch: (search) => set({ search }),
      setStatusFilter: (statusFilter) => set({ statusFilter }),
      notify: (message) => set((state) => ({ notifications: [...state.notifications, message] })),
      clearNotification: () => set((state) => ({ notifications: state.notifications.slice(1) })),
      toggleTheme: () => set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
      updatePreferences: (value) =>
        set((state) => ({ preferences: { ...state.preferences, ...value } })),
    }),
    {
      name: "arthems-preferences",
      version: 2,
      migrate: (persisted) => ({
        ...(persisted as { preferences: DashboardPreferences }),
        user: null,
        theme: "dark" as Theme,
      }),
      partialize: (state) => ({
        user: state.user,
        theme: state.theme,
        preferences: state.preferences,
      }),
    },
  ),
);
