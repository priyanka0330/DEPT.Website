import React from 'react'
import twitter from '../assets/twitter.png'
import facebook from '../assets/facebook.png'
import instagram from '../assets/instagram.png'
import '../App.css'

export default function Footer() {

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-logo">
            DEPT<span className="dot">.</span>
          </div>

          <nav className="footer-nav">
            <a href="#">WORK</a>
            <a href="#">SERVICES</a>
            <a href="#">STORIES</a>
            <a href="#">ABOUT</a>
            <a href="#">CAREERS</a>
            <a href="#">CONTACT</a>
          </nav>

          <div className="footer-social">
            <img src={facebook} alt="Facebook" />
            <img src={twitter} alt="Twitter" />
            <img src={instagram} alt="Instagram" />
          </div>
        </div>

        <hr className="footer-divider" />

        <div className="footer-bottom">
          <div className="footer-left">
            Chamber of Commerce: 63464101 &nbsp;&nbsp;
            VAT: NL 8552.47.502.B01 &nbsp;&nbsp;
            Terms and conditions
          </div>

          {/* ✅ THIS WILL WORK */}
          <button
            type="button"
            className="footer-right scroll-top"
            onClick={scrollToTop}
          >
            © 2022 Dept Agency
          </button>
        </div>
      </div>
    </footer>
  )
}
