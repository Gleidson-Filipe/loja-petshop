import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const services = [
  {
    id: 1,
    title: "Banho & Tosa Especializada",
    description: "Nó de pelos nunca mais. Uma tosa artística com profissionais apaixonados.",
    image: "/imagens/seção serviços oferecidos/Amanda e Rafael tosando um cachorro.png",
    color: "bg-accent-primary"
  },
  {
    id: 2,
    title: "Clínica Veterinária",
    description: "Equipe especializada cuidando da saúde do seu pet com máxima competência.",
    image: "/imagens/seção serviços oferecidos/Dra. Natália Guimarães inspecionando um gato.png",
    color: "bg-accent-orange"
  },
  {
    id: 3,
    title: "Pet Hotel",
    description: "Quando você precisar viajar, nós garantimos a diversão e segurança do seu filho de 4 patas.",
    image: "/imagens/seção serviços oferecidos/Pet Hotel Vetz.png",
    color: "bg-accent-yellow"
  }
];

export default function Servicos() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="serviços" className="scroll-mt-36 py-14 md:py-24 bg-surface-page relative overflow-hidden" ref={containerRef}>
      <div className="container mx-auto px-6 relative z-10">

        <div className="relative max-w-2xl mx-auto mb-12 md:mb-20 text-center flex flex-col items-center">
          <div className="relative inline-block w-full">

            {/* Gato na Direita (Desktop) */}
            <motion.img
              src="/imagens/imagens desenho/desenho - gatinho brincando com bolinha.png"
              alt="Desenho gatinho"
              className="hidden lg:block absolute -right-[200px] lg:-right-[300px] bottom-0 h-[140px] lg:h-[180px] w-auto object-contain pointer-events-none"
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
            />

            {/* Cão na Esquerda (Desktop) */}
            <motion.img
              src="/imagens/imagens desenho/desenho - cãozinho com borboleta virado para a direita.png"
              alt="Desenho cãozinho com borboleta"
              className="hidden lg:block absolute -left-[200px] lg:-left-[280px] bottom-0 h-[170px] lg:h-[220px] w-auto object-contain pointer-events-none"
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
            />

            {/* Imagens mobile emparelhadas */}
            <div className="lg:hidden flex items-end justify-center gap-6 mb-6">
              <motion.img
                src="/imagens/imagens desenho/desenho - cãozinho com borboleta virado para a direita.png"
                alt="Desenho cãozinho com borboleta"
                className="h-[120px] md:h-[150px] w-auto object-contain pointer-events-none"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
              />
              <motion.img
                src="/imagens/imagens desenho/desenho - gatinho brincando com bolinha.png"
                alt="Desenho gatinho"
                className="h-[100px] md:h-[130px] w-auto object-contain pointer-events-none"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
              />
            </div>

            <h2 className="font-display text-3xl md:text-5xl font-bold text-text-primary mb-4 relative z-10 w-full">
              Serviços que fluem, <br />
              <span className="text-accent-primary">cuidado VIP.</span>
            </h2>
          </div>
          <p className="text-text-secondary text-base md:text-lg">
            Oferecemos os serviços essenciais (e de marca própria) para o seu pet.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Scroll Animated Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gray-200 transform md:-translate-x-1/2 rounded-full hidden md:block">
            <motion.div
              className="absolute top-0 w-full bg-accent-primary rounded-full shadow-[0_0_15px_rgba(79,156,249,0.5)]"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="space-y-10 md:space-y-32">
            {services.map((service, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={service.id} className={`relative flex flex-col md:flex-row items-center justify-between gap-8 md:gap-8 ${isEven ? 'md:flex-row-reverse' : ''}`}>

                  {/* Central Node for Timeline */}
                  <div className="absolute left-[-11px] md:left-1/2 top-1/2 transform -translate-y-1/2 md:-translate-x-1/2 w-6 h-6 z-20 hidden md:block">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      className={`w-full h-full rounded-full ${service.color} border-4 border-surface-page shadow-md`}
                    />
                  </div>

                  {/* Text Content */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="w-full md:w-[45%] text-left"
                  >
                    <span className={`inline-block px-4 py-1.5 rounded-badge text-sm font-bold mb-4 ${service.color} text-white`}>
                      0{service.id}
                    </span>
                    <h3 className="font-display text-2xl md:text-3xl font-bold mb-3 md:mb-4">{service.title}</h3>
                    <p className="text-text-secondary text-base md:text-lg leading-relaxed">{service.description}</p>
                  </motion.div>

                  {/* Visual Scene */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="w-full md:w-[45%] relative"
                  >
                    {/* Organic Shape Background */}
                    <div className={`absolute -inset-4 md:-inset-8 ${service.color} opacity-10 rounded-[40px] rotate-3 transform origin-center transition-transform hover:rotate-6`} />

                    {/* The Image */}
                    <div className="relative rounded-[32px] overflow-hidden shadow-card border-4 md:border-8 border-surface-page aspect-[4/3]">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                        style={service.id === 2 ? { objectPosition: '35% center' } : {}}
                      />
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
