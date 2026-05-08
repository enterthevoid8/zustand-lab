import React from 'react'
import Section from './Section'
import { useThemeStore } from '../stores/themeStore'

export default function ThemeDemo() {
  const mode = useThemeStore((state) => state.mode)
  const accent = useThemeStore((state) => state.accent)
  const toggleMode = useThemeStore((state) => state.toggleMode)
  const setAccent = useThemeStore((state) => state.setAccent)

  return (
    <Section
      title="2. Persist Middleware"
      description="Theme state is saved in localStorage with persist(). Refresh the page and the values stay."
    >
      <div className={`card theme-card theme-card--${mode}`}>
        <p className="value">Mode: {mode}</p>
        <p>Accent: {accent}</p>
        <div className="row">
          <button onClick={toggleMode}>Toggle Mode</button>
          {['blue', 'green', 'purple'].map((color) => (
            <button key={color} className="secondary" onClick={() => setAccent(color)}>
              {color}
            </button>
          ))}
        </div>
        <pre>{`persist((set) => ({ mode, accent }), { name: 'zustand-lab-theme' })`}</pre>
      </div>
    </Section>
  )
}
