import { create } from "zustand";
import type { Customer } from "./types";

interface CustomerState {
  customers: Customer[];
  setCustomers: (customers: Customer[]) => void;
  selectedId: string | null;
  setSelectedId: (id: string | null) => void;
}

export const useCustomerStore = create<CustomerState>((set) => ({
  customers: [],
  setCustomers: (customers) => set({ customers }),
  selectedId: null,
  setSelectedId: (id) => set({ selectedId: id }),
}));
