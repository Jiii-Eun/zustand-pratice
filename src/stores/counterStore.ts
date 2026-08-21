import { create } from "zustand";

interface CounterStore {
  count: number;
  increase: (value: number) => void;
  decrease: (value: number) => void;
  reset: () => void;
}

export const useCounterStore = create<CounterStore>((set) => ({
  count: 1,
  increase: (value: number) =>
    set((state: CounterStore) => ({ count: state.count + value })),
  decrease: (value: number) =>
    set((state: CounterStore) => ({
      count: state.count > value ? state.count - value : 1,
    })),
  reset: () => set({ count: 1 }),
}));
