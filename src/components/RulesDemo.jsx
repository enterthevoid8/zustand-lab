import React from 'react'
import Section from './Section'

const concepts = [
  ['create()', 'Creates a React-bound store hook. Most common API.'],
  ['createStore()', 'Creates a vanilla store that can be used outside React.'],
  ['Selectors', 'Subscribe to only the data a component needs. Better performance.'],
  ['set()', 'Updates state. Can accept object or callback.'],
  ['get()', 'Reads current state inside actions.'],
  ['Async actions', 'Put fetch/save logic inside store actions.'],
  ['persist', 'Saves selected state to localStorage/sessionStorage/custom storage.'],
  ['devtools', 'Labels actions and connects to Redux DevTools.'],
  ['immer', 'Allows mutable-looking updates while keeping immutable state.'],
  ['subscribeWithSelector', 'Subscribe to selected state outside components.'],
  ['Slices pattern', 'Break large stores into smaller feature slices.'],
  ['Reset pattern', 'Keep initialState and set(initialState) when clearing a store.'],
]

export default function RulesDemo() {
  return (
    <Section
      title="9. Zustand Concept Checklist"
      description="Use this checklist for interview revision and project decisions."
    >
      <div className="card concept-grid">
        {concepts.map(([title, description]) => (
          <div className="concept" key={title}>
            <strong>{title}</strong>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
