import React from 'react'
import Section from './Section'
import { useUserStore } from '../stores/userStore'

export default function UserDemo() {
  const user = useUserStore((state) => state.user)
  const status = useUserStore((state) => state.status)
  const error = useUserStore((state) => state.error)
  const loadUser = useUserStore((state) => state.loadUser)
  const logout = useUserStore((state) => state.logout)

  return (
    <Section
      title="4. Async Data Store"
      description="Async actions can live inside the store. No reducer boilerplate is required."
    >
      <div className="card">
        <div className="row">
          <button onClick={loadUser} disabled={status === 'loading'}>
            {status === 'loading' ? 'Loading...' : 'Load user'}
          </button>
          <button className="secondary" onClick={logout}>Clear user</button>
        </div>
        {error ? <p className="error">{error}</p> : null}
        {user ? (
          <div className="profile">
            <strong>{user.name}</strong>
            <span>{user.role}</span>
            <span>{user.location}</span>
          </div>
        ) : (
          <p>No user loaded.</p>
        )}
        <pre>{`const loadUser = async () => set({ status: 'loading' })`}</pre>
      </div>
    </Section>
  )
}
