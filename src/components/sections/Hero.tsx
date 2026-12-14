'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section 
      ref={containerRef}
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
    >
      {/* We removed the static background image here because the global InteractiveBackground handles it */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0 opacity-40 pointer-events-none"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
      </motion.div>

      {/* Main Content */}
      <div className="container relative z-10 mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[80vh]">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-medium tracking-wider text-gray-300 uppercase">A Nova Era do Entretenimento</span>
        </motion.div>

        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-8xl font-bold mb-6 font-outfit tracking-tighter leading-[1.1]"
          >
            Bem-vindo ao <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-red-500">
              FastPlayer!
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="text-lg md:text-2xl mb-12 text-gray-400 font-light leading-relaxed max-w-3xl mx-auto"
          >
            O melhor conteúdo de Filmes, Séries e Canais ao Vivo ao alcance de um clique. Assista a tudo no seu tempo, onde e quando quiser.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-6"
          >
            <a 
              href="https://wa.me/5511953390946?text=Ol%C3%A1%21%20Quero%20assinar%20o%20FastPlayer." 
              target="_blank"
              rel="noreferrer"
              className="relative group overflow-hidden rounded-full p-[1px]"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-primary via-red-600 to-primary rounded-full opacity-70 group-hover:opacity-100 animate-pulse-glow" />
              <div className="relative bg-black/50 backdrop-blur-xl px-10 py-4 rounded-full flex items-center gap-3 transition-all duration-300 group-hover:bg-black/20">
                <span className="text-white font-bold text-lg tracking-wide">Assinar Agora</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </a>
            
            <a 
              href="https://wa.me/5511953390946?text=Ol%C3%A1%21%20Quero%20fazer%20o%20teste%20gr%C3%A1tis%20do%20FastPlayer." 
              className="group text-gray-400 hover:text-white transition-colors flex items-center gap-2 font-medium"
            >
              <div className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center group-hover:border-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              Fazer Teste Grátis
            </a>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-[0.2em] text-gray-500 uppercase">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gray-500 to-transparent" />
      </motion.div>
    </section>
  );
}
