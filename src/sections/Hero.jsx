import React, { useState} from "react";
import "./Hero.css";

export default function Hero() {
  const [pointer, setPointer] = useState({
    x: 50,
    y: 50,
    active: false,
  });

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    setPointer({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setPointer((prev) => ({ ...prev, active: false }));
  };

  const revealStyle = {
    "--mouse-x": `${pointer.x}%`,
    "--mouse-y": `${pointer.y}%`,
  };

  return (
    <section className="hero" id="home">
      <div className="hero__content">
        <div className="hero__eyebrow">
        </div>

        <h1 className="hero__title">
          Hello World!
          <br />
          I'm Uttkarsh<span className="hero__period">.</span>
        </h1>

        <p className="hero__role">
          Developer <span>·</span> Creative Coder <span>·</span> Problem Solver
        </p>

        <p className="hero__description">
            Building and learning things
            <br/>that intrests me and
            <br/>make me learning something new 
        </p>

        <div className="hero__actions">
          <a href="#work" className="hero__button hero__button--primary">
            View Projects <span>↗</span>
          </a>

          <a href="#contact" className="hero__button hero__button--secondary">
            Let's Connect <span>↗</span>
          </a>
        </div>

        <div className="hero__socials">
          <a
            href="https://github.com/UTT-THE-CODER"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          <span> / </span>
          <a href="mailto:lawaniauttkarsh@gmail.com">
            Email ↗
          </a>
        </div>
      </div>

      <div className="hero__visual">
        <div className="hero__image-label">
          <span className="hero__status-dot" />
          A LITTLE BIT OF ME
        </div>

        <div
          className={`portrait-frame ${pointer.active ? "portrait-frame--active" : ""}`}
          style={revealStyle}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <div className="portrait-frame__dots" />

          <div className="portrait-frame__portrait">
            <img
              className="portrait-image portrait-image--gray"
              src="/images/profile.jpg"
              alt="Portrait"
              draggable="false"
            />

            <img
              className="portrait-image portrait-image--color"
              src="/images/profile.jpg"
              alt=""
              aria-hidden="true"
              draggable="false"
            />
          </div>

          <span className="portrait-frame__corner portrait-frame__corner--tl" />
          <span className="portrait-frame__corner portrait-frame__corner--tr" />
          <span className="portrait-frame__corner portrait-frame__corner--bl" />
          <span className="portrait-frame__corner portrait-frame__corner--br" />
        </div>

        <p className="hero__image-hint">
          MOVE YOUR CURSOR TO REVEAL COLOUR <span>✳</span>
        </p>
      </div>

      <div className="hero__bottom">
        <span>SCROLL TO EXPLORE</span>
        <span className="hero__scroll-line" />
        <span>01 / 05</span>
      </div>
    </section>
  );
}
