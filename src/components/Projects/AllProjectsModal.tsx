import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './AllProjectsModal.css';

// Extended data for the elaborated cards
const ALL_PROJECTS = [
  {
    id: 1,
    title: 'AI Fire Detection System',
    tech: 'YOLOv8 • ESP32-CAM • Python',
    imageGradient: 'linear-gradient(135deg, #ff4e50, #f9d423)',
    description: 'An intelligent early warning system that uses computer vision models deployed on edge devices to detect smoke and fire in real-time, triggering immediate alerts.',
    features: [
      'Real-time inference using optimized YOLOv8 models',
      'Wireless image streaming via ESP32-CAM',
      'Automated alert generation and dashboard visualization'
    ],
    github: '#',
    demo: '#'
  },
  {
    id: 2,
    title: 'Smart RC Car Autonomous Navigator',
    tech: 'ESP32 • IoT • C++',
    imageGradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
    description: 'A custom-built RC car retrofitted with ultrasonic sensors and an ESP32 microcontroller to autonomously navigate obstacle courses and map its surroundings.',
    features: [
      'PID control loop for smooth motor steering',
      'Real-time obstacle avoidance algorithms',
      'Web-based control interface for manual override'
    ],
    github: '#',
    demo: '#'
  },
  {
    id: 3,
    title: 'Wearable ECG Monitor',
    tech: 'AD8232 • React • WebSockets',
    imageGradient: 'linear-gradient(135deg, #43e97b, #38f9d7)',
    description: 'A low-cost, open-source wearable device that captures heart electrical activity using the AD8232 sensor and streams the data to a real-time web dashboard.',
    features: [
      'Signal filtering and noise reduction in firmware',
      'Real-time charting using React and Chart.js',
      'WebSocket integration for ultra-low latency streaming'
    ],
    github: '#',
    demo: '#'
  },
  {
    id: 4,
    title: 'Quadcopter Drone Controller',
    tech: 'ESP32 • MPU6050 • PID',
    imageGradient: 'linear-gradient(135deg, #667eea, #764ba2)',
    description: 'A scratch-built flight controller for a quadcopter drone, integrating a 6-axis IMU for self-leveling and stable flight dynamics.',
    features: [
      'Custom implementation of PID stabilization loops',
      'I2C communication with MPU6050 accelerometer/gyroscope',
      'PWM generation for precise ESC and motor control'
    ],
    github: '#',
    demo: '#'
  },
];

interface AllProjectsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AllProjectsModal: React.FC<AllProjectsModalProps> = ({ isOpen, onClose }) => {
  // Prevent body scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-overlay">
          {/* Backdrop */}
          <motion.div 
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div 
            className="modal-container"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {/* Header */}
            <div className="modal-header">
              <h2 className="modal-title">All Projects</h2>
              <button className="modal-close" onClick={onClose}>
                <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            {/* Content (Scrollable list of elaborated cards) */}
            <div className="modal-content">
              <div className="elaborated-grid">
                {ALL_PROJECTS.map((project) => (
                  <div key={project.id} className="elaborated-card">
                    {/* Left: Image Placeholder */}
                    <div className="elaborated-card__image-container">
                      <div 
                        className="elaborated-card__image"
                        style={{ background: project.imageGradient }}
                      />
                    </div>

                    {/* Right: Details */}
                    <div className="elaborated-card__details">
                      <div>
                        <h3 className="elaborated-card__title">{project.title}</h3>
                        <p className="elaborated-card__tech">{project.tech}</p>
                      </div>
                      
                      <p className="elaborated-card__desc">{project.description}</p>
                      
                      <ul className="elaborated-card__features">
                        {project.features.map((feature, idx) => (
                          <li key={idx}>
                            <span className="feature-bullet">▹</span>
                            {feature}
                          </li>
                        ))}
                      </ul>

                      <div className="elaborated-card__actions">
                        <a href={project.github} className="modal-btn modal-btn--outline" target="_blank" rel="noopener noreferrer">
                          GitHub
                        </a>
                        <a href={project.demo} className="modal-btn modal-btn--primary" target="_blank" rel="noopener noreferrer">
                          Live Demo
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
