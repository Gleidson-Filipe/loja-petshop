
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuemSomos from './components/QuemSomos';
import Servicos from './components/Servicos';
import Equipe from './components/Equipe';
import ProvaSocial from './components/ProvaSocial';
import Faq from './components/Faq';
import CtaFinal from './components/CtaFinal';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-surface-page font-body text-text-primary selection:bg-accent-primary selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <QuemSomos />
        <Servicos />
        <Equipe />
        <ProvaSocial />
        <Faq />
        <CtaFinal />
      </main>
      <Footer />
    </div>
  );
}

export default App;
