import { create } from 'zustand'

export const useNotificationStore = create((set) => ({
  notifications: [],
  push: (message, type = 'info') => {
    const id = crypto.randomUUID()
    set((state) => ({ notifications: [...state.notifications, { id, message, type }] }))
    window.setTimeout(() => {
      set((state) => ({ notifications: state.notifications.filter((item) => item.id !== id) }))
    }, 3000)
  },
  remove: (id) => set((state) => ({ notifications: state.notifications.filter((item) => item.id !== id) })),
  clear: () => set({ notifications: [] }),
}))
