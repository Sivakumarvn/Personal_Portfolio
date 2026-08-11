import React, { useRef, useState, useEffect } from 'react';
import { useScroll, useSpring } from 'framer-motion';
import { FRAME_COUNT, preloadImages } from '../../animations/heroAnimation';
import { HeroCanvas } from './HeroCanvas';
import { HeroContent } from './HeroContent';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    mass: 0.2,
  });

  useEffect(() => {
    preloadImages(
      FRAME_COUNT,
      (loaded) => setLoadProgress(loaded),
      (images) => {
        imagesRef.current = images;
        setIsLoaded(true);
      }
    );
  }, []);

  return (
    <div ref={containerRef} style={{ height: '400vh', position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', backgroundColor: '#000' }}>
        {!isLoaded ? (
          <div style={{ 
            height: '100%', width: '100%', display: 'flex', 
            flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontSize: '1.5rem', fontFamily: 'sans-serif' 
          }}>
            <p>Loading Assets... {Math.round((loadProgress / FRAME_COUNT) * 100)}%</p>
          </div>
        ) : (
          <>
            <HeroCanvas images={imagesRef.current} smoothProgress={smoothProgress} frameCount={FRAME_COUNT} />
            <HeroContent />
            {/* Bottom fade for seamless hero→about blend */}
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '100px',
              background: 'linear-gradient(to bottom, transparent 0%, rgba(6,6,20,0.5) 50%, #060614 100%)',
              pointerEvents: 'none',
              zIndex: 5,
            }} />
          </>
        )}
      </div>
    </div>
  );
};
