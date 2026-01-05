import React, { useEffect } from 'react'
import '../App.css'
import { fadeIn, slideUp } from '../utils/animations'

export default function ClientQuote() {
  useEffect(() => {
    fadeIn('.client-quote-section', 1000)
    slideUp('.client-quote', 30, 1000)
  }, [])

  return (
    <section className="client-quote-section">
      <div className="client-quote-inner">
        <blockquote className="client-quote">“Dept helped us tell our story through a bold new identity and a robust online experience. To the tone of 60% growth in online bookings in just one month”</blockquote>
        <div className="client-credit">MATTIJS TEN DRINK - CEO, TRANSAVIA</div>
      </div>
    </section>
  )
}
