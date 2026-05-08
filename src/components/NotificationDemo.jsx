import React from 'react'
import Section from './Section'
import { useNotificationStore } from '../stores/notificationStore'

export default function NotificationDemo() {
  const notifications = useNotificationStore((state) => state.notifications)
  const push = useNotificationStore((state) => state.push)
  const remove = useNotificationStore((state) => state.remove)
  const clear = useNotificationStore((state) => state.clear)

  return (
    <Section
      title="7. Global UI Store"
      description="Zustand is useful for app-wide UI state like toast messages, modals, drawers, and banners."
    >
      <div className="card">
        <div className="row">
          <button onClick={() => push('Saved successfully', 'success')}>Success toast</button>
          <button onClick={() => push('Check your input', 'warning')}>Warning toast</button>
          <button className="danger" onClick={() => push('Something went wrong', 'error')}>Error toast</button>
          <button className="secondary" onClick={clear}>Clear</button>
        </div>
        <div className="toast-stack inline">
          {notifications.map((notification) => (
            <button
              key={notification.id}
              className={`toast toast--${notification.type}`}
              onClick={() => remove(notification.id)}
            >
              {notification.message}
            </button>
          ))}
        </div>
        <pre>{`useNotificationStore.getState().push('message') can also be called outside components.`}</pre>
      </div>
    </Section>
  )
}
