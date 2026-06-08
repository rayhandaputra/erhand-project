import { create } from "zustand";

interface UIState {
  isSidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
  // Global Feedback
  alert: {
    type: "success" | "error" | "info" | null;
    message: string | null;
  };
  setAlert: (type: "success" | "error" | "info" | null, message: string | null) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isSidebarOpen: true,
  setSidebarOpen: (open) => set({ isSidebarOpen: open }),
  isLoading: false,
  setLoading: (loading) => set({ isLoading: loading }),
  theme: "light",
  setTheme: (theme) => set({ theme }),
  alert: { type: null, message: null },
  setAlert: (type, message) => set({ alert: { type, message } }),
}));
