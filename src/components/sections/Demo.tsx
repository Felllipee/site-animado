'use client';

import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const movieData = [
  { title: "Duna: Parte Dois", isNew: true, image: "https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg" },
  { title: "Oppenheimer", isNew: false, image: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg" },
  { title: "Barbie", isNew: false, image: "https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg" },
  { title: "Missão: Impossível - Acerto de Contas", isNew: false, image: "https://media.themoviedb.org/t/p/w220_and_h330_face/ho5fAiKsG9EVT8hvPjpLmePNo9B.jpg" },
  { title: "Guardiões da Galáxia Vol. 3", isNew: false, image: "https://image.tmdb.org/t/p/w500/4yycSPnchdNAZirGkmCYQwTd3cr.jpg" },
  { title: "Homem-Aranha: Através do Aranhaverso", isNew: false, image: "https://image.tmdb.org/t/p/w500/4CwKj1fw33BXYzxvrpM3GlAhK4L.jpg" },
  { title: "Aquaman e o Reino Perdido", isNew: true, image: "https://image.tmdb.org/t/p/w500/7lTnXOy0iNtBAdRP3TZvaKJ77F6.jpg" },
  { title: "Wonka", isNew: true, image: "https://image.tmdb.org/t/p/w500/qhb1qOilapbapxWQn9jtRCMwXJF.jpg" },
];

const seriesData = [
  { title: "The Last of Us", isNew: true, image: "https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg" },
  { title: "Stranger Things", isNew: false, image: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg" },
  { title: "House of the Dragon", isNew: true, image: "https://image.tmdb.org/t/p/w500/z2yahl2uefxDCl0nogcRBstwruJ.jpg" },
  { title: "The Mandalorian", isNew: false, image: "https://image.tmdb.org/t/p/w500/eU1i6eHXlzMOlEq0ku1Rzq7Y4wA.jpg" },
  { title: "The Witcher", isNew: false, image: "https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg" },
  { title: "WandaVision", isNew: false, image: "https://image.tmdb.org/t/p/w500/glKDfE6btIRcVB5zrjspRIs4r52.jpg" },
  { title: "The Boys", isNew: true, image: "https://image.tmdb.org/t/p/w500/stTEycfG9928HYGEISBFaG1ngjM.jpg" },
  { title: "Loki", isNew: false, image: "https://image.tmdb.org/t/p/w500/kEl2t3OhXc3Zb9FBh1AuYzRTgZp.jpg" },
];

function VideoPlayer({ title, subtitle, poster, src, badge }: { title: string, subtitle: string, poster: string, src: string, badge?: string }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="relative aspect-video bg-gray-900 rounded-2xl overflow-hidden group border border-white/10 shadow-2xl">
      {badge && (
        <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full z-20 flex items-center gap-2">
          <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
          {badge}
        </div>
      )}
      <video 
        ref={videoRef}
        className="w-full h-full object-cover"
        poster={poster}
        preload="none"
        onEnded={() => setIsPlaying(false)}
        onPause={() => setIsPlaying(false)}
      >
        <source src={src} type="video/mp4" />
      </video>
      
      <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-300 flex flex-col justify-end p-6 ${isPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'}`}>
        <h3 className="text-2xl font-bold font-outfit">{title}</h3>
        <p className="text-gray-300 mt-1">{subtitle}</p>
      </div>

      <button 
        onClick={togglePlay}
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-primary/90 hover:bg-primary rounded-full flex items-center justify-center text-white transition-all duration-300 z-10 hover:scale-110 ${isPlaying ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 ml-1" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
        </svg>
      </button>
    </div>
  );
}

function Carousel({ title, data }: { title: string, data: any[] }) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    let animationFrameId: number;
    let lastTime = 0;
    let accumulatedScroll = 0;
    
    const autoScroll = (time: number) => {
      if (carouselRef.current && !isHovered) {
        if (!lastTime) lastTime = time;
        const deltaTime = time - lastTime;
        
        // Speed in pixels per millisecond (approx 20 pixels per second - muito mais lento)
        const speed = 20 / 1000; 
        accumulatedScroll += deltaTime * speed;
        
        if (accumulatedScroll >= 1) {
          const pixelsToScroll = Math.floor(accumulatedScroll);
          carouselRef.current.scrollLeft += pixelsToScroll;
          accumulatedScroll -= pixelsToScroll;
          
          // Infinite loop: when we reach the duplicated second half, jump back to start
          if (carouselRef.current.scrollLeft >= carouselRef.current.scrollWidth / 2) {
            carouselRef.current.scrollLeft = 0;
          }
        }
        lastTime = time;
      } else {
        lastTime = 0;
      }
      animationFrameId = requestAnimationFrame(autoScroll);
    };

    animationFrameId = requestAnimationFrame(autoScroll);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isHovered]);

  const scroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const { scrollLeft, clientWidth } = carouselRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      carouselRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div 
      className="mb-16"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setIsHovered(false)}
    >
      <div className="flex justify-between items-center mb-8 px-4">
        <h3 className="text-2xl font-bold font-outfit">{title}</h3>
        <div className="flex space-x-2">
          <button onClick={() => scroll('left')} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all text-white">
            &larr;
          </button>
          <button onClick={() => scroll('right')} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all text-white">
            &rarr;
          </button>
        </div>
      </div>
      <div 
        ref={carouselRef}
        className="flex gap-4 overflow-x-auto px-4 pb-8 hide-scrollbar"
        style={{ scrollbarWidth: 'none' }}
      >
        {/* Quadruple the data for seamless infinite scroll feeling */}
        {[...data, ...data, ...data, ...data].map((item, index) => {
          const imageSrc = item.poster_path ? `https://image.tmdb.org/t/p/original${item.poster_path}` : item.image;
          const displayTitle = item.title || item.name;
          return (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: (index % data.length) * 0.1 }}
            className="snap-start shrink-0 w-[220px] aspect-[2/3] relative rounded-xl overflow-hidden group border border-white/5 hover:border-white/20"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={imageSrc} 
              alt={displayTitle} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
              <h4 className="font-bold text-white text-sm">{displayTitle}</h4>
            </div>
            {item.isNew && (
              <div className="absolute top-2 left-2 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg">
                NOVO
              </div>
            )}
          </motion.div>
        )})}
      </div>
    </div>
  );
}

export default function Demo({ movies = [], series = [] }: { movies?: any[], series?: any[] }) {
  const displayMovies = movies.length > 0 ? movies : movieData;
  const displaySeries = series.length > 0 ? series : seriesData;

  return (
    <section id="demo" className="py-24 bg-transparent relative z-10">
      <div className="container mx-auto">
        <div className="text-center mb-16 px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4 font-outfit"
          >
            Conteúdo <span className="text-primary">Premium</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Assista a filmes, séries e TV ao vivo com qualidade excepcional.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <VideoPlayer 
              title="TV ao Vivo"
              subtitle="500 canais disponíveis"
              badge="AO VIVO"
              poster="https://image.tmdb.org/t/p/original/9GvhICFMiRQA82vS6ydkXxeEkrd.jpg"
              src="https://www.dropbox.com/scl/fi/1kgn4fetsj0kqpc5bi42t/MELHORES-MOMENTOS-FURIA-5-2-X-1-5-DENDELE-FC-FINAL-DA-KINGS-LEAGUE-BRASIL.mp4?rlkey=8coh5xopubvz965o7cbvx5izm&raw=1"
            />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <VideoPlayer 
              title="Filmes"
              subtitle="Mais de 10.000 títulos"
              poster="https://image.tmdb.org/t/p/original/8RKiZOlULXdCQAuIJxs1MId3BgB.jpg"
              src="https://www.dropbox.com/scl/fi/a99xzf8bq7phc0bbtjjjk/Superman-l-Trailer-Dublado.mp4?rlkey=py6eh9d36qguwyzcwqru8oynh&st=txfuyud4&dl=1"
            />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <VideoPlayer 
              title="Séries"
              subtitle="Mais de 3.500 séries completas"
              poster="https://image.tmdb.org/t/p/original/ooBGRQBdbGzBxAVfExiO8r7kloA.jpg"
              src="https://www.dropbox.com/scl/fi/jx9vhwlvncjv0ephuwtso/The-Big-Bang-Theory-12x24-Cena-Final-Parte-1-Discurso-Do-Pr-mio-Nobel-Do-Sheldon-Dublado-HD.mp4?rlkey=xfv9vdz1ip1gupsvfrpexg6ea&raw=1"
            />
          </motion.div>
        </div>

        <Carousel title="Filmes em Destaque" data={displayMovies} />
        <Carousel title="Séries Populares" data={displaySeries} />
      </div>
    </section>
  );
}
