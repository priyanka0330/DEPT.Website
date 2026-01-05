import React, { useEffect } from 'react'
import '../App.css'
import { slideUp, fadeIn} from '../utils/animations'

export default function ContactForm() {
  useEffect(() => {
    slideUp('.contact-title', 40, 1000)
    slideUp('.contact-form', 50, 1200)
  }, [])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Add pulse animation to button on submit
  }

  return (
    <section className="contact-section">
      <div className="contact-inner">
        <div className="contact-left">
          <h2 className="contact-title">QUESTION?<br/>WE ARE HERE<br/>TO HELP!</h2>
        </div>

        <div className="contact-right">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-field">
                <label>NAME</label>
                <input type="text" name="name" />
              </div>
              <div className="form-field">
                <label>EMAIL</label>
                <input type="email" name="email" required />
                <div className="error">This field is required</div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-field full">
                <label>MESSAGE</label>
                <textarea name="message" rows={6} />
              </div>
            </div>

            <div className="form-actions">
              <button className="btn-send" type="submit">SEND</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
