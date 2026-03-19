import { motion } from 'framer-motion';

const equipeEVets = [
  {
    name: "Dr. Marcelo Ribeiro",
    role: "Diretor Clínico Veterinário",
    image: "/imagens/subseção medicos veterinarios/Dr. Marcelo Ribeiro.png",
    bio: "Especialista em cirurgia e clínica geral. Lidera a equipe de saúde."
  },
  {
    name: "Dra. Natália Guimarães",
    role: "Médica Veterinária",
    image: "/imagens/subseção medicos veterinarios/Dra. Natália Guimarães.png",
    bio: "Focada em dermatologia e nutrição animal avançada."
  },
  {
    name: "Amanda Ferreira",
    role: "Especialista em Tosa Artística",
    image: "/imagens/seção equipe/Amanda Ferreira - funcionaria.png",
    bio: "Mais de 10 anos transformando banhos em momentos de puro relaxamento."
  },
  {
    name: "Rafael Carvalho",
    role: "Groomer & Comportamento",
    image: "/imagens/seção equipe/Rafael Carvalho - funcionario.png",
    bio: "Paciência e técnica. Especialista em pets ansiosos ou com traumas.",
    objPos: "50% 30%"
  }
];

export default function Equipe() {
  return (
    <section id="equipe" className="scroll-mt-[30px] py-14 md:py-24 bg-surface-page">
      <div className="container mx-auto px-6">

        <div className="relative max-w-2xl mx-auto mb-10 md:mb-16 text-center flex flex-col items-center">
          <div className="relative inline-block w-full">
            {/* y:'-50%' substitui -translate-y-1/2 no Framer para que x também funcione sem conflito */}
            <motion.img
              src="/imagens/imagens desenho/desenho - cãozinho em pé virado para a direita.png"
              alt="Desenho cãozinho em pé"
              className="hidden lg:block absolute -left-[250px] lg:-left-[350px] top-1/2 w-[250px] lg:w-[350px] h-auto object-contain pointer-events-none"
              initial={{ opacity: 0, x: -50, y: '-50%' }}
              whileInView={{ opacity: 1, x: 0, y: '-50%' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
            />
            <motion.img
              src="/imagens/imagens desenho/desenho - cãozinho em pé virado para a direita.png"
              alt="Desenho cãozinho em pé"
              className="lg:hidden w-[180px] h-auto object-contain mx-auto mb-4 pointer-events-none"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
            />
            <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-4 relative z-10 w-full">
              Quem cuida de quem <br />você mais ama.
            </h2>
          </div>
          <p className="text-text-secondary text-base md:text-lg mt-2">
            Nosso corpo clínico veterinário e especialistas em estética animal
            são, acima de tudo, pais e mães de pets.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-12 max-w-4xl mx-auto">
          {equipeEVets.map((membro, idx) => (
            <motion.div
              key={membro.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: idx * 0.08, duration: 0.6, ease: "easeOut" }}
              className="group flex flex-row items-stretch bg-surface-card rounded-[24px] md:rounded-[32px] overflow-hidden shadow-sm border border-gray-100 hover:shadow-card transition-shadow"
            >
              {/* Image — compact on mobile, full-height on desktop */}
              <div className="w-28 md:w-48 shrink-0 relative bg-accent-primary/5">
                <img
                  src={membro.image}
                  alt={membro.name}
                  className="absolute inset-0 w-full h-full object-cover"
                  style={membro.objPos ? { objectPosition: membro.objPos } : { objectPosition: 'top' }}
                />
              </div>

              <div className="p-4 md:p-6 text-left flex-1 flex flex-col justify-center">
                <h3 className="font-display font-bold text-lg md:text-2xl text-text-primary mb-0.5 md:mb-1">{membro.name}</h3>
                <p className="text-accent-primary font-medium text-sm md:text-base mb-2 md:mb-3">{membro.role}</p>
                <p className="text-text-secondary text-xs md:text-sm leading-relaxed">{membro.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
