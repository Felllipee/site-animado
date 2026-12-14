'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Pricing() {
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);

  const plans = [
    {
      title: "Plano Mensal",
      whatsappText: "Olá! Quero assinar o plano Mensal (R$ 30) do FastPlayer.",
      price: "30",
      period: "/mês",
      features: [
        "Acesso a todo conteúdo",
        "Limite de 1 tela simultânea",
        "Cancele quando quiser",
        "Suporte 24/7"
      ],
      isPopular: false,
    },
    {
      title: "Plano Trimestral",
      whatsappText: "Olá! Quero assinar o plano Trimestral (R$ 80) do FastPlayer.",
      price: "80",
      period: "/3 meses",
      features: [
        "Acesso a todo conteúdo",
        "Limite de 1 tela simultânea",
        "Cancele quando quiser",
        "Suporte 24/7",
        "Economia de R$ 10"
      ],
      isPopular: true,
    },
    {
      title: "Plano Semestral",
      whatsappText: "Olá! Quero assinar o plano Semestral (R$ 150) do FastPlayer.",
      price: "150",
      period: "/6 meses",
      features: [
        "Acesso a todo conteúdo",
        "Limite de 1 tela simultânea",
        "Cancele quando quiser",
        "Suporte 24/7",
        "Economia de R$ 30"
      ],
      isPopular: false,
    },
    {
      title: "Plano Anual",
      whatsappText: "Olá! Quero assinar o plano Anual (R$ 280) do FastPlayer.",
      price: "280",
      period: "/1 ano",
      features: [
        "Acesso a todo conteúdo",
        "Limite de 1 tela simultânea",
        "Cancele quando quiser",
        "Suporte 24/7",
        "Economia de R$ 80"
      ],
      isPopular: false,
    }
  ];

  return (
    <section id="plans" className="py-24 bg-transparent relative z-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4 font-outfit"
          >
            Nossos <span className="text-primary">Planos</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Escolha o plano que mais se adapta ao seu estilo. Oferecemos opções flexíveis e acessíveis para todos.
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto items-stretch">
          {plans.map((plan, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group h-[450px] [perspective:1000px] cursor-pointer"
              onClick={() => setFlippedIndex(flippedIndex === index ? null : index)}
              onMouseEnter={() => setFlippedIndex(index)}
              onMouseLeave={() => setFlippedIndex(null)}
            >
              <div className={`relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] ${flippedIndex === index ? '[transform:rotateY(180deg)]' : ''}`}>
                
                {/* Front Face */}
                <div className={`absolute inset-0 [backface-visibility:hidden] rounded-3xl border ${
                  plan.isPopular ? 'border-primary/50 bg-gray-900/50' : 'border-white/10 bg-black'
                } glass-card flex flex-col items-center justify-center p-8`}>
                  {plan.isPopular && (
                    <div className="absolute top-0 w-full bg-primary text-white text-center py-2 text-sm font-bold tracking-wider uppercase rounded-t-3xl">
                      Mais Popular
                    </div>
                  )}
                  <h3 className="text-3xl md:text-4xl font-bold font-outfit text-white uppercase tracking-widest text-center">
                    {plan.title.replace('Plano ', '')}
                  </h3>
                  <div className="mt-12 text-gray-500 text-sm tracking-widest uppercase flex flex-col items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-3 3m0 0l-3-3m3 3V9" />
                    </svg>
                    Toque ou passe o mouse
                  </div>
                </div>

                {/* Back Face */}
                <div className={`absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-3xl border ${
                  plan.isPopular ? 'border-primary/50 bg-gray-900/50' : 'border-white/10 bg-black'
                } glass-card p-8 flex flex-col`}>
                  <h3 className="text-2xl font-bold mb-2 font-outfit text-white">{plan.title}</h3>
                  <div className="flex items-end mb-6 border-b border-white/10 pb-4">
                    <span className="text-4xl font-bold text-primary">R$ {plan.price}</span>
                    <span className="text-gray-400 ml-2 mb-1">{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-auto">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start text-gray-300 text-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a 
                    href={`https://wa.me/5511953390946?text=${encodeURIComponent(plan.whatsappText)}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className={`mt-4 w-full py-3 rounded-xl font-bold block text-center transition-all ${
                      plan.isPopular ? 'btn-netflix text-white shadow-primary/30 shadow-lg hover:scale-105' : 'bg-white/10 text-white hover:bg-white/20 border border-white/10 hover:scale-105'
                    }`}
                  >
                    Assinar Agora
                  </a>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
