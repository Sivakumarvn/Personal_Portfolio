import React, { useEffect, useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import './About.css';

/* ── Animated Counter ── */
interface CounterProps {
  from: number;
  to: number;
  duration?: number;
}

const AnimatedCounter: React.FC<CounterProps> = ({ from, to, duration = 2 }) => {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: '-50px' });

  useEffect(() => {
    const node = nodeRef.current;
    if (inView && node) {
      const controls = animate(from, to, {
        duration,
        ease: 'easeOut',
        onUpdate(value) {
          node.textContent = Math.round(value).toString();
        },
      });
      return () => controls.stop();
    }
  }, [from, to, duration, inView]);

  return <span ref={nodeRef}>{from}</span>;
};

/* ── Stat Data ── */
const STATS = [
  {
    id: 'projects',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="about__stat-icon">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 0 0-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 0 1-2.448-2.45c.019-.104.039-.208.06-.311m-2.7-2.699a15.2 15.2 0 0 1 3.111 3.11m-3.11-3.11A15.2 15.2 0 0 1 7.15 7.152" />
      </svg>
    ),
    value: 10,
    suffix: '+',
    label: 'Projects',
  },
  {
    id: 'learning',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="about__stat-icon">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
      </svg>
    ),
    value: 2,
    suffix: '+',
    label: 'Years Learning',
  },
  {
    id: 'ideas',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="about__stat-icon">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.82 1.508-2.316a7.5 7.5 0 1 0-7.516 0c.85.496 1.508 1.333 1.508 2.316V18" />
      </svg>
    ),
    value: 100,
    suffix: '+',
    label: 'Ideas',
  },
];

/* ── Animation Variants ── */
const contentVariant = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

const statsContainerVariant = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const statCardVariant = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

/* ── Component ── */
export const About: React.FC = () => {
  return (
    <section id="about" className="about">
      {/* Background Image */}
      <div className="about__bg">
        <div className="about__bg-overlay" />
        <div className="about__bg-overlay-bottom" />
        <div className="about__bg-overlay-top" />
      </div>

      {/* Content */}
      <div className="about__container">

        {/* Text Content */}
        <motion.div
          className="about__content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={contentVariant}
        >
          <span className="about__label">About Me</span>

          <h2 className="about__title">
            Building ideas that connect software with the{' '}
            <span className="about__highlight">real world</span>.
          </h2>

          <div className="about__text-group">
            <p className="about__text">
              I'm a passionate engineer exploring the intersection of software, embedded systems, IoT and AI.
            </p>
            <p className="about__text">
              Turning imagination into real-world impact through code and creativity.
            </p>
          </div>

          <a href="#contact" className="about__btn">
            Know More About Me
            <span className="about__btn-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" width="16" height="16">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </span>
          </a>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          className="about__stats"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={statsContainerVariant}
        >
          {STATS.map((stat) => (
            <motion.div key={stat.id} className="about__stat-card" variants={statCardVariant}>
              <div className="about__stat-icon-wrapper">
                {stat.icon}
              </div>
              <div className="about__stat-info">
                <div className="about__stat-value-container">
                  <AnimatedCounter from={0} to={stat.value} duration={2.5} />
                  <span className="about__stat-suffix">{stat.suffix}</span>
                </div>
                <span className="about__stat-label">{stat.label}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
