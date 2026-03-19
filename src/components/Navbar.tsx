import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = ['Quem Somos', 'Serviços', 'Equipe', 'Depoimentos'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      if (menuOpen) setMenuOpen(false);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuOpen]);

  // Fecha o menu ao clicar em um link
  const handleLinkClick = () => setMenuOpen(false);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled || menuOpen ? 'bg-surface-elevated/95 backdrop-blur-md shadow-nav py-4' : 'bg-transparent py-6'}`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <div className="text-2xl font-bold font-display text-text-primary z-50">
            <a href="#" onClick={handleLinkClick}>
              <img
                src="/imagens/logo/Logo vetz transparente.png"
                alt="Vetz Logo"
                className="h-14 md:h-16 w-auto object-contain"
              />
            </a>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-text-secondary hover:text-accent-primary transition-colors font-medium"
              >
                {item}
              </a>
            ))}
          </nav>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#whatsapp"
            className="hidden md:flex px-6 py-2.5 bg-accent-primary text-text-on-accent font-semibold rounded-button shadow-sm hover:shadow-float transition-all"
          >
            Agendar
          </motion.a>

          {/* Hamburger button — mobile only */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-full bg-surface-elevated shadow-sm text-text-primary z-50"
            aria-label="Abrir menu"
          >
            {menuOpen ? (
              // X icon
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              // Hamburger icon
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile dropdown menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden bg-surface-elevated/95 backdrop-blur-md border-t border-gray-100"
            >
              <nav className="flex flex-col px-6 py-4 gap-1">
                {navItems.map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    onClick={handleLinkClick}
                    className="py-3 px-4 rounded-xl text-text-primary font-semibold text-lg hover:bg-accent-primary/10 hover:text-accent-primary transition-colors"
                  >
                    {item}
                  </a>
                ))}
                <a
                  href="#whatsapp"
                  onClick={handleLinkClick}
                  className="mt-3 py-3 px-4 bg-accent-primary text-white font-bold text-center rounded-button"
                >
                  Agendar →
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
