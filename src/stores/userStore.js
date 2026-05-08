import { create } from 'zustand'
import { fetchUser } from '../utils/fakeApi'

export const useUserStore = create((set) => ({
  user: null,
  status: 'idle',
  error: '',
  loadUser: async () => {
    set({ status: 'loading', error: '' })
    try {
      const user = await fetchUser()
      set({ user, status: 'success' })
    } catch (error) {
      set({ error: error.message, status: 'error' })
    }
  },
  logout: () => set({ user: null, status: 'idle', error: '' }),
}))
