import React, { useEffect } from 'react'
import './Gallery.css'
import { clientList } from './Gallery'
import { animateGridItems, slideUp } from '../utils/animations'

export default function ClientList() {
  useEffect(() => {
    animateGridItems('.client-item')
  }, [])

  return (
    <section className="clients-section">
      <div className="clients-inner">
        <h2 className="clients-title">Clients</h2>
        <p className="clients-desc">We value a great working relationship with our clients above all else. It's why they often come to our parties. It's also why we're able to challenge and inspire them to reach for the stars.</p>

        <div className="clients-grid">
          {clientList.map((c, i) => (
            <div className="client-item" key={i} aria-label={c.name}>
              {c.logo ? (
                <img src={c.logo} alt={c.name} className="client-logo-img" />
              ) : (
                <span className="client-logo">{c.name}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
