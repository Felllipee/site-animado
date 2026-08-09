'use client';

import { motion } from 'framer-motion';

export default function Testimonials() {
  const testimonials = [
    {
      name: "João S.",
      initials: "JS",
      rating: 5,
      text: "O melhor serviço de IPTV que já usei! Sem travamentos e com uma infinidade de filmes e canais!"
    },
    {
      name: "Ana C.",
      initials: "AN",
      rating: 5,
      text: "Adoro a estabilidade! Finalmente um serviço de IPTV que não trava no meio dos meus jogos."
    },
    {
      name: "Maria L.",
      initials: "ML",
      rating: 5,
      text: "Eu estava procurando algo prático com preço acessível. Esse serviço superou minhas expectativas."
    },
    {
      name: "Luiz G.",
      initials: "LG",
      rating: 4.5,
      text: "Ótimo custo-benefício. O suporte técnico foi rápido e prestativo com minhas dúvidas."
    },
    {
      name: "Ricardo P.",
      initials: "RP",
      rating: 5,
      text: "Qualidade de imagem excelente e uma variedade incrível de canais. Recomendo para toda a família!"
    }
  ];



  return (
    <section className="py-24 bg-transparent relative z-10 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4 font-outfit text-white"
          >
            O Que Nossos Clientes <span className="text-primary">Dizem</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Veja o que nossos assinantes estão falando sobre o FastPlayer.
          </motion.p>
        </div>

        {/* Layout Mobile (Stack vertical com Neumorfismo) */}
        <div className="flex flex-col gap-10 md:hidden max-w-sm mx-auto px-4 pb-12">
          {testimonials.map((item, index) => (
            <motion.div 
              key={`mob-${index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative w-full p-2 font-sans"
            >
              {/* CARTÃO BASE MOBILE */}
              <div className="relative rounded-3xl bg-transparent shadow-[8px_8px_16px_rgba(0,0,0,0.5),-8px_-8px_16px_rgba(255,255,255,0.05)] ring-1 ring-inset ring-zinc-700">
                
                <div className="absolute inset-[2px] rounded-[22px] bg-gradient-to-b from-[#1a1c2199] via-[#12141770] to-[#080a0cb3] backdrop-blur-md"></div>
                
                <div className="relative z-10 p-6 flex flex-col gap-5">
                  
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-14 h-14 rounded-full bg-[#4a1c1d] border-2 border-[#ff3d3d] flex items-center justify-center">
                      <span className="text-[#ff3d3d] text-3xl font-bold font-mono">{item.initials}</span>
                    </div>
                    
                    <div className="flex flex-col gap-1.5 pt-1">
                      <span className="text-white text-xl font-bold">{item.name}</span>
                      <div className="flex items-center gap-1 text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className={`w-5 h-5 fill-current ${i < Math.floor(item.rating) ? '' : 'opacity-30'}`} viewBox="0 0 20 20">
                            <path d="M10 15l-5.878 3.09 1.123-6.545-4.756-4.635 6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                          </svg>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-grow pl-1 pt-1">
                    <p className="text-zinc-300 text-base leading-relaxed">
                      &ldquo;{item.text}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[21px] w-14 h-6 z-0">
                  <svg className="w-full h-full drop-shadow-xl" viewBox="0 0 60 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M30 26C21.8 26 12 18.2 6.1 11.1C3.1 7.6 0.9 3.9 0 0H60C59.1 3.9 56.9 7.6 53.9 11.1C48 18.2 38.2 26 30 26Z" fill="transparent" />
                    <path d="M30 26C21.8 26 12 18.2 6.1 11.1C3.1 7.6 0.9 3.9 0 0H60C59.1 3.9 56.9 7.6 53.9 11.1C48 18.2 38.2 26 30 26Z" fill={`url(#glass_gradient_mob_${index})`} fillOpacity="0.9" filter={`url(#bevel_filter_mob_${index})`} />
                    
                    <defs>
                      <linearGradient id={`glass_gradient_mob_${index}`} x1="30" y1="0" x2="30" y2="26" gradientUnits="userSpaceOnUse">
                        <stop offset="0" stopColor="#080a0cb3" />
                        <stop offset="1" stopColor="#1a1c2199" />
                      </linearGradient>
                      <filter id={`bevel_filter_mob_${index}`} x="-10" y="-10" width="80" height="46" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feGaussianBlur stdDeviation="1.5" in="SourceAlpha"/>
                        <feOffset dx="2" dy="2" result="offset_outer"/>
                        <feComposite in="SourceGraphic" in2="offset_outer" operator="arithmetic" k2="-1" k3="1"/>
                        <feColorMatrix type="matrix" values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.1 0"/>
                        <feBlend mode="normal" in2="SourceGraphic" result="light"/>
                      </filter>
                    </defs>
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Layout Desktop (Mockup em Perspectiva 3D / Layered Cards) */}
        <div className="hidden md:flex justify-center items-center py-24 pb-32 overflow-hidden" style={{ perspective: '1200px' }}>
          <div className="flex justify-center items-center w-full max-w-[1200px]" style={{ transformStyle: 'preserve-3d' }}>
            {testimonials.map((item, index) => {
              
              // Disposição um do lado do outro, mas sobrepostos e inclinados (Perspective Tilt)
              // O primeiro fica na frente (esquerda), os próximos ficam atrás e à direita.
              const rotateY = '20deg'; // Gira o lado direito para o fundo
              const rotateX = '8deg';  // Inclina levemente para cima
              const rotateZ = '-2deg'; // Dá um charme de mockup
              
              // Margem negativa para criar o efeito "Layered/Stacked" lateralmente
              const marginLeft = index === 0 ? '0' : '-60px';
              // Afasta cada card mais para o fundo para respeitar a perspectiva do giro
              const translateZ = `${index * -40}px`;
              
              // Z-index decrescente garante que o da esquerda fique por cima do da direita
              const zIndex = 50 - index;
              
              return (
                <motion.div 
                  key={`desk-${index}`}
                  initial={{ opacity: 0, x: 100, y: 50 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: index * 0.15, type: "spring", bounce: 0.3 }}
                  className="relative w-80 lg:w-96 p-4 lg:p-6 font-sans transition-all hover:translate-y-[-10px] duration-300"
                  style={{
                    marginLeft: marginLeft,
                    transform: `translateZ(${translateZ}) rotateY(${rotateY}) rotateX(${rotateX}) rotateZ(${rotateZ})`,
                    zIndex: zIndex
                  }}
                >
                  
                  {/* CARTÃO BASE (Borda chanfrada) */}
                  <div className="relative rounded-3xl bg-transparent shadow-[12px_12px_24px_rgba(0,0,0,0.6),-8px_-8px_16px_rgba(255,255,255,0.05)] ring-1 ring-inset ring-zinc-700/80">
                    
                    {/* EFEITO DE VIDRO FOSCO E TRANSLUCIDEZ */}
                    <div className="absolute inset-[2px] rounded-[22px] bg-gradient-to-br from-[#2a2d3380] via-[#12141760] to-[#080a0c90] backdrop-blur-md"></div>
                    
                    {/* CONTEÚDO DO CARTÃO */}
                    <div className="relative z-10 p-6 flex flex-col gap-5">
                      
                      {/* CABEÇALHO */}
                      <div className="flex items-start gap-4">
                        {/* Avatar */}
                        <div className="flex-shrink-0 w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-[#4a1c1d] border-2 border-[#ff3d3d] flex items-center justify-center">
                          <span className="text-[#ff3d3d] text-2xl lg:text-3xl font-bold font-mono">{item.initials}</span>
                        </div>
                        
                        {/* Nome e Estrelas */}
                        <div className="flex flex-col gap-1.5 pt-1">
                          <span className="text-white text-lg lg:text-xl font-bold">{item.name}</span>
                          <div className="flex items-center gap-1 text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                              <svg key={i} className={`w-4 h-4 lg:w-5 lg:h-5 fill-current ${i < Math.floor(item.rating) ? '' : 'opacity-30'}`} viewBox="0 0 20 20">
                                <path d="M10 15l-5.878 3.09 1.123-6.545-4.756-4.635 6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                              </svg>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      {/* TEXTO DO DEPOIMENTO */}
                      <div className="flex-grow pl-1 pt-1">
                        <p className="text-zinc-300 text-sm lg:text-base leading-relaxed">
                          &ldquo;{item.text}&rdquo;
                        </p>
                      </div>
                    </div>

                    {/* PONTO DE FALA NEUMÓRFICO */}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[21px] w-12 h-5 lg:w-14 lg:h-6 z-0">
                      <svg className="w-full h-full drop-shadow-xl" viewBox="0 0 60 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M30 26C21.8 26 12 18.2 6.1 11.1C3.1 7.6 0.9 3.9 0 0H60C59.1 3.9 56.9 7.6 53.9 11.1C48 18.2 38.2 26 30 26Z" fill="transparent" />
                        <path d="M30 26C21.8 26 12 18.2 6.1 11.1C3.1 7.6 0.9 3.9 0 0H60C59.1 3.9 56.9 7.6 53.9 11.1C48 18.2 38.2 26 30 26Z" fill={`url(#glass_gradient_${index})`} fillOpacity="0.9" filter={`url(#bevel_filter_${index})`} />
                        
                        <defs>
                          <linearGradient id={`glass_gradient_${index}`} x1="30" y1="0" x2="30" y2="26" gradientUnits="userSpaceOnUse">
                            <stop offset="0" stopColor="#080a0c90" />
                            <stop offset="1" stopColor="#2a2d3380" />
                          </linearGradient>
                          <filter id={`bevel_filter_${index}`} x="-10" y="-10" width="80" height="46" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                            <feGaussianBlur stdDeviation="1.5" in="SourceAlpha"/>
                            <feOffset dx="2" dy="2" result="offset_outer"/>
                            <feComposite in="SourceGraphic" in2="offset_outer" operator="arithmetic" k2="-1" k3="1"/>
                            <feColorMatrix type="matrix" values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.1 0"/>
                            <feBlend mode="normal" in2="SourceGraphic" result="light"/>
                          </filter>
                        </defs>
                      </svg>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
