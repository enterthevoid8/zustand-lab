import React from 'react'
import Section from './Section'
import { useCounterStore } from '../stores/counterStore'

export default function CounterDemo() {
  const count = useCounterStore((state) => state.count)
  const increment = useCounterStore((state) => state.increment)
  const decrement = useCounterStore((state) => state.decrement)
  const incrementBy = useCounterStore((state) => state.incrementBy)
  const incrementIfOdd = useCounterStore((state) => state.incrementIfOdd)
  const reset = useCounterStore((state) => state.reset)

  return (
    <Section
      title="1. Basic Store: create, set, get, selectors"
      description="Small store using create(). Components subscribe only to selected state, not the whole object."
    >
      <div className="card">
        <p className="value">Count: {count}</p>
        <div className="row">
          <button onClick={decrement}>-1</button>
          <button onClick={increment}>+1</button>
          <button onClick={() => incrementBy(5)}>+5</button>
          <button onClick={incrementIfOdd}>+1 if odd</button>
          <button className="secondary" onClick={reset}>Reset</button>
        </div>
        <pre>{`const count = useCounterStore(state => state.count)`}</pre>
      </div>
    </Section>
  )
}
