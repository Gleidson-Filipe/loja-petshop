import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqData = [
  {
    question: "Vocês atendem todos os portes e raças?",
    answer: "Sim! Nossa estrutura foi projetada para receber desde os menores felinos até as maiores raças de cães. Contamos com banheiras amplas, mesas com regulagem de altura e profissionais treinados para lidar com diferentes temperamentos, garantindo conforto e segurança pata todos.",
  },
  {
    question: "Posso acompanhar o banho e tosa do meu pet?",
    answer: "Com certeza! Transparência é um dos nossos pilares. Nosso centro estético possui uma parede 100% de vidro. Você pode saborear um café na nossa recepção VIP enquanto assiste ao seu melhor amigo recebendo todo o nosso carinho e cuidado.",
  },
  {
    question: "Quais são as vacinas obrigatórias para o Pet Hotel e Creche?",
    answer: "Para a segurança e bem-estar de todos os hóspedes, exigimos a carteirinha de vacinação atualizada com as seguintes vacinas: múltipla (V8 ou V10), Raiva, Gripe Canina (Pneumodog ou Bronchiguard) e Giárdia. Além disso, o controle de pulgas e carrapatos deve estar em dia.",
  },
  {
    question: "Como funcionam as consultas emergenciais na Clínica?",
    answer: "Nossa clínica veterinária opera em horário estendido. Para emergências graves fora do horário comercial, possuímos uma equipe de sobreaviso. Recomendamos sempre nos ligar antes de vir para que possamos preparar a sala de triagem imediatamente para receber seu pet.",
  },
  {
    question: "As toalhas utilizadas no banho são esterilizadas?",
    answer: "Nós priorizamos a saúde dermatológica do seu pet. Utilizamos exclusivamente toalhas descartáveis de alta absorção ou toalhas de algodão que passam por um rigoroso processo de lavagem clínica e esterilização a altas temperaturas, evitando 100% a contaminação cruzada.",
  }
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-14 md:py-24 bg-surface-page relative overflow-hidden">
      {/* Background Decoratives */}
      <div className="absolute top-0 right-0 w-1/3 h-[500px] bg-accent-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/4 h-[400px] bg-accent-orange/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 max-w-4xl">
        <div className="text-center mb-10 md:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="font-display text-3xl md:text-5xl font-bold text-text-primary mb-4"
          >
            Ainda tem <span className="text-accent-primary italic font-light">dúvidas?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
            className="text-text-secondary text-lg md:text-xl font-medium"
          >
            Reunimos as principais perguntas dos nossos tutores.
          </motion.p>
        </div>

        <div className="space-y-4">
          {faqData.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: index * 0.08, duration: 0.5, ease: "easeOut" }}
                className={`bg-white rounded-2xl border transition-[border-color,box-shadow] duration-300 ${isOpen ? 'border-accent-primary shadow-[0_10px_30px_rgba(79,156,249,0.12)]' : 'border-gray-100 shadow-sm hover:border-gray-200 hover:shadow-md'}`}
              >
                <button
                  onClick={() => toggleQuestion(index)}
                  className="w-full flex items-center justify-between px-6 py-5 md:px-8 md:py-6 text-left focus:outline-none"
                >
                  <span className={`font-bold text-base md:text-xl pr-8 transition-colors ${isOpen ? 'text-accent-primary' : 'text-text-primary'}`}>
                    {faq.question}
                  </span>
                  
                  {/* Plus/Minus Icon */}
                  <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-accent-primary text-white rotate-180' : 'bg-surface-section-alt text-text-primary'}`}>
                    <svg 
                      className="w-5 h-5" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      {isOpen ? (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M20 12H4" />
                      ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                      )}
                    </svg>
                  </div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 md:px-8 md:pb-8 pt-0">
                        <p className="text-text-secondary text-sm md:text-lg leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
