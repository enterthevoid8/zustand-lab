import { create } from 'zustand'

const createUserSlice = (set) => ({
  profile: {
    name: 'Lalit',
    role: 'React Developer',
  },
  updateProfile: (profile) => set((state) => ({ profile: { ...state.profile, ...profile } })),
})

const createSettingsSlice = (set) => ({
  settings: {
    notifications: true,
    compactMode: false,
  },
  toggleNotification: () =>
    set((state) => ({
      settings: { ...state.settings, notifications: !state.settings.notifications },
    })),
  toggleCompactMode: () =>
    set((state) => ({
      settings: { ...state.settings, compactMode: !state.settings.compactMode },
    })),
})

export const useAppSliceStore = create((...args) => ({
  ...createUserSlice(...args),
  ...createSettingsSlice(...args),
}))
