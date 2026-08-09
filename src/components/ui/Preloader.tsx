'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showSkip, setShowSkip] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Hide the scrollbar while loading
    document.body.style.overflow = 'hidden';
    
    // In case the video fails to load or auto-play is blocked, we set a fallback timeout
    const fallbackTimeout = setTimeout(() => {
      handleVideoEnd();
    }, 12000); // 12 seconds fallback for safety

    const skipTimeout = setTimeout(() => {
      setShowSkip(true);
    }, 2500);

    return () => {
      clearTimeout(fallbackTimeout);
      clearTimeout(skipTimeout);
      document.body.style.overflow = '';
    };
  }, []);

  const handleVideoEnd = () => {
    setIsVisible(false);
    document.body.style.overflow = '';
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const { currentTime, duration } = videoRef.current;
    
    let p = 0;
    
    if (currentTime < 2.0) {
      // De 0 a 2.0s, carrega até 20%
      p = (currentTime / 2.0) * 20;
    } else if (currentTime < 6.7) {
      // De 2.0s até 6.7s, fica parado no 20%
      p = 20;
    } else if (currentTime < 8.3) {
      // Aos 6.7s vai direto para 78% e para
      p = 78;
    } else if (duration > 0 && duration - currentTime < 0.4) {
      // Bem no finalzinho, vai para 100%
      p = 100;
    } else {
      // Aos 8.3s vai direto para 89% e fica lá até o fim
      p = 89;
    }
    
    setProgress(Math.min(100, Math.max(0, p)));
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] bg-black flex flex-col"
        >
          {/* Espaço flexível superior para centralizar verticalmente em telas altas */}
          <div className="flex-1 relative">
            {/* Botão de Pular */}
            <AnimatePresence>
              {showSkip && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={handleVideoEnd}
                  className="absolute top-8 right-8 z-[110] text-white/50 hover:text-white bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full backdrop-blur-md text-sm font-medium transition-all"
                >
                  Pular Abertura
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {/* Container do Vídeo */}
          <div className="relative w-full flex justify-center bg-black">
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className="w-full h-auto max-h-[70vh] md:max-h-[80vh] object-contain object-bottom"
              onEnded={handleVideoEnd}
              onError={handleVideoEnd}
              onTimeUpdate={handleTimeUpdate}
            >
              <source src="/abertura.mp4" type="video/mp4" />
            </video>
            
            {/* Gradiente puxando o chão para o preto, mais curto conforme solicitado */}
            <div className="absolute inset-x-0 bottom-0 h-[15%] bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none" />
          </div>
          
          {/* Área totalmente separada (fora do vídeo) para a barra de carregamento */}
          <div className="w-full flex-1 bg-black flex flex-col items-center justify-start pt-8 px-6 pb-12 min-h-[150px]">
             {/* Barra de Carregamento Estilosa */}
             <div className="w-full max-w-3xl mx-auto flex flex-col items-center pointer-events-none">
               <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm relative border border-white/5 shadow-2xl">
                 <div 
                   className="absolute top-0 left-0 h-full bg-primary transition-all duration-300 ease-out shadow-[0_0_20px_rgba(229,9,20,0.9)]"
                   style={{ width: `${progress}%` }}
                 />
               </div>
               <div className="mt-4 flex w-full justify-between items-center text-[10px] md:text-xs font-bold tracking-[0.2em] text-white/40 uppercase">
                 <span>Iniciando FastPlayer Premium</span>
                 <span className="text-white/60">{Math.round(progress)}%</span>
               </div>
             </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
