'use client'

import { useState } from 'react'

const steps = ['Venue', 'Date']

export default function Planner() {
  const [booked, setBooked] = useState([true, false])
  const [tested, setTested] = useState(false)
  const missing = steps.filter((_, i) => !booked[i])
  const result = missing.length
    ? 'Still needed · ' + missing.join(' and ').toLowerCase()
    : 'Ready to send. This demo sends no email.'

  return <section className="planner" aria-label="Interactive event planner demo">
    <div className="row"><small>Event planner</small><small>Demo / 01</small></div>
    {steps.map((name, i) =>
      <button key={name} className="node" aria-pressed={booked[i]} onClick={() => {
        setBooked(booked.map((value, index) => index === i ? !value : value))
        setTested(false)
      }}>
        <span aria-hidden="true">{booked[i] ? '✓' : '◇'}</span>
        {name} {booked[i] ? 'booked' : 'pending'}
      </button>
    )}
    <button className="action" onClick={() => setTested(true)}>Test invitation →</button>
    <p role="status">{tested ? result : 'Toggle a step, then test the invitation.'}</p>
  </section>
}
