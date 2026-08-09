'use client';

import { motion } from 'framer-motion';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-transparent relative z-10">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-outfit">
                Como Funciona o <span className="text-primary">FastPlayer</span>
              </h2>
              <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                Nosso serviço IPTV oferece acesso ilimitado ao melhor conteúdo de entretenimento. Não é necessário parabólica ou cabo. Basta uma conexão com a internet e pronto!
              </p>
              <p className="text-xl text-gray-300 mb-10 leading-relaxed">
                Acesse o conteúdo diretamente no seu dispositivo preferido, seja TV, smartphone, tablet ou computador.
              </p>
              
              <div className="flex space-x-6">
                {[
                  "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", // TV
                  "M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3", // Mobile
                  "M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3", // Tablet
                  "M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" // Laptop
                ].map((icon, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-primary shadow-lg shadow-primary/10"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                      <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                    </svg>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-video bg-gray-900 rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(229,9,20,0.15)] group relative">
                <video 
                  className="w-full h-full object-cover relative z-10" 
                  poster="https://image.tmdb.org/t/p/original/8RKiZOlULXdCQAuIJxs1MId3BgB.jpg" 
                  controls 
                  playsInline
                >
                  <source src="https://www.dropbox.com/scl/fi/zij8f9mjtl0gimsejpv2o/VID_20250522_135835_142.mp4?rlkey=ol578y48hgds9uenytiy2sqzp&st=o0ivkjfq&raw=1" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent pointer-events-none z-20"></div>
              </div>
              
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
