import React, { useState, useEffect } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navItems = [
    "HOME",
    "WORK",
    "CULTURE",
    "SERVICES",
    "PARTNERS",
    "STORIES",
    "CAREERS",
    "EVENTS",
    "CONTACT",
  ];

  const locations = [
    { name: "GLOBAL", active: false },
    { name: "NEDERLAND", active: true }, // The active one has the arrow
    { name: "UNITED STATES", active: false },
    { name: "IRELAND", active: false },
    { name: "UNITED KINGDOM", active: false },
    { name: "DEUTSCHLAND", active: false },
    { name: "SCHWEIZ", active: false },
  ];

  return (
    <>
      <header className={`site-header ${isOpen ? "hidden" : ""}`}>
        <div className="header-inner">
          <div className="site-logo">
            DEPT<span className="dot">.</span>
          </div>

          <nav className="main-nav">
            <a href="#work">WORK</a>
            <a href="#culture">CULTURE</a>
            <a href="#services">SERVICES</a>
            <a href="#insights">INSIGHTS</a>
            <a href="#careers">CAREERS</a>
            <a href="#contact">CONTACT</a>
          </nav>

          <button className="menu-trigger" onClick={toggleMenu}>
            <span className="trigger-dot"></span>
            <span className="trigger-dot"></span>
            <span className="trigger-dot"></span>
          </button>
        </div>
      </header>

      {/* --- FULL SCREEN OVERLAY --- */}
      <div className={`menu-overlay ${isOpen ? "open" : ""}`}>
        {/* Overlay Top Bar */}
        <div className="overlay-top">
          <div className="site-logo">
            DEPT<span className="dot">.</span>
          </div>
          <button className="close-btn" onClick={toggleMenu}>
            ✕
          </button>
        </div>

        <div className="menu-content-grid">
          {/* Left Column: Locations */}
          <div className="locations-col">
            <span className="col-label">Landen</span>
            <ul className="location-list">
              {locations.map((loc, i) => (
                <li key={i} className={loc.active ? "active" : ""}>
                  {loc.active && <span className="arrow">▶</span>} {loc.name}
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Main Navigation */}
          <nav className="main-links-col">
            {navItems.map((item, index) => (
              <div
                key={item}
                className="nav-item-wrapper"
                style={{ "--delay": `${index * 0.05}s` } as React.CSSProperties} // Stagger delay
              >
                <div className="nav-line"></div>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="big-link"
                  onClick={toggleMenu}
                >
                  <span className="link-arrow">▶</span>
                  {item}
                </a>
              </div>
            ))}
            {/* Final bottom line */}
            <div className="nav-line final"></div>
          </nav>
        </div>
      </div>
    </>
  );
}
