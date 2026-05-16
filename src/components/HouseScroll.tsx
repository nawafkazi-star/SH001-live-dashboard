"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useSpring, useTransform, useMotionValue } from "framer-motion";

const TOTAL_FRAMES = 192;
const IMAGE_DIR = "/120%20frames%20sample%20house/";

const HouseScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastFrameRef = useRef<number>(-1);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);

  // Use a manual motion value to avoid hydration issues with useScroll({ target })
  const progressValue = useMotionValue(0);

  const smoothProgress = useSpring(progressValue, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const frameIndex = useTransform(smoothProgress, [0, 1], [0, TOTAL_FRAMES - 1]);

  // Update progress manually on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const container = containerRef.current;
      const rect = container.getBoundingClientRect();
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      
      const start = container.offsetTop;
      const height = container.offsetHeight;
      const end = start + height - viewportHeight;
      
      let p = (scrollY - start) / (end - start);
      p = Math.max(0, Math.min(1, p));
      progressValue.set(p);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial position
    
    // Also update on resize
    window.addEventListener("resize", handleScroll);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [progressValue]);

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    const preloadImages = async () => {
      const promises = Array.from({ length: TOTAL_FRAMES }).map((_, i) => {
        return new Promise((resolve) => {
          const img = new Image();
          const frameNumber = (i + 1).toString().padStart(5, '0');
          img.src = `${IMAGE_DIR}${frameNumber}.jpg`;
          img.onload = () => {
            loadedCount++;
            setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
            resolve(img);
          };
          img.onerror = () => resolve(null);
          loadedImages[i] = img;
        });
      });

      await Promise.all(promises);
      setImages(loadedImages.filter(Boolean) as HTMLImageElement[]);
      setIsLoading(false);
    };

    preloadImages();
  }, []);

  const drawFrame = (index: number) => {
    const roundedIndex = Math.round(index);
    if (roundedIndex === lastFrameRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const img = images[roundedIndex];

    if (canvas && ctx && img) {
      lastFrameRef.current = roundedIndex;
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      
      if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);
      }

      ctx.clearRect(0, 0, rect.width, rect.height);

      const imgRatio = img.width / img.height;
      const canvasRatio = rect.width / rect.height;
      let drawWidth, drawHeight, offsetX, offsetY;

      if (imgRatio > canvasRatio) {
        drawWidth = rect.width;
        drawHeight = rect.width / imgRatio;
        offsetX = 0;
        offsetY = (rect.height - drawHeight) / 2;
      } else {
        drawHeight = rect.height;
        drawWidth = rect.height * imgRatio;
        offsetX = (rect.width - drawWidth) / 2;
        offsetY = 0;
      }

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }
  };

  useEffect(() => {
    const unsubscribe = frameIndex.on("change", (latest) => {
      requestAnimationFrame(() => drawFrame(latest));
    });
    if (images.length > 0) drawFrame(frameIndex.get());
    return () => unsubscribe();
  }, [images, frameIndex]);

  const textOverlays = [
    { progress: [0, 0.15], heading: "The Horizon House.", subtext: "Form meets fluid architecture.", position: "center" },
    { progress: [0.2, 0.4], heading: "Deconstructed Luxury.", subtext: "Breaking the boundaries of structural design.", position: "left" },
    { progress: [0.5, 0.7], heading: "Layered Engineering.", subtext: "An inside look at the core, floating panels, and integrated systems.", position: "right" },
    { progress: [0.8, 1], heading: "A Unified Vision.", subtext: "Scroll up to deconstruct. Scroll down to finish.", position: "center" }
  ];

  if (isLoading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-[#0a0a0a] text-white z-50 fixed inset-0">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <h2 className="text-4xl font-light tracking-tighter mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>Analyzing Blueprints...</h2>
          <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden mb-2">
            <motion.div className="h-full bg-[#FF851B]" initial={{ width: 0 }} animate={{ width: `${loadProgress}%` }} transition={{ ease: "easeOut" }} />
          </div>
          <p className="text-white/40 text-sm font-mono">{loadProgress}% ASSEMBLED</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef} 
      className="relative h-[500vh] bg-[#0a0a0a]" 
      style={{ background: "linear-gradient(to bottom, #0a0a0a, #161210, #0a0a0a)" }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        <canvas ref={canvasRef} className="w-full h-full object-contain pointer-events-none" />
        {textOverlays.map((overlay, index) => (
           <TextOverlay 
             key={index}
             progress={progressValue}
             range={overlay.progress}
             heading={overlay.heading}
             subtext={overlay.subtext}
             position={overlay.position}
           />
        ))}
      </div>
    </div>
  );
};

interface TextOverlayProps {
  progress: any;
  range: number[];
  heading: string;
  subtext: string;
  position: string;
}

const TextOverlay = ({ progress, range, heading, subtext, position }: TextOverlayProps) => {
  const opacity = useTransform(progress, [range[0] - 0.05, range[0], range[1], range[1] + 0.05], [0, 1, 1, 0]);
  const y = useTransform(progress, [range[0] - 0.05, range[0], range[1], range[1] + 0.05], [20, 0, 0, -20]);

  const positionClasses = {
    center: "items-center text-center bottom-12 md:bottom-20 left-4 right-4",
    left: "items-start text-left left-6 md:left-12 top-[20%] md:top-1/2 md:-translate-y-1/2 max-w-[80%] md:max-w-md",
    right: "items-end text-right right-6 md:right-12 bottom-[20%] md:top-1/2 md:-translate-y-1/2 max-w-[80%] md:max-w-md",
  }[position] || "items-center text-center bottom-20 left-4 right-4";

  return (
    <motion.div style={{ opacity, y }} className={`absolute flex flex-col pointer-events-none z-20 ${positionClasses}`}>
      <h2 className="text-white text-3xl md:text-7xl font-playfair tracking-tight mb-2 md:mb-4 drop-shadow-2xl" style={{ fontFamily: 'var(--font-playfair)' }}>
        {heading}
      </h2>
      <p className="text-white/60 text-sm md:text-xl font-light tracking-wide max-w-lg">
        {subtext}
      </p>
    </motion.div>
  );
};

export default HouseScroll;
