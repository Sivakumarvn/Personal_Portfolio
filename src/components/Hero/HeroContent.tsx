import "../../App.css";
import "./HeroContent.css";
import React from "react";

const SKILLS = ["React", "Python", "Embedded Systems", "IoT"];

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/Sivakumarvn",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sivakumar-mern",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:sivakumar.sm00@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/c/VinveliNokki",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
  },
];

const MANTRA = ["CODE ", "HARDWARE ", "AI"];

export const HeroContent: React.FC = () => {
  return (
    <div className="hero-content">
      {/* Greeting */}
      <p className="hero-greeting">Hi, I'm</p>

      {/* Name */}
      <h1 className="hero-name multiColorText">Sivakumar S M</h1>

      {/* Skills row */}
      <div className="hero-skills">
        {SKILLS.map((skill, i) => (
          <React.Fragment key={skill}>
            <span className="hero-skill">{skill}</span>
            {i < SKILLS.length - 1 && (
              <span className="hero-dot" aria-hidden="true">•</span>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Tagline */}
      <p className="hero-tagline">
        I build intelligent systems that connect<br />
        software with the real world.
      </p>

      {/* CTA Buttons */}
      <div className="hero-cta">
        <a href="#projects" className="hero-btn hero-btn--primary">
          View Projects <span className="hero-btn-arrow">→</span>
        </a>
        <a href="#contact" className="hero-btn hero-btn--secondary">
          Contact Me
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll-indicator">
        <div className="hero-scroll-mouse">
          <div className="hero-scroll-wheel" />
        </div>
        <span className="hero-scroll-label">Scroll to explore</span>
        <span className="hero-scroll-arrow">↓</span>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="hero-bottom-bar">
        {/* Social icons */}
        <div className="hero-socials">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label={s.label}
              title={s.label}
            >
              {s.icon}
            </a>
          ))}
        </div>

        {/* Mantra */}
        <div className="hero-mantra">
          <span className="hero-mantra-quote hero-mantra-quote--open">"</span>
          {MANTRA.map((word, i) => (
            <React.Fragment key={word}>
              <span className="hero-mantra-word">{word}</span>
              {i < MANTRA.length - 1 && (
                <span className="hero-mantra-sep">•</span>
              )}
            </React.Fragment>
          ))}
          <span className="hero-mantra-quote hero-mantra-quote--close">"</span>
        </div>
      </div>
    </div>
  );
};