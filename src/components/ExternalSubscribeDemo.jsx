import React, { useEffect, useState } from 'react'
import Section from './Section'
import { useCounterStore } from '../stores/counterStore'

export default function ExternalSubscribeDemo() {
  const [log, setLog] = useState([])
  const count = useCounterStore((state) => state.count)

  useEffect(() => {
    const unsubscribe = useCounterStore.subscribe((state, previousState) => {
      setLog((currentLog) => [
        `Count changed from ${previousState.count} to ${state.count}`,
        ...currentLog.slice(0, 4),
      ])
    })

    return unsubscribe
  }, [])

  return (
    <Section
      title="8. Subscribe Outside Rendering"
      description="subscribe() lets you react to store changes without forcing UI re-renders everywhere. Useful for logging, analytics, sockets, and side effects."
    >
      <div className="card">
        <p className="value">Counter store count: {count}</p>
        <ul className="log-list">
          {log.map((item, index) => (
            <li key={`${item}-${index}`}>{item}</li>
          ))}
        </ul>
        <pre>{`const unsubscribe = useCounterStore.subscribe((state, prev) => console.log(state, prev))`}</pre>
      </div>
    </Section>
  )
}
