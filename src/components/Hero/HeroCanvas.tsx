import React, { useEffect, useRef } from 'react';
import { MotionValue } from 'framer-motion';
import { getFrameIndex } from '../../animations/heroAnimation';

interface HeroCanvasProps {
  images: HTMLImageElement[];
  smoothProgress: MotionValue<number>;
  frameCount: number;
}

export const HeroCanvas: React.FC<HeroCanvasProps> = ({ images, smoothProgress, frameCount }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameId = useRef<number | null>(null);
  const lastRenderedFrame = useRef<number>(-1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      
      // Force redraw after resize
      lastRenderedFrame.current = -1;
      drawFrame(smoothProgress.get());
    };

    const drawImageCover = (ctx: CanvasRenderingContext2D, img: HTMLImageElement, canvasWidth: number, canvasHeight: number) => {
      if (!img || img.naturalWidth === 0 || img.naturalHeight === 0 || canvasWidth === 0 || canvasHeight === 0) return;

      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = canvasWidth / canvasHeight;
      
      let drawWidth, drawHeight;
      
      if (imgAspect > canvasAspect) {
        drawHeight = canvasHeight;
        drawWidth = canvasHeight * imgAspect;
      } else {
        drawWidth = canvasWidth;
        drawHeight = canvasWidth / imgAspect;
      }
      
      const x = (canvasWidth - drawWidth) / 2;
      const y = (canvasHeight - drawHeight) / 2;
      
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      ctx.drawImage(img, x, y, drawWidth, drawHeight);
    };

    const drawFrame = (progress: number) => {
      const frameIndex = getFrameIndex(progress, frameCount);
      
      const image = images[frameIndex];
      if (!image) {
        console.error("No image found for index", frameIndex);
        return;
      }

      if (frameIndex === lastRenderedFrame.current) return;
      
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        console.error("Canvas dimensions are 0");
        return;
      }
      
      if (image.naturalWidth === 0) {
        console.error("Image naturalWidth is 0! Image failed to load:", image.src);
      } else {
        console.log(`Drawing frame ${frameIndex} at size ${rect.width}x${rect.height}`);
      }

      drawImageCover(ctx, image, rect.width, rect.height);
      lastRenderedFrame.current = frameIndex;
    };

    const scheduleRender = (progress: number) => {
      if (animationFrameId.current !== null) return;
      
      animationFrameId.current = requestAnimationFrame(() => {
        animationFrameId.current = null;
        drawFrame(progress);
      });
    };

    const unsubscribe = smoothProgress.on("change", (latestProgress) => {
      scheduleRender(latestProgress);
    });

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas(); // initial setup

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      unsubscribe();
      if (animationFrameId.current !== null) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [images, smoothProgress, frameCount]);

  return (
    <canvas 
      ref={canvasRef} 
      style={{
        width: '100%',
        height: '100%',
        display: 'block'
      }}
    />
  );
};
