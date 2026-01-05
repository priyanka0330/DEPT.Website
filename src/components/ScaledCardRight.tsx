import React from "react";
import Rethinking2 from "../assets/rethinking2.png";
import "../App.css";

export default function ScaledCardRight() {
  return (
    <section className="scaled-right-section">
      <div className="scaled-inner">
        <div className="scaled-left">
          <article className="scaled-card">
            <h4>AMAZON</h4>
            <p>
              Tapping into Ireland's unique gaming culture and bringing a fresh
              flavour to their Xbox social media channels.
            </p>
            <a className="project-read" href="#">
              <span className="project-read-icon" />
              <span className="project-read-text">Read more</span>
            </a>
          </article>
          <hr />
          <article className="scaled-card">
            <h4>O'NEILL</h4>
            <p>
              Integrating existing content into O'Neill's new e-commerce
              platform.
            </p>
            <a className="project-read" href="#">
              <span className="project-read-icon" />
              <span className="project-read-text">Read more</span>
            </a>
          </article>
          <hr />
          <article className="scaled-card">
            <h4>MICROSOFT</h4>
            <p>
              Tapping into Ireland's unique gaming culture and bringing a fresh
              flavour to their Xbox social media channels.
            </p>
            <a className="project-read" href="#">
              <span className="project-read-icon" />
              <span className="project-read-text">Read more</span>
            </a>
          </article>
        </div>

        <div
          className="scaled-right"
          style={{ backgroundImage: `url(${Rethinking2})` }}
        >
          <div className="scaled-overlay" />
          <div className="scaled-right-inner">
            <div className="kicker">FLORENSIS</div>
            <h2 className="scaled-title">
              Rethinking the entire online ecosystem
            </h2>
            <a className="project-read" href="#">
              <span className="project-read-icon" />
              <span className="project-read-text">Read more</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
