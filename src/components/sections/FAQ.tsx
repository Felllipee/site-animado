'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FAQ() {
  const faqs = [
    {
      question: "Como faço para assinar?",
      answer: "Escolha o seu plano, cadastre-se e comece a assistir imediatamente. Todo o processo é simples e rápido, levando menos de 5 minutos para completar."
    },
    {
      question: "Preciso de algum aparelho específico?",
      answer: "Não. Qualquer dispositivo com acesso à internet funciona. Você pode assistir no seu Smart TV, computador, tablet ou smartphone sem problemas."
    },
    {
      question: "Posso cancelar a qualquer momento?",
      answer: "Sim, você pode cancelar sua assinatura a qualquer momento sem taxa adicional. Não há contratos de fidelidade ou multas por cancelamento."
    },
    {
      question: "Quantos dispositivos posso usar simultaneamente?",
      answer: "Você pode usar até 1 dispositivo simultaneamente com a mesma conta, permitindo que diferentes membros da família assistam conteúdos diferentes ao mesmo tempo."
    },
    {
      question: "Como é o suporte ao cliente?",
      answer: "Oferecemos suporte 24/7 via chat e e-mail. Nossa equipe está sempre pronta para ajudar com qualquer dúvida ou problema técnico que você possa ter."
    }
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-transparent relative z-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4 font-outfit"
          >
            Dúvidas <span className="text-primary">Frequentes</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Encontre respostas rápidas para as perguntas mais comuns sobre o FastPlayer.
          </motion.p>
        </div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="mb-4"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full text-left p-6 bg-gray-900/50 border border-white/10 rounded-xl flex justify-between items-center hover:bg-gray-900 transition-colors focus:outline-none focus:border-primary/50"
              >
                <span className="text-lg font-medium text-white pr-8">{faq.question}</span>
                <motion.div
                  animate={{ rotate: activeIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="shrink-0 text-primary"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </motion.div>
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 text-gray-400 border-l-2 border-primary ml-4 mt-2">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
