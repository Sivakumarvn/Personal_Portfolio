import React from 'react';
import { motion } from 'framer-motion';
import './Skills.css';

/* ── Skill Data ── */
const SKILLS = [
  {
    name: 'Python',
    level: 4,
    color: '#08f500',
    icon: (
      <svg viewBox="0 0 256 255" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pyA" x1="12.96%" y1="12.07%" x2="79.64%" y2="78.8%">
            <stop offset="0%" stopColor="#387EB8"/>
            <stop offset="100%" stopColor="#366994"/>
          </linearGradient>
          <linearGradient id="pyB" x1="19.13%" y1="20.58%" x2="90.43%" y2="88.01%">
            <stop offset="0%" stopColor="#FFE052"/>
            <stop offset="100%" stopColor="#FFC331"/>
          </linearGradient>
        </defs>
        <path d="M126.916.072c-64.832 0-60.784 28.115-60.784 28.115l.072 29.128h61.868v8.745H41.631S.145 61.355.145 126.77c0 65.417 36.21 63.097 36.21 63.097h21.61v-30.356s-1.165-36.21 35.632-36.21h61.362s34.475.557 34.475-33.319V33.97S194.67.072 126.916.072zM92.802 19.66a11.12 11.12 0 0 1 11.13 11.13 11.12 11.12 0 0 1-11.13 11.13 11.12 11.12 0 0 1-11.13-11.13 11.12 11.12 0 0 1 11.13-11.13z" fill="url(#pyA)"/>
        <path d="M128.757 254.126c64.832 0 60.784-28.115 60.784-28.115l-.072-29.127H127.6v-8.745h86.441s41.486 4.705 41.486-60.712c0-65.416-36.21-63.096-36.21-63.096h-21.61v30.355s1.165 36.21-35.632 36.21h-61.362s-34.475-.557-34.475 33.32v56.013s-5.235 33.897 62.518 33.897zm34.114-19.586a11.12 11.12 0 0 1-11.13-11.13 11.12 11.12 0 0 1 11.13-11.131 11.12 11.12 0 0 1 11.13 11.13 11.12 11.12 0 0 1-11.13 11.13z" fill="url(#pyB)"/>
      </svg>
    ),
  },
  {
    name: 'ESP32',
    level: 4,
    color: '#08f500',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="5" y="5" width="14" height="14" rx="2" stroke="#E7352C" strokeWidth="1.5"/>
        <rect x="8" y="8" width="8" height="8" rx="1" fill="#E7352C" opacity="0.2"/>
        <circle cx="12" cy="12" r="2" fill="#E7352C"/>
        <line x1="3" y1="8" x2="5" y2="8" stroke="#E7352C" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="3" y1="12" x2="5" y2="12" stroke="#E7352C" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="3" y1="16" x2="5" y2="16" stroke="#E7352C" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="19" y1="8" x2="21" y2="8" stroke="#E7352C" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="19" y1="12" x2="21" y2="12" stroke="#E7352C" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="19" y1="16" x2="21" y2="16" stroke="#E7352C" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="8" y1="3" x2="8" y2="5" stroke="#E7352C" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="12" y1="3" x2="12" y2="5" stroke="#E7352C" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="16" y1="3" x2="16" y2="5" stroke="#E7352C" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="8" y1="19" x2="8" y2="21" stroke="#E7352C" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="12" y1="19" x2="12" y2="21" stroke="#E7352C" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="16" y1="19" x2="16" y2="21" stroke="#E7352C" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: 'C / C++',
    level: 2,
    color: '#ff5100',
    icon: (
      <svg viewBox="0 0 256 288" xmlns="http://www.w3.org/2000/svg">
        <path d="M255.569 84.452c-.002-4.83-1.035-9.098-3.124-12.76-2.052-3.602-5.125-6.622-9.247-9.008l-102.79-59.327C137.818 1.485 134.73.208 131.661.06c-3.082-.149-6.166.574-9.287 2.18L19.587 61.69C11.27 66.467 5.948 74.37 5.948 84.472l.013 119.14c0 4.836 1.037 9.116 3.133 12.784 2.053 3.61 5.133 6.636 9.263 9.03l102.791 59.327c2.59 1.872 5.678 3.15 8.747 3.297 3.082.149 6.166-.574 9.287-2.18l102.787-59.505c8.318-4.776 13.639-12.681 13.639-22.781l-.04-119.132z" fill="#659AD2"/>
        <path d="M128.182 143.241L19.6 206.412c2.053 3.61 5.133 6.636 9.263 9.03l102.791 59.327c2.59 1.872 5.678 3.15 8.747 3.297 3.082.149 6.166-.574 9.287-2.18l102.787-59.505c4.122-2.386 7.195-5.406 9.247-9.008 2.089-3.662 3.122-7.928 3.124-12.76l.04-51.332-136.704 0z" fill="#00599C"/>
        <path d="M128.182 143.241l-108.58 63.171c2.053 3.61 5.133 6.636 9.263 9.03l99.317 57.327v-129.528z" fill="#004482"/>
        <ellipse cx="128.394" cy="143.673" rx="50.912" ry="50.456" fill="#fff"/>
        <ellipse cx="128.394" cy="143.673" rx="37.5" ry="37.164" fill="#00599C"/>
        <path d="M186.95 143.674l11.086 0 0-11.086 7.389 0 0 11.086 11.087 0 0 7.389-11.087 0 0 11.087-7.389 0 0-11.087-11.086 0zM220.088 143.674l11.087 0 0-11.086 7.389 0 0 11.086 11.086 0 0 7.389-11.086 0 0 11.087-7.389 0 0-11.087-11.087 0z" fill="#fff"/>
      </svg>
    ),
  },
  {
    name: 'Arduino',
    level: 3,
    color: '#ff9900',
    icon: (
      <svg viewBox="0 0 256 230" xmlns="http://www.w3.org/2000/svg">
        <path d="M189.49 29.563c-29.782 0-56.088 15.337-71.49 38.57C102.598 44.9 76.293 29.563 46.51 29.563 20.832 29.563 0 50.132 0 75.485v79.03c0 25.354 20.832 45.922 46.51 45.922 29.782 0 56.088-15.338 71.49-38.57 15.402 23.232 41.708 38.57 71.49 38.57 25.678 0 46.51-20.568 46.51-45.922v-79.03c0-25.353-20.832-45.922-46.51-45.922zM80.054 133.36H36.422v-16.553h43.632v-18.84H36.422V81.414h43.632V64.86H27.16c3.96-12.576 15.79-21.748 29.35-21.748 24.45 0 47.39 16.193 57.56 38.266v60.843c-10.17 22.074-33.11 38.266-57.56 38.266-13.56 0-25.39-9.172-29.35-21.748h52.894v-25.38zm148.786 21.155c0 17.23-13.278 31.237-29.35 31.237-24.45 0-47.39-16.193-57.56-38.266V86.643c10.17-22.073 33.11-38.266 57.56-38.266 16.072 0 29.35 14.006 29.35 31.237v74.9zM194.1 98.36h-18.84v18.247h-18.84v16.553h18.84v18.84h18.84v-18.84h18.84V116.607h-18.84V98.36z" fill="#00979D"/>
      </svg>
    ),
  },
  {
    name: 'React',
    level: 4,
    color: '#08f500',
    icon: (
      <svg viewBox="0 0 256 228" xmlns="http://www.w3.org/2000/svg">
        <path d="M210.483 73.824a171.49 171.49 0 0 0-8.24-2.597c.465-1.9.893-3.777 1.273-5.621 6.238-30.281 2.16-54.676-11.769-62.708-13.355-7.7-35.196.329-57.254 19.526a171.23 171.23 0 0 0-6.375 5.848 155.866 155.866 0 0 0-4.241-3.917C100.759 3.829 77.587-4.822 63.673 3.233 50.33 10.957 46.379 33.89 51.986 62.588a170.974 170.974 0 0 0 1.892 8.48c-3.28.932-6.445 1.924-9.474 2.98C17.309 83.498 0 98.307 0 113.668c0 15.865 18.582 31.778 46.812 41.427a145.52 145.52 0 0 0 6.921 2.165 167.467 167.467 0 0 0-2.01 9.138c-5.354 28.2-1.173 50.591 12.134 58.266 13.744 7.926 36.812-.22 59.273-19.855a145.567 145.567 0 0 0 5.342-4.923 168.064 168.064 0 0 0 6.92 6.314c21.758 18.722 43.246 26.282 56.54 18.586 13.731-7.949 18.194-32.003 12.4-61.268a145.016 145.016 0 0 0-1.535-6.842c1.62-.48 3.21-.99 4.76-1.53 29.151-10.08 48.443-25.958 48.443-42.007C256 98.857 237.196 83.573 210.483 73.824z" fill="#61DAFB"/>
        <circle cx="128" cy="113.634" r="20.33" fill="#282C34"/>
      </svg>
    ),
  },
  {
    name: 'FastAPI',
    level: 3,
    color: '#ff9900',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="11" stroke="#009688" strokeWidth="1"/>
        <path d="M12.001 2C6.478 2 2 6.477 2 12c0 5.522 4.478 10 10.001 10C17.524 22 22 17.522 22 12S17.524 2 12.001 2z" fill="#009688"/>
        <path d="M13.1 6L9.5 12.6h3.1L11 18l6.2-7.8h-3.4L15.6 6H13.1z" fill="#fff"/>
      </svg>
    ),
  },
  {
    name: 'Git',
    level: 4,
    color: '#08f500',
    icon: (
      <svg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
        <path d="M251.17 116.6L139.4 4.82a16.49 16.49 0 0 0-23.31 0l-23.21 23.2 29.44 29.45a19.57 19.57 0 0 1 24.8 24.96l28.37 28.38a19.61 19.61 0 1 1-11.75 11.06L137.28 95.4v69.64a19.62 19.62 0 1 1-16.13-1.39V94.2a19.61 19.61 0 0 1-10.65-25.73L81.46 39.44 4.83 116.08a16.49 16.49 0 0 0 0 23.31L116.6 251.17a16.49 16.49 0 0 0 23.32 0l111.25-111.25a16.5 16.5 0 0 0 0-23.32" fill="#F05032"/>
      </svg>
    ),
  },
  {
    name: 'KiCad',
    level: 3,
    color: '#ff9900',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="56" height="56" rx="8" fill="#314CB0" opacity="0.15"/>
        <text x="32" y="40" textAnchor="middle" fontFamily="'Inter', sans-serif" fontWeight="800" fontSize="22" fill="#314CB0">Ki</text>
      </svg>
    ),
  },
];

/* ── Animation Variants ── */
const containerVariant = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

/* ── Skill Level Dots ── */
const SkillDots: React.FC<{ level: number; color: string }> = ({ level, color }) => (
  <div className="skills__dots">
    {[1, 2, 3, 4, 5].map((dot) => (
      <span
        key={dot}
        className={`skills__dot ${dot <= level ? 'skills__dot--filled' : ''}`}
        style={dot <= level ? { backgroundColor: color, boxShadow: `0 0 6px ${color}55` } : {}}
      />
    ))}
  </div>
);

/* ── Component ── */
export const Skills: React.FC = () => {
  return (
    <section id="skills" className="skills">
      {/* ── Animated Background ── */}

      {/* Floating particles */}
      <div className="skills__particles">
        {Array.from({ length: 20 }, (_, i) => (
          <span key={`p${i}`} className="skills__particle" />
        ))}
      </div>

      {/* Twinkling stars */}
      <div className="skills__stars">
        {Array.from({ length: 15 }, (_, i) => (
          <span key={`s${i}`} className="skills__star" />
        ))}
      </div>

      {/* Subtle grid pattern */}
      <div className="skills__grid-bg" />

      {/* Dense star field */}
      <div className="skills__starfield" />

      {/* Shooting meteors */}
      <div className="skills__meteors">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={`m${i}`} className="skills__meteor" />
        ))}
      </div>

      {/* Drifting gradient orbs */}
      <div className="skills__bg-glow skills__bg-glow--left" />
      <div className="skills__bg-glow skills__bg-glow--right" />

      <div className="skills__container">
        {/* Header */}
        <motion.div
          className="skills__header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span className="skills__label">My Skills</span>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="skills__grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={containerVariant}
        >
          {SKILLS.map((skill) => (
            <motion.div
              key={skill.name}
              className="skills__card"
              variants={cardVariant}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
            >
              <div className="skills__icon" style={{ color: skill.color }}>
                {skill.icon}
              </div>
              <span className="skills__name">{skill.name}</span>
              <SkillDots level={skill.level} color={skill.color} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
