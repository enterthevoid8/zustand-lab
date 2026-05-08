import { create } from 'zustand'

const initialState = {
  count: 0,
}

export const useCounterStore = create((set, get) => ({
  ...initialState,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  incrementBy: (amount) => set((state) => ({ count: state.count + amount })),
  reset: () => set(initialState),
  incrementIfOdd: () => {
    const { count } = get()
    if (count % 2 !== 0) {
      set({ count: count + 1 })
    }
  },
}))
