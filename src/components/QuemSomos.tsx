import { motion } from 'framer-motion';

export default function QuemSomos() {
  return (
    <section id="quem-somos" className="scroll-mt-24 py-14 md:py-24 bg-surface-page relative overflow-hidden">
      {/* Background Soft Ambient Light */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent-yellow/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-24">
          
          {/* Left: Creative Photo Treatment - "The Editorial Frame" */}
          <motion.div 
            initial={{ opacity: 0, rotate: -10, y: 30 }}
            whileInView={{ opacity: 1, rotate: -3, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="w-full lg:w-5/12 relative mt-4 lg:mt-0 flex justify-center"
          >
            {/* Decorative Offset Shadow Shape */}
            <div className="absolute inset-0 bg-accent-primary/10 rounded-[2rem] rotate-6 scale-100 -z-10 translate-x-4 translate-y-6" />
            
            {/* The Photo Frame */}
            <div className="relative p-3 bg-white shadow-xl rounded-[2rem] border border-black/5 z-10 w-[90%] max-w-sm mx-auto">
              <img 
                src="/imagens/seção quem somos/Amanda Ferreira com um cachorro.png" 
                alt="Amanda Ferreira e paciente pet" 
                className="w-full h-auto object-cover rounded-[1.5rem] aspect-[4/5] object-center"
              />
              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 bg-accent-orange text-white p-3 md:p-4 rounded-full shadow-lg flex flex-col items-center justify-center w-20 h-20 md:w-24 md:h-24 rotate-12">
                <span className="font-display font-bold text-xl md:text-2xl">100%</span>
                <span className="text-[10px] md:text-xs font-semibold uppercase tracking-wider">Afeto</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Typography and Essence (No generic lists) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-7/12 flex flex-col items-start"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-1 bg-accent-primary rounded-full"></span>
              <span className="text-sm font-bold text-accent-primary tracking-widest uppercase">A Nossa Essência</span>
              <span className="w-12 h-1 bg-accent-primary rounded-full"></span>
            </div>
            
            <h2 className="font-display text-3xl md:text-5xl lg:text-[56px] font-bold text-text-primary leading-[1.1] mb-5 md:mb-8">
              Aqui, seu pet não é só um animal. <br/>
              <span className="text-accent-primary italic font-light">É família.</span>
            </h2>
            
            <p className="text-base md:text-xl text-text-secondary leading-relaxed font-body mb-6 md:mb-12 max-w-xl">
              Nascemos com um propósito muito claro: construir um porto seguro. Um lugar onde a saúde e a estética caminham lado a lado com o carinho mais sincero por focinhos e ronrons.
            </p>

            {/* Two Pillars instead of a generic features card list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10 w-full">
              <div className="flex flex-col gap-4">
                <div className="w-14 h-14 bg-accent-yellow/20 rounded-2xl flex items-center justify-center text-accent-orange shadow-sm border border-black/5">
                   <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-text-primary font-display">Amor Incondicional</h3>
                <p className="text-text-secondary text-base md:text-lg leading-relaxed">
                  Abraços, paciência e muito afeto em todas as etapas, desde a recepção até o banho.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="w-14 h-14 bg-accent-primary/10 rounded-2xl flex items-center justify-center text-accent-primary shadow-sm border border-black/5">
                  {/* Shield icon representing safe space */}
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/></svg>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-text-primary font-display">Refúgio Seguro</h3>
                <p className="text-text-secondary text-base md:text-lg leading-relaxed">
                  Ambientes pensados detalhadamente para garantir zero estresse e calma total a eles.
                </p>
              </div>
            </div>
            
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
