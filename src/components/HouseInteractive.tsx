"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, useSpring, useTransform, useMotionValue, AnimatePresence } from "framer-motion";

const TOTAL_FRAMES = 192;
const IMAGE_DIR = "/120%20frames%20sample%20house/";

const HouseInteractive = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastFrameRef = useRef<number>(-1);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Manual motion value for horizontal interaction
  const interactionValue = useMotionValue(0.5); // Start at middle frame

  const smoothInteraction = useSpring(interactionValue, {
    stiffness: 60,
    damping: 25,
    restDelta: 0.001
  });

  const frameIndex = useTransform(smoothInteraction, [0, 1], [0, TOTAL_FRAMES - 1]);

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || ('ontouchstart' in window));
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Mouse Move Interaction
  const handleMouseMove = useCallback((e: React.MouseEvent | MouseEvent) => {
    if (isMobile) return;
    const { clientX } = e;
    const { innerWidth } = window;
    interactionValue.set(clientX / innerWidth);
  }, [isMobile, interactionValue]);

  // Touch Interaction
  const touchStartRef = useRef(0);
  const progressAtStartRef = useRef(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = e.touches[0].clientX;
    progressAtStartRef.current = interactionValue.get();
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const touchCurrent = e.touches[0].clientX;
    const delta = touchCurrent - touchStartRef.current;
    const { innerWidth } = window;
    // Sensitive swipe: move through frames based on swipe distance
    const sensitivity = 1.5; 
    const newProgress = progressAtStartRef.current + (delta / innerWidth) * sensitivity;
    interactionValue.set(Math.max(0, Math.min(1, newProgress)));
  };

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

  useEffect(() => {
    const handleResize = () => drawFrame(frameIndex.get());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images, frameIndex]);

  // Global mouse listener for smoother tracking
  useEffect(() => {
    if (!isMobile) {
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }
  }, [isMobile, handleMouseMove]);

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
      className="relative w-full h-[80vh] md:h-screen bg-[#0a0a0a] overflow-hidden cursor-ew-resize"
      style={{ background: "linear-gradient(to bottom, #0a0a0a, #161210, #0a0a0a)" }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <canvas ref={canvasRef} className="w-full h-full object-contain" />
        
        {/* Interaction Hint */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 md:bottom-20 left-0 right-0 text-center"
        >
          <p className="text-white/40 text-xs md:text-sm tracking-[0.2em] uppercase font-light">
            {isMobile 
              ? "Swipe left or right to explore the architecture" 
              : "Move your cursor left and right to explore the architecture"}
          </p>
        </motion.div>

        {/* Dynamic Text Overlay (Simpler for interactive mode) */}
        <div className="absolute top-12 left-12">
          <h2 className="text-white/90 text-2xl md:text-4xl font-playfair tracking-tight mb-1" style={{ fontFamily: 'var(--font-playfair)' }}>
            The Horizon House.
          </h2>
          <p className="text-white/40 text-xs md:text-sm font-light tracking-widest uppercase">
            Interactive Layered Engineering
          </p>
        </div>
      </div>
    </div>
  );
};

export default HouseInteractive;
