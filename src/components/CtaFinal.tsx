import { motion } from 'framer-motion';

export default function CtaFinal() {
  return (
    <section id="contato" className="py-14 md:py-24 bg-surface-page relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        
        {/* The Premium CTA Card */}
        <div className="relative w-full max-w-[1280px] mx-auto rounded-3xl md:rounded-[32px] bg-accent-primary overflow-hidden lg:overflow-visible shadow-[0_30px_60px_rgba(79,156,249,0.25)] flex flex-col lg:flex-row items-stretch justify-between border border-white/10 group">
          
          {/* Animated Background Gradients & Mesh */}
          <div className="absolute inset-0 rounded-3xl md:rounded-[32px] overflow-hidden pointer-events-none">
            {/* Darker blue mesh blob */}
            <div className="absolute -top-[30%] -left-[10%] w-[70%] h-[150%] bg-gradient-to-br from-white/10 to-transparent blur-3xl rotate-12" />
            
            {/* Accent yellow subtle glow behind the dog */}
            <div className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[100%] bg-accent-yellow/20 blur-[100px] rounded-full" />
            
            {/* Decorative Grid Lines */}
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
          </div>

          {/* Left Content Area */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-[60%] xl:w-[55%] text-white relative z-20 px-6 py-8 md:px-16 md:py-16 lg:py-20 flex flex-col justify-center items-start lg:pl-28 xl:pl-36"
          >
            {/* Top Badge: Social Proof */}
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-white/10 backdrop-blur-md rounded-full text-sm font-medium tracking-wide mb-5 md:mb-8 border border-white/20">
              <div className="flex -space-x-2">
                <div className="w-7 h-7 rounded-full bg-accent-yellow border-2 border-accent-primary flex items-center justify-center"><svg className="w-3.5 h-3.5 text-accent-primary" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg></div>
                <div className="w-7 h-7 rounded-full bg-accent-orange border-2 border-accent-primary flex items-center justify-center"><svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg></div>
                <div className="w-7 h-7 rounded-full bg-white border-2 border-accent-primary flex items-center justify-center text-[11px] font-bold text-accent-primary">+</div>
              </div>
              <span className="text-[14px] md:text-[15px]">Mais de 2.000 tutores felizes</span>
            </div>

            <h2 className="font-display text-3xl md:text-5xl lg:text-[64px] font-bold mb-4 md:mb-6 leading-[1.05] tracking-tight">
              Pronto para ver essa <span className="font-light italic text-accent-yellow">alegria?</span>
            </h2>
            
            <p className="text-base md:text-2xl lg:text-[22px] text-white/90 mb-6 md:mb-10 max-w-lg font-medium leading-relaxed">
              Agende um horário e descubra por que somos muito mais que um pet shop.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <motion.a 
                href="https://wa.me/5511999999999" 
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.05, y: -2, filter: 'brightness(1.1)' }}
                whileTap={{ scale: 0.95 }}
                className="whitespace-nowrap bg-[#25D366] text-white px-6 py-4 md:px-10 md:py-5 rounded-full font-bold text-base md:text-xl flex items-center shadow-[0_10px_30px_rgba(37,211,102,0.4)]"
              >
                <svg className="w-6 h-6 md:w-7 md:h-7 mr-3" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chamar no WhatsApp
              </motion.a>
              
              <div className="flex flex-col gap-1 whitespace-nowrap">
                <span className="text-white/80 text-sm">Atendimento Imediato</span>
                <span className="text-white font-semibold text-sm flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-yellow opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-accent-yellow"></span>
                  </span>
                  Online agora
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Area: The Floating Dog Presentation */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="w-full lg:w-[45%] h-[300px] sm:h-[360px] md:h-[420px] lg:h-auto relative flex justify-center lg:justify-end items-end"
          >
            {/* Mobile: dog centered in container, clipped by card's overflow-hidden */}
            <img
              src="/imagens/seção cta final/Pastor alemão com brinquedo na boca.png"
              alt="Cachorro Pastor Alemão pronto para brincar"
              className="lg:hidden absolute bottom-0 left-1/2 -translate-x-1/2 w-[220px] sm:w-[260px] md:w-[320px] max-w-none h-auto object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
            />
            {/* Desktop: original absolute positioning with overflow-visible */}
            <div className="hidden lg:block absolute bottom-0 right-0 w-full h-[150%] flex justify-end items-end overflow-visible">
               <img
                 src="/imagens/seção cta final/Pastor alemão com brinquedo na boca.png"
                 alt="Cachorro Pastor Alemão pronto para brincar"
                 className="absolute bottom-0 right-[18%] xl:right-[22%] w-[350px] max-w-none h-auto object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.4)] z-30 transition-transform duration-700 hover:scale-[1.03] origin-bottom"
                 style={{ clipPath: 'inset(-500px -100px 0 -100px)' }}
               />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
