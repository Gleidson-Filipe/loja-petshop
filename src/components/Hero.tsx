import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] pt-24 pb-10 md:pt-32 md:pb-16 lg:pt-48 flex items-center overflow-hidden bg-surface-page">
      {/* Background Paws */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <pattern id="paws" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M20,30 Q25,20 30,30 Q25,40 20,30 M15,15 Q18,10 21,15 Q18,20 15,15 M35,15 Q38,10 41,15 Q38,20 35,15" fill="currentColor" />
          </pattern>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#paws)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">

          {/* Left: Copy & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/2 flex flex-col space-y-5 md:space-y-8 z-20"
          >
            <h1 className="font-display font-bold text-[38px] leading-[1.08] md:text-[56px] md:leading-[1.05] lg:text-[72px] tracking-tight text-text-primary">
              Seu pet merece <br />
              <span className="text-accent-orange italic pr-4">o mundo.</span>
            </h1>

            <p className="text-base md:text-xl text-text-secondary max-w-md leading-relaxed font-body">
              Nós damos o banho, a tosa e todo o carinho que eles precisam.
              Um espaço de amor e cuidado para a família.
            </p>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-4 self-start"
            >
              <a href="#whatsapp" className="inline-flex items-center justify-center px-8 py-4 bg-accent-primary text-white font-bold rounded-button shadow-float transition-colors hover:bg-opacity-90 text-lg">
                Falar com a Equipe
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </motion.div>
          </motion.div>

          {/* ─── DESKTOP: cards flutuantes com rotação ─── */}
          <div className="hidden lg:block w-full lg:w-1/2 relative min-h-[500px] perspective-1000">
            <svg className="absolute w-[150%] h-[150%] text-accent-yellow opacity-40 top-[-20%] left-[-20%] pointer-events-none" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
                d="M-50,250 C100,200 150,450 300,250 C400,100 450,300 550,150"
                stroke="currentColor" strokeWidth="4" strokeDasharray="8 8" strokeLinecap="round"
              />
            </svg>
            <motion.div
              initial={{ opacity: 0, rotate: -15 }}
              animate={{ opacity: 1, rotate: -5 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              style={{ willChange: 'transform' }}
              className="absolute left-[12%] bottom-[15%] w-[35%] h-[240px] bg-accent-primary rounded-card shadow-card flex justify-center overflow-hidden"
            >
              <img src="/imagens/hero/Cão e gato.png" alt="Cão e Gato" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[180%] max-w-none h-auto object-contain object-bottom drop-shadow-2xl translate-y-[2px]" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, rotate: 15, x: 50 }}
              animate={{ opacity: 1, rotate: 8, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
              style={{ willChange: 'transform' }}
              className="absolute right-[12%] bottom-[5%] w-[35%] h-[240px] bg-accent-yellow rounded-card shadow-float flex justify-center z-20"
            >
              <img src="/imagens/hero/cachorro.png" alt="Cachorro Feliz" className="absolute bottom-0 w-[115%] max-w-none h-auto object-contain object-bottom drop-shadow-2xl" />
            </motion.div>
          </div>

          {/* ─── MOBILE: dois cards sobrepostos em "fan" — estilo desktop adaptado ─── */}
          {/* Container de altura fixa: sem medições durante animação (fixing-motion-performance) */}
          <div className="lg:hidden w-full relative h-[240px] mt-4">

            {/* Card Azul — atrás, esquerda, -5° */}
            {/* Só opacity + y + rotate: compositor-only, sem layout/paint (GPU) */}
            <motion.div
              initial={{ opacity: 0, x: -70, rotate: -5 }}
              animate={{ opacity: 1, x: 0, rotate: -5 }}
              transition={{ duration: 0.55, delay: 0.2, ease: 'easeOut' }}
              style={{ willChange: 'transform', transformOrigin: 'bottom center' }}
              className="absolute left-[4%] bottom-0 w-[46%] h-[210px] bg-accent-primary rounded-[22px] shadow-card overflow-hidden"
            >
              <img
                src="/imagens/hero/Cão e gato.png"
                alt="Cão e Gato"
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[190%] max-w-none h-auto object-contain object-bottom"
              />
            </motion.div>

            {/* Card Amarelo — frente, direita, +5° sobreposição natural */}
            <motion.div
              initial={{ opacity: 0, x: 70, rotate: 5 }}
              animate={{ opacity: 1, x: 0, rotate: 5 }}
              transition={{ duration: 0.55, delay: 0.35, ease: 'easeOut' }}
              style={{ willChange: 'transform', transformOrigin: 'bottom center' }}
              className="absolute right-[4%] bottom-0 w-[46%] h-[210px] bg-accent-yellow rounded-[22px] shadow-float overflow-hidden z-10"
            >
              <img
                src="/imagens/hero/cachorro.png"
                alt="Cachorro Feliz"
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[130%] max-w-none h-auto object-contain object-bottom"
              />
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
