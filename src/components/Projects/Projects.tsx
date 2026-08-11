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

const TIMELINE = [
  { id: 1, title: 'C Programming', icon: 'C' },
  { id: 2, title: 'Embedded C', icon: 'EC' },
  { id: 3, title: 'ESP32', icon: '⚡' },
  { id: 4, title: 'Python', icon: '🐍' },
  { id: 5, title: 'AI / ML', icon: '🧠' },
  { id: 6, title: 'Computer Vision', icon: '👁️' },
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
              {TIMELINE.map((node, index) => (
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
                    {node.icon}
                  </div>
                  <span className="journey-node__title">{node.title}</span>
                </motion.div>
              ))}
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
