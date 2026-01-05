import React, { useEffect } from 'react'
import bgImg from '../assets/d144e347ca2df6a6b07764f9c1fd0656877bdb26.png'
import { slideUp, fadeIn } from '../utils/animations'

export default function Hero() {
  useEffect(() => {
    // Animate hero content on mount
    slideUp('.hero-content', 40, 800)
  }, [])

  return (
    <section className="hero" style={{ backgroundImage: `url(${bgImg})` }}>
      <div className="hero-overlay" />
      <div className="hero-inner">
        <div className="hero-content">
          <div className="kicker">WORK</div>
          <h1>
            A selection of projects that <span className="strong">pioneer tech</span> and <span className="strong">marketing</span> to help brands stay ahead.
          </h1>
        </div>
      </div>
    </section>
  )
}
