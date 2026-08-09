'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';

export default function SectionWrapper({ children, movies, index }: { children: React.ReactNode, movies: any[], index: number }) {
  // Start with a random index for this section to ensure variety across sections
  const [movieIndex, setMovieIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const maskImage = useMotionTemplate`radial-gradient(circle at ${mouseX}px ${mouseY}px, black 0%, transparent 600px)`;

  useEffect(() => {
    if (movies?.length) {
      setMovieIndex(Math.floor(Math.random() * movies.length));
    }
  }, [movies]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!containerRef.current) return;
      if (e.touches.length > 0) {
        const rect = containerRef.current.getBoundingClientRect();
        mouseX.set(e.touches[0].clientX - rect.left);
        mouseY.set(e.touches[0].clientY - rect.top);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchstart', handleTouchMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchstart', handleTouchMove);
    };
  }, [mouseX, mouseY]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMovieIndex(prev => (prev + 1) % (movies?.length || 1));
    }, 40000);
    return () => clearInterval(interval);
  }, [movies]);

  if (!movies || movies.length === 0) return <div className="relative">{children}</div>;
  const movie = movies[movieIndex];
  const backdrop = movie.backdrop_path ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}` : 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=2549&auto=format&fit=crop';

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden">
      {/* Background Layer (Respects section limit) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Base blurred/dark background */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30 transition-all duration-1000"
          style={{ backgroundImage: `url(${backdrop})` }}
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[10px]" />

        {/* Flashlight reveal */}
        <div className="absolute inset-0 block">
          <motion.div 
            className="absolute inset-0"
            style={{ 
              "--mask-image": maskImage,
              WebkitMaskImage: "var(--mask-image)",
              maskImage: "var(--mask-image)"
            } as any}
          >
            <div 
              className="absolute inset-0 bg-cover bg-center brightness-90 transition-all duration-1000"
              style={{ backgroundImage: `url(${backdrop})` }}
            />
            <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
          </motion.div>
        </div>

        {/* Top and Bottom Black Gradients (limites de cada sessao) */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-100" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
