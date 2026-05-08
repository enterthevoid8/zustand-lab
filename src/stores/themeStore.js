import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export const useThemeStore = create(
  persist(
    (set) => ({
      mode: 'light',
      accent: 'blue',
      setMode: (mode) => set({ mode }),
      toggleMode: () => set((state) => ({ mode: state.mode === 'light' ? 'dark' : 'light' })),
      setAccent: (accent) => set({ accent }),
    }),
    {
      name: 'zustand-lab-theme',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ mode: state.mode, accent: state.accent }),
    },
  ),
)
