import { motion } from 'framer-motion';

const depoimentos = [
  {
    id: 1,
    name: "Carlos T.",
    text: "O Thor morria de medo de petshop. Aqui ele entra abanando o rabo. A Amanda tem uma paciência surreal.",
    image: "/imagens/seção prova social/Homem 1 - testimonials.jpeg",
    pos: "top-10 left-[10%]"
  },
  {
    id: 2,
    name: "Mariana S.",
    text: "Confiança cega. Sei que se a Dra. falou, a saúde está em excelentes mãos. A clínica é impecável.",
    image: "/imagens/seção prova social/Mulher 1 testimonials.jpeg",
    pos: "top-40 right-[5%]"
  },
  {
    id: 3,
    name: "Ricardo B.",
    text: "A tosa do Rafael é perfeita. Nunca vi o Max tão calmo e cheiroso. Realmente é um lugar diferente.",
    image: "/imagens/seção prova social/Homem 2 testimonials.jpeg",
    pos: "bottom-10 left-[15%]"
  },
  {
    id: 4,
    name: "Luciana M.",
    text: "Atendimento vip! O banho de ofurô salvou as patinhas ressecadas do Bob. Ele voltou renovado.",
    image: "/imagens/seção prova social/Mulher 2 testimonials.jpeg",
    pos: "bottom-20 right-[15%]"
  }
];

export default function ProvaSocial() {
  return (
    <section id="depoimentos" className="scroll-mt-[55px] py-16 md:py-32 bg-surface-section-alt relative overflow-hidden">
      {/* Abstract Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="2" fill="currentColor" />
          </pattern>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative md:h-[600px] flex flex-col md:flex-row items-center justify-center">

        {/* Title Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center z-10 bg-white/80 md:bg-white/80 backdrop-blur-sm p-4 md:p-8 rounded-[28px] md:rounded-[40px] flex flex-col items-center max-w-2xl mx-auto mb-6 md:mb-0"
        >
          <img
            src="/imagens/imagens desenho/desenho - cãozinho sentado com estrelas em volta virado para a esquerda.png"
            alt="Desenho cãozinho com estrelas"
            className="w-[180px] md:w-[300px] lg:w-[360px] h-auto object-contain mx-auto mb-4 md:mb-6 pointer-events-none"
          />
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-2 relative z-10 w-full">Famílias Felizes</h2>
          <p className="text-text-secondary text-sm md:text-lg mt-2">A confiança de quem entende que pet é filho.</p>
        </motion.div>

        {/* Floating Quotes - Desktop (Absolute) */}
        <div className="hidden md:block">
          {depoimentos.map((dep, idx) => (
            <motion.div
              key={dep.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "0px" }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              animate={{ y: [0, -10, 0] }}
              className={`absolute ${dep.pos} max-w-[280px] bg-white p-5 rounded-[24px] shadow-card border border-gray-50 flex flex-col gap-3 group hover:z-20`}
              style={{ animationDelay: `${idx * 1.5}s` }}
            >
              <p className="text-sm text-text-primary italic leading-relaxed">"{dep.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 bg-gray-100">
                  <img src={dep.image} alt={dep.name} className="w-full h-full object-cover" />
                </div>
                <h4 className="font-bold text-xs text-text-secondary">{dep.name}</h4>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile View - Horizontal Scroll Snap (Touch Friendly) */}
        <div className="md:hidden w-full overflow-x-auto pb-8 -mx-6 px-6 snap-x snap-mandatory flex gap-4 no-scrollbar">
          {depoimentos.map((dep, idx) => (
            <motion.div
              key={dep.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className="min-w-[85vw] sm:min-w-[300px] snap-center bg-white p-6 rounded-[24px] shadow-card border border-gray-50 flex flex-col gap-4"
            >
              <p className="text-base text-text-primary italic leading-relaxed flex-1">"{dep.text}"</p>
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 bg-gray-100">
                  <img src={dep.image} alt={dep.name} className="w-full h-full object-cover" />
                </div>
                <h4 className="font-bold text-sm text-text-secondary">{dep.name}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
