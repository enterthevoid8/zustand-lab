import React from 'react'
export default function Section({ title, description, children }) {
  return (
    <section className="section">
      <div className="section__header">
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
      {children}
    </section>
  )
}
