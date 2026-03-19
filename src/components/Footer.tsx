export default function Footer() {
  return (
    <footer className="bg-[#1F2937] text-white/60 py-8 md:py-12">
      <div className="container mx-auto px-6 grid md:grid-cols-3 gap-6 md:gap-8 text-sm">
        <div>
          <img 
            src="/imagens/logo/Logo vetz transparente.png" 
            alt="Vetz Logo" 
            className="h-12 w-auto object-contain mb-4 invert brightness-0"
          />
          <p>Muito além de um petshop,<br/>uma segunda casa para seu pet.</p>
        </div>
        <div>
          <h5 className="font-bold text-white mb-3 text-base">Contato</h5>
          <ul className="space-y-2">
            <li>(11) 99999-9999</li>
            <li>olavetz@exemplo.com.br</li>
            <li>Rua dos Animais Felizes, 123</li>
          </ul>
        </div>
        <div>
          <h5 className="font-bold text-white mb-3 text-base">Horário</h5>
          <ul className="space-y-2">
            <li>Segunda a Sexta: 08h às 19h</li>
            <li>Sábado: 08h às 14h</li>
            <li>Domingo: Fechado para brincar no parque</li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-6 mt-8 md:mt-12 pt-6 md:pt-8 border-t border-white/10 text-center text-xs">
        <p>© {new Date().getFullYear()} Vetz. Todos os direitos reservados. Feito com amor aos pets.</p>
      </div>
    </footer>
  );
}
