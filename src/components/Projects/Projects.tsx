import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AllProjectsModal } from './AllProjectsModal';
import './Projects.css';

// Placeholder data based on user's image
const PROJECTS = [
  {
    id: 1,
    title: 'AI Fire Detection',
    tech: 'YOLO • ESP32-CAM',
    imageGradient: 'linear-gradient(135deg, #ff4e50, #f9d423)',
  },
  {
    id: 2,
    title: 'Smart RC Car',
    tech: 'ESP32 • IoT',
    imageGradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
  },
  {
    id: 3,
    title: 'ECG Monitor',
    tech: 'AD8232 • Web',
    imageGradient: 'linear-gradient(135deg, #43e97b, #38f9d7)',
  },
  {
    id: 4,
    title: 'Drone Controller',
    tech: 'ESP32 • MPU6050',
    imageGradient: 'linear-gradient(135deg, #667eea, #764ba2)',
  },
];

const eCLogo = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-cpu"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M5 6a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-12a1 1 0 0 1 -1 -1l0 -12" /><path d="M9 9h6v6h-6l0 -6" /><path d="M3 10h2" /><path d="M3 14h2" /><path d="M10 3v2" /><path d="M14 3v2" /><path d="M21 10h-2" /><path d="M21 14h-2" /><path d="M14 21v-2" /><path d="M10 21v-2" /></svg>
);
const hLogo = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-html"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M13 16v-8l2 5l2 -5v8" /><path d="M1 16v-8" /><path d="M5 8v8" /><path d="M1 12h4" /><path d="M7 8h4" /><path d="M9 8v8" /><path d="M20 8v8h3" /></svg>
);
const jsLogo = () => (
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-brand-javascript"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M20 4l-2 14.5l-6 2l-6 -2l-2 -14.5l16 0" /><path d="M7.5 8h3v8l-2 -1" /><path d="M16.5 8h-2.5a.5 .5 0 0 0 -.5 .5v3a.5 .5 0 0 0 .5 .5h1.423a.5 .5 0 0 1 .495 .57l-.418 2.93l-2 .5" /></svg>
);
const rLogo = () => (
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-brand-react"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M6.306 8.711c-2.602 .723 -4.306 1.926 -4.306 3.289c0 2.21 4.477 4 10 4c.773 0 1.526 -.035 2.248 -.102" /><path d="M17.692 15.289c2.603 -.722 4.308 -1.926 4.308 -3.289c0 -2.21 -4.477 -4 -10 -4c-.773 0 -1.526 .035 -2.25 .102" /><path d="M6.305 15.287c-.676 2.615 -.485 4.693 .695 5.373c1.913 1.105 5.703 -1.877 8.464 -6.66c.387 -.67 .733 -1.339 1.036 -2" /><path d="M17.694 8.716c.677 -2.616 .487 -4.696 -.694 -5.376c-1.913 -1.105 -5.703 1.877 -8.464 6.66c-.387 .67 -.733 1.34 -1.037 2" /><path d="M12 5.424c-1.925 -1.892 -3.82 -2.766 -5 -2.084c-1.913 1.104 -1.226 5.877 1.536 10.66c.386 .67 .793 1.304 1.212 1.896" /><path d="M12 18.574c1.926 1.893 3.821 2.768 5 2.086c1.913 -1.104 1.226 -5.877 -1.536 -10.66c-.375 -.65 -.78 -1.283 -1.212 -1.897" /><path d="M11.5 12.866a1 1 0 1 0 1 -1.732a1 1 0 0 0 -1 1.732" /></svg>
);
const pyLogo = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-brand-python"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M12 9h-7a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h3" /><path d="M12 15h7a2 2 0 0 0 2 -2v-4a2 2 0 0 0 -2 -2h-3" /><path d="M8 9v-4a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v5a2 2 0 0 1 -2 2h-4a2 2 0 0 0 -2 2v5a2 2 0 0 0 2 2h4a2 2 0 0 0 2 -2v-4" /><path d="M11 6l0 .01" /><path d="M13 18l0 .01" /></svg>
);

const espLogo = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-brand-amd"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M16 16v-7c0 -.566 -.434 -1 -1 -1h-7l-5 -5h17c.566 0 1 .434 1 1v17l-5 -5" /><path d="M11.293 20.707l4.707 -4.707h-7a1 1 0 0 1 -1 -1v-7l-4.707 4.707a1 1 0 0 0 -.293 .707v6.586a1 1 0 0 0 1 1h6.586a1 1 0 0 0 .707 -.293" /></svg>
);


const TIMELINE = [
  { id: 1, title: 'HTML', icon: hLogo },
  { id: 2, title: 'JavaScript', icon: jsLogo },
  { id: 3, title: 'ReactJs', icon: rLogo },
  { id: 4, title: 'Python', icon: pyLogo },
  { id: 5, title: 'Embedded C', icon: eCLogo },
  { id: 6, title: 'ESP32', icon: espLogo },
];

const containerVariant = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export const Projects: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="projects" className="projects">
      {/* ── Animated Background (Reusing cosmic classes from Skills) ── */}
      <div className="skills__particles">
        {Array.from({ length: 20 }, (_, i) => (
          <span key={`p${i}`} className="skills__particle" />
        ))}
      </div>
      <div className="skills__stars">
        {Array.from({ length: 15 }, (_, i) => (
          <span key={`s${i}`} className="skills__star" />
        ))}
      </div>
      <div className="skills__grid-bg" />
      <div className="skills__starfield" />
      <div className="skills__meteors">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={`m${i}`} className="skills__meteor" />
        ))}
      </div>
      <div className="skills__bg-glow skills__bg-glow--left" />
      <div className="skills__bg-glow skills__bg-glow--right" />

      <div className="projects__container">

        {/* --- Featured Projects --- */}
        <div className="projects__section">
          <div className="projects__header">
            <h2 className="projects__title">Featured Projects</h2>
            <button
              className="projects__view-all"
              onClick={() => setIsModalOpen(true)}
            >
              View All →
            </button>
          </div>

          <motion.div
            className="projects__grid"
            variants={containerVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {PROJECTS.map((project) => (
              <motion.div key={project.id} className="project-card" variants={itemVariant}>
                <div
                  className="project-card__image-placeholder"
                  style={{ background: project.imageGradient }}
                />
                <div className="project-card__content">
                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__tech">{project.tech}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* --- Divider --- */}
        <div className="projects__divider" />

        {/* --- Learning Journey --- */}
        <div className="projects__section">
          <div className="projects__header">
            <h2 className="projects__title">Learning Journey</h2>
          </div>

          <div className="learning-journey">
            {/* The glowing path line */}
            <div className="learning-journey__path" />

            <motion.div
              className="learning-journey__nodes"
              variants={containerVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
            >
              {TIMELINE.map((node, index) => {
                const Icon = node.icon;
                return (
                  <motion.div
                    key={node.id}
                    className="journey-node"
                    variants={itemVariant}
                    style={{
                      // Stagger the vertical position slightly to create a wave effect
                      transform: `translateY(${index % 2 === 0 ? '-15px' : '15px'})`
                    }}
                  >
                    <div className="journey-node__icon">
                      <Icon />
                    </div>
                    <span className="journey-node__title">{node.title}</span>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </div>
      </div>

      <AllProjectsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};
