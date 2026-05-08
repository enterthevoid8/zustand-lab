import React from 'react'
import CounterDemo from './components/CounterDemo'
import ThemeDemo from './components/ThemeDemo'
import TodoDemo from './components/TodoDemo'
import UserDemo from './components/UserDemo'
import SliceDemo from './components/SliceDemo'
import CartDemo from './components/CartDemo'
import NotificationDemo from './components/NotificationDemo'
import ExternalSubscribeDemo from './components/ExternalSubscribeDemo'
import RulesDemo from './components/RulesDemo'
import { useThemeStore } from './stores/themeStore'

export default function App() {
  const mode = useThemeStore((state) => state.mode)
  const accent = useThemeStore((state) => state.accent)

  return (
    <main className={`app app--${mode} app--${accent}`}>
      <header className="hero">
        <span className="eyebrow">React + Zustand Working Lab</span>
        <h1>Zustand Concepts and Use Cases</h1>
        <p>
          A practical project covering core Zustand usage, selectors, actions, async stores,
          persistence, middleware, slices, vanilla stores, global UI state, and subscriptions.
        </p>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <strong>Covered</strong>
          <a href="#basic">Basic Store</a>
          <a href="#persist">Persist</a>
          <a href="#todos">Todos + Middleware</a>
          <a href="#async">Async Store</a>
          <a href="#slices">Slices</a>
          <a href="#vanilla">Vanilla Store</a>
          <a href="#ui">Global UI</a>
          <a href="#subscribe">Subscriptions</a>
        </aside>

        <div className="content">
          <div id="basic"><CounterDemo /></div>
          <div id="persist"><ThemeDemo /></div>
          <div id="todos"><TodoDemo /></div>
          <div id="async"><UserDemo /></div>
          <div id="slices"><SliceDemo /></div>
          <div id="vanilla"><CartDemo /></div>
          <div id="ui"><NotificationDemo /></div>
          <div id="subscribe"><ExternalSubscribeDemo /></div>
          <RulesDemo />
        </div>
      </div>
    </main>
  )
}
