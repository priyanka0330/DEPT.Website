import React, { useEffect } from "react";
import ScaledCardRight from "./ScaledCardRight";
import ClientQuote from "./ClientQuote";
import {
  animateGridItems,
  fadeIn,
  slideUp,
  scrollReveal,
} from "../utils/animations";
import googleLogo from "../assets/google.png";
import levisLogo from "../assets/levis.png";
import spotifyLogo from "../assets/spotify.png";
import netflixLogo from "../assets/netflix.png";
import patagoniaLogo from "../assets/patagonia.png";
import adyenLogo from "../assets/adyen.png";
import TriumphLogo from "../assets/Triumph.png";
import FUJITSULogo from "../assets/fujitsu.png";
import AudiLogo from "../assets/Audi.png";
import TESLALogo from "../assets/TESLA.png";
import asosLogo from "../assets/asos.png";
import TakeawayLogo from "../assets/Takeaway.png";
import summerLand from "../assets/summer land.png";
import bankerImg from "../assets/banker.png";
import light from "../assets/light.png";
import image4 from "../assets/image4.png";
import Rethinking from "../assets/rethinking.png";
import globalScale from "../assets/globalScale.png";
import holiday from "../assets/holiday.png";
import letterpacks from "../assets/letterpacks.png";
import JeromeBoateng from "../assets/JeromeBoateng.png";
import Zalando from "../assets/Zalando.png";
import book from "../assets/Book.png";
import Delivering from "../assets/Delivering.png";
import destination from "../assets/destination.png";

// Exported client list used by the ClientList component
export const clientList = [
  { name: "Google", logo: googleLogo },
  { name: "Levi's", logo: levisLogo },
  { name: "NETFLIX", logo: netflixLogo },
  { name: "Spotify", logo: spotifyLogo },
  { name: "patagonia", logo: patagoniaLogo },
  { name: "FUJITSU", logo: FUJITSULogo },
  { name: "adyen", logo: adyenLogo },
  { name: "Audi", logo: AudiLogo },
  { name: "Triumph", logo: TriumphLogo },
  { name: "TESLA", logo: TESLALogo },
  { name: "asos", logo: asosLogo },
  { name: "Takeaway.com", logo: TakeawayLogo },
];

export default function Gallery() {
  useEffect(() => {
    // Animate gallery grid items on load
    animateGridItems(".grid-item", 50);

    // Animate featured section
    fadeIn(".featured-left", 800);
    animateGridItems(".card", 100);

    // Setup scroll-reveal animations for project tiles
    document.querySelectorAll<HTMLElement>(".project-tile").forEach((tile) => {
      const overlay = tile.querySelector<HTMLElement>(".project-overlay");
      if (overlay) {
        scrollReveal(overlay);
      }
    });
  }, []);

  return (
    <section className="gallery">
      <div className="white-bar">
        <a className="bar-left" href="#">
          Show me <u>all work</u>
        </a>
        <a className="bar-right" href="#">
          in <u>all industries</u>
        </a>
      </div>

      {/* Thumbnails grid (kept for other gallery items) */}
      {/* Projects grid: full-bleed 2x2 tiles like the design image */}
      <div className="projects-grid">
        <div
          className="project-tile"
          style={{ backgroundImage: `url(${summerLand})` }}
        >
          <div className="project-overlay">
            <div className="project-kicker">BOL.COM</div>
            <h3 className="project-title">
              A Summer island in the Netherlands
            </h3>
            <a className="project-read" href="#">
             <span className="project-read-icon" />
             <span className="project-read-text">Read more</span>
            </a>
          </div>
        </div>
        <div
          className="project-tile"
          style={{ backgroundImage: `url(${bankerImg})` }}
        >
          <div className="project-overlay">
            <div className="project-kicker">KEMPEN</div>
            <h3 className="project-title">
              Not some average banking website
            </h3>
            <a className="project-read" href="#">
              <span className="project-read-icon" />
              <span className="project-read-text">Read more</span>
            </a>
          </div>
        </div>
        <div
          className="project-tile"
          style={{ backgroundImage: `url(${light})` }}
        >
          <div className="project-overlay">
            <div className="project-kicker">PHILIPS</div>
            <h3 className="project-title">
              Beautiful design meets innovative technology
            </h3>
            <a className="project-read" href="#">
              <span className="project-read-icon" />
              <span className="project-read-text">Read more</span>
            </a>
          </div>
        </div>
        <div
          className="project-tile"
          style={{ backgroundImage: `url(${image4})` }}
        >
          <div className="project-overlay">
            <div className="project-kicker">GEMEENTEMUSEUM</div>
            <h3 className="project-title">
              A 100 years of Mondriaan & De Stijl
            </h3>
            <a className="project-read" href="#">
             <span className="project-read-icon" />
             <span className="project-read-text">Read more</span>
            </a>
          </div>
        </div>
      </div>
      {/* Featured section: left full-bleed image, right stacked content cards */}
      <div className="featured">
        <div
          className="featured-left"
          style={{ backgroundImage: `url(${Rethinking})` }}
        >
          <div className="featured-left-inner">
            <div className="kicker">FLORENSIS</div>
            <h2>Rethinking the entire online ecosystem</h2>
           <a className="project-read" href="#">
             <span className="project-read-icon" />
             <span className="project-read-text">Read more</span>
            </a>
          </div>
        </div>

        <div className="featured-right">
          <article className="card">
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
          <article className="card">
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
          <article className="card">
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
      </div>
      {/* Projects grid: full-bleed 2x2 tiles like the design image */}
      <div className="projects-grid">
        <div
          className="project-tile"
          style={{ backgroundImage: `url(${globalScale})` }}
        >
          <div className="project-overlay">
            <div className="project-kicker">CHOCOMEL</div>
            <h3 className="project-title">
              A campaign for the limited edition letter packs
            </h3>
           <a className="project-read" href="#">
             <span className="project-read-icon" />
             <span className="project-read-text">Read more</span>
            </a>
          </div>
        </div>
        <div
          className="project-tile"
          style={{ backgroundImage: `url(${holiday})` }}
        >
          <div className="project-overlay">
            <div className="project-kicker">JBL</div>
            <h3 className="project-title">
              Live like a champion with Jerome Boateng
            </h3>
            <a className="project-read" href="#">
             <span className="project-read-icon" />
             <span className="project-read-text">Read more</span>
            </a>
          </div>
        </div>
      </div>
      <ScaledCardRight />
      {/* Projects grid: full-bleed 2x2 tiles like the design image */}
      <div className="projects-grid">
        <div
          className="project-tile"
          style={{ backgroundImage: `url(${letterpacks})` }}
        >
          <div className="project-overlay">
            <div className="project-kicker">CHOCOMEL</div>
            <h3 className="project-title">
              A campaign for the limited edition letter packs
            </h3>
            <a className="project-read" href="#">
             <span className="project-read-icon" />
             <span className="project-read-text">Read more</span>
            </a>
          </div>
        </div>
        <div
          className="project-tile"
          style={{ backgroundImage: `url(${JeromeBoateng})` }}
        >
          <div className="project-overlay">
            <div className="project-kicker">JBL</div>
            <h3 className="project-title">
              Live like a champion with Jerome Boateng
            </h3>
            <a className="project-read" href="#">
             <span className="project-read-icon" />
             <span className="project-read-text">Read more</span>
            </a>
          </div>
        </div>
        <div
          className="project-tile"
          style={{ backgroundImage: `url(${Zalando})` }}
        >
          <div className="project-overlay">
            <div className="project-kicker">ZALANDO</div>
            <h3 className="project-title">
              Innovative SEO and content strategy for Zalando
            </h3>
           <a className="project-read" href="#">
             <span className="project-read-icon" />
             <span className="project-read-text">Read more</span>
            </a>
          </div>
        </div>
        <div
          className="project-tile"
          style={{ backgroundImage: `url(${book})` }}
        >
          <div className="project-overlay">
            <div className="project-kicker">KONINKLIJKE BIBLIOTHEEK</div>
            <h3 className="project-title">
              The search of the most influential book ever
            </h3>
            <a className="project-read" href="#">
              <span className="project-read-icon" />
              <span className="project-read-text">Read more</span>
            </a>
          </div>
        </div>
      </div>
      <ClientQuote />
      {/* Projects grid: full-bleed 2x2 tiles like the design image */}
      <div className="projects-grid">
        <div
          className="project-tile"
          style={{ backgroundImage: `url(${Delivering})` }}
        >
          <div className="project-overlay">
            <div className="project-kicker">LIBERTY GLOBAL</div>
            <h3 className="project-title">
             Delivering complex commerce solutions
            </h3>
            <a className="project-read" href="#">
             <span className="project-read-icon" />
             <span className="project-read-text">Read more</span>
            </a>
          </div>
        </div>
        <div
          className="project-tile"
          style={{ backgroundImage: `url(${destination})` }}
        >
          <div className="project-overlay">
            <div className="project-kicker">ARLA</div>
            <h3 className="project-title">
              Swipe to find your next holiday destination
            </h3>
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
