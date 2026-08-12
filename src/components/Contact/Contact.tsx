import React from 'react';
import { motion } from 'framer-motion';
import './Contact.css';

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GitHubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const YouTubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="contact">
      <div className="contact__container">
        
        {/* Left Side: Connect & Links */}
        <motion.div 
          className="contact__left"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="contact__title">Let's Connect</h2>
          <p className="contact__subtitle">
            Have a project, idea or just want to say hi?<br />
            Feel free to reach out!
          </p>
          
          <div className="contact__socials">
            <a href="#" aria-label="Email" className="contact__social-link">
              <MailIcon />
            </a>
            <a href="https://www.linkedin.com/in/sivakumar-mern" aria-label="LinkedIn" className="contact__social-link contact__social-link--linkedin">
              <LinkedInIcon />
            </a>
            <a href="https://github.com/Sivakumarvn" aria-label="GitHub" className="contact__social-link contact__social-link--github">
              <GitHubIcon />
            </a>
            <a href="https://www.youtube.com/c/VinveliNokki" aria-label="YouTube" className="contact__social-link contact__social-link--youtube">
              <YouTubeIcon />
            </a>
          </div>

          <a href="#" className="contact__resume-btn">
            Download Resume
            <span className="contact__resume-arrow">→</span>
          </a>
        </motion.div>

        {/* Right Side: Handwritten Note */}
        <motion.div 
          className="contact__right"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="contact__note">
            <p>Keep Learning</p>
            <p>Keep Building</p>
            <p>See you in the next project !</p>
            
            <div className="contact__signature-block">
              <span className="contact__signature-name">- Siva Kumar</span>
              {/* Optional: Add an SVG scribble or small icon next to name if needed */}
              <svg className="contact__scribble" viewBox="0 0 100 50" width="40" height="20">
                 <path d="M10,25 Q30,5 50,25 T90,25" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                 <path d="M40,15 L60,35 M60,15 L40,35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
