import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B0B0F] shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3">
            <img
              src="https://i.ibb.co/tPnbh0Qc/Chat-GPT-Image-3-de-mar-de-2026-19-13-13.png"
              alt="SUPREMUSPORTS"
              className="h-10 w-auto"
            />
            <span className="text-white font-orbitron text-xl font-bold tracking-wider">
              SUPREMUSPORTS
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-white hover:text-[#C6A75E] transition-colors font-inter font-medium"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('ecossistema')}
              className="text-white hover:text-[#C6A75E] transition-colors font-inter font-medium"
            >
              Ecossistema
            </button>
            <button
              onClick={() => scrollToSection('infraestrutura')}
              className="text-white hover:text-[#C6A75E] transition-colors font-inter font-medium"
            >
              Infraestrutura
            </button>
            <button
              onClick={() => scrollToSection('investimento')}
              className="text-white hover:text-[#C6A75E] transition-colors font-inter font-medium"
            >
              Investimento
            </button>
            <button
              onClick={() => scrollToSection('impacto')}
              className="text-white hover:text-[#C6A75E] transition-colors font-inter font-medium"
            >
              Impacto
            </button>
            <button
              onClick={() => scrollToSection('contato')}
              className="bg-[#C6A75E] text-[#0B0B0F] px-6 py-2.5 rounded-full font-inter font-semibold hover:bg-[#d4b76e] transition-all duration-300 hover:shadow-[0_0_20px_rgba(198,167,94,0.4)]"
            >
              Contato
            </button>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0B0B0F] border-t border-[#1C1C22]">
          <div className="px-6 py-4 space-y-4">
            <button
              onClick={() => scrollToSection('home')}
              className="block w-full text-left text-white hover:text-[#C6A75E] transition-colors font-inter font-medium py-2"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('ecossistema')}
              className="block w-full text-left text-white hover:text-[#C6A75E] transition-colors font-inter font-medium py-2"
            >
              Ecossistema
            </button>
            <button
              onClick={() => scrollToSection('infraestrutura')}
              className="block w-full text-left text-white hover:text-[#C6A75E] transition-colors font-inter font-medium py-2"
            >
              Infraestrutura
            </button>
            <button
              onClick={() => scrollToSection('investimento')}
              className="block w-full text-left text-white hover:text-[#C6A75E] transition-colors font-inter font-medium py-2"
            >
              Investimento
            </button>
            <button
              onClick={() => scrollToSection('impacto')}
              className="block w-full text-left text-white hover:text-[#C6A75E] transition-colors font-inter font-medium py-2"
            >
              Impacto
            </button>
            <button
              onClick={() => scrollToSection('contato')}
              className="block w-full bg-[#C6A75E] text-[#0B0B0F] px-6 py-3 rounded-full font-inter font-semibold hover:bg-[#d4b76e] transition-all duration-300 text-center"
            >
              Contato
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
