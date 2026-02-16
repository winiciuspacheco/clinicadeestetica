import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'A Clínica', href: '#clinica' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Tratamentos', href: '#tratamentos' },
    { name: 'Resultados', href: '#resultados' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-2' : 'bg-white py-3 md:py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="font-display text-2xl md:text-3xl text-primary font-bold italic">
              myEsthetic
            </a>
          </div>

          {/* Desktop Menu (Visible only on Large screens) */}
          <div className="hidden lg:flex space-x-6 items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-gray-600 hover:text-primary transition-colors text-sm uppercase tracking-wider font-semibold cursor-pointer"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex">
            <a
              href="https://wa.me/5541999345485"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary hover:bg-opacity-90 text-white px-6 py-2 rounded-full font-semibold shadow-md transition-all transform hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              Agendar Consulta
            </a>
          </div>

          {/* Mobile/Tablet Menu Button (Visible on screens smaller than Large) */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-primary transition-colors focus:outline-none p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet Menu Dropdown */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 max-h-[85vh] overflow-y-auto">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="block px-3 py-3 text-base font-medium text-gray-600 hover:text-primary hover:bg-gray-50 rounded-md cursor-pointer border-b border-gray-50 last:border-0"
              >
                {link.name}
              </a>
            ))}
            <div className="mt-4 pt-4 border-t border-gray-100">
              <a
                href="https://wa.me/5541999345485"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-primary text-white px-4 py-3 rounded-md font-bold cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                Agendar Consulta
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;