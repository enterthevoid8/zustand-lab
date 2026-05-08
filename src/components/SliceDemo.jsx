import React from 'react'
import Section from './Section'
import { useAppSliceStore } from '../stores/sliceStore'

export default function SliceDemo() {
  const profile = useAppSliceStore((state) => state.profile)
  const settings = useAppSliceStore((state) => state.settings)
  const updateProfile = useAppSliceStore((state) => state.updateProfile)
  const toggleNotification = useAppSliceStore((state) => state.toggleNotification)
  const toggleCompactMode = useAppSliceStore((state) => state.toggleCompactMode)

  return (
    <Section
      title="5. Slices Pattern"
      description="Split large stores into user/settings/product slices and combine them into one store."
    >
      <div className="card">
        <div className="grid two">
          <div>
            <h3>Profile Slice</h3>
            <p>Name: {profile.name}</p>
            <p>Role: {profile.role}</p>
            <button onClick={() => updateProfile({ role: 'Full Stack Engineer' })}>Update role</button>
          </div>
          <div>
            <h3>Settings Slice</h3>
            <p>Notifications: {settings.notifications ? 'On' : 'Off'}</p>
            <p>Compact Mode: {settings.compactMode ? 'On' : 'Off'}</p>
            <div className="row">
              <button onClick={toggleNotification}>Toggle notifications</button>
              <button className="secondary" onClick={toggleCompactMode}>Toggle compact</button>
            </div>
          </div>
        </div>
        <pre>{`const useStore = create((...args) => ({ ...createUserSlice(...args), ...createSettingsSlice(...args) }))`}</pre>
      </div>
    </Section>
  )
}
