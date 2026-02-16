import React from 'react';
import { Sparkles, MapPin, Phone, Clock, ThumbsUp, Instagram, Facebook, Camera } from 'lucide-react';

const Footer: React.FC = () => {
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
  };

  return (
    <>
      <section id="contato" className="flex flex-col md:flex-row bg-white">
        <div className="w-full md:w-1/2 p-8 md:p-16 lg:p-24 flex flex-col justify-center bg-gray-50">
          <h2 className="font-display text-3xl md:text-4xl text-gray-800 mb-6 leading-tight">
            Você encontrou <br />
            <span className="text-primary italic">o lugar ideal.</span>
          </h2>
          <div className="flex flex-wrap gap-x-2 gap-y-2 text-xs font-bold text-gray-400 mb-6 uppercase tracking-wider items-center">
            <a href="#clinica" onClick={(e) => scrollToSection(e, '#clinica')} className="hover:text-primary transition-colors cursor-pointer">Início</a>
            <span className="hidden sm:inline">•</span>
            <a href="#tratamentos" onClick={(e) => scrollToSection(e, '#tratamentos')} className="hover:text-primary transition-colors cursor-pointer">Tratamentos Corporais</a>
            <span className="hidden sm:inline">•</span>
            <a href="#tratamentos" onClick={(e) => scrollToSection(e, '#tratamentos')} className="hover:text-primary transition-colors cursor-pointer">Tratamentos Faciais</a>
            <span className="hidden sm:inline">•</span>
            <a href="#diferenciais" onClick={(e) => scrollToSection(e, '#diferenciais')} className="hover:text-primary transition-colors cursor-pointer">Equipe</a>
          </div>
          <p className="text-gray-600 mb-8 max-w-md">
            Tratamentos personalizados: aqui você e sua pele são únicos!
          </p>
          <a 
            href="https://wa.me/5541999345485"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold-accent text-white px-8 py-4 rounded-full font-bold shadow-md hover:bg-opacity-90 w-fit flex items-center gap-3 transition-transform hover:-translate-y-1 group"
          >
            <Sparkles size={24} className="group-hover:animate-pulse" />
            <div className="text-left">
              <div className="text-xs font-normal opacity-90 uppercase tracking-wide">
                Sua nova versão começa agora
              </div>
              <div className="text-sm tracking-wide">AGENDE SUA CONSULTA!</div>
            </div>
          </a>
        </div>
        <div className="w-full md:w-1/2 h-64 md:h-auto min-h-[300px] relative">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAZhqMfmNGb5ww67maUC16IyTl4WKE7brwCo3igjQ_OyPzgzJeh6x8ZvbJyUwVJB9R7D2OAvkL3p3RZK7yC3_sD0c0Lk1w2dZyjU74oijCUq-NDnim_cdOjLVLfbaJTUQM6YyVdLFxOTneIS-y6eRaZDK65RNAehx3_wFoRfmhA_dTSHMo27TpIcgCXLqLXqe680gjXNgPKsm-T1gwvxg3sHvC-9liQHbodDKYjUcvrOSKyuOqTVVomtYSQdRz7O-4HQ_MhcoCDiKu"
            alt="Doctor Portrait"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute right-0 top-0 h-full w-16 md:w-24 bg-gradient-to-l from-white/80 to-transparent flex items-center justify-center pointer-events-none">
            <span className="transform rotate-90 whitespace-nowrap text-4xl md:text-6xl font-display text-gray-300 font-bold opacity-50 tracking-widest origin-center">
              myEsthetic
            </span>
          </div>
        </div>
      </section>

      <footer className="bg-gray-800 text-white pt-12 md:pt-16 pb-8 border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Grid Layout Adjustment: 
              - 1 col on mobile 
              - 2 cols on small tablets (sm) -> Better use of space than 1 long column
              - 4 cols on desktop (lg)
          */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-8 lg:gap-12 mb-12">
            
            {/* Column 1: Address */}
            <div className="flex flex-col items-start">
              <div className="flex items-center gap-2 mb-4 text-primary">
                <MapPin size={20} className="shrink-0" />
                <h4 className="font-bold uppercase tracking-wider text-sm">
                  Endereço:
                </h4>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                R. Cel. Francisco de Paula Moura Britto, 890<br />
                Bacacheri, Curitiba - PR<br />
                82520-570
              </p>
            </div>

            {/* Column 2: Scheduling */}
            <div className="flex flex-col items-start">
              <div className="flex items-center gap-2 mb-4 text-primary">
                <Phone size={20} className="shrink-0" />
                <h4 className="font-bold uppercase tracking-wider text-sm">
                  Agendamentos:
                </h4>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-1">
                WhatsApp e Telefone:
              </p>
              <a 
                href="https://wa.me/5541999345485"
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-primary transition-colors font-medium text-lg"
              >
                +55 (41) 99934-5485
              </a>
            </div>

            {/* Column 3: Hours */}
            <div className="flex flex-col items-start">
              <div className="flex items-center gap-2 mb-4 text-primary">
                <Clock size={20} className="shrink-0" />
                <h4 className="font-bold uppercase tracking-wider text-sm">
                  Horários:
                </h4>
              </div>
              <ul className="text-gray-400 text-sm leading-relaxed space-y-1">
                <li className="flex justify-between w-full max-w-[200px]">
                  <span>Seg - Sex:</span>
                  <span className="text-white">9:00 - 20:00</span>
                </li>
                <li className="flex justify-between w-full max-w-[200px]">
                  <span>Sábados:</span>
                  <span className="text-white">9:00 - 13:00</span>
                </li>
                <li className="flex justify-between w-full max-w-[200px]">
                  <span>Domingos:</span>
                  <span className="text-gray-500">Fechados</span>
                </li>
              </ul>
            </div>

            {/* Column 4: Social */}
            <div className="flex flex-col items-start">
              <div className="flex items-center gap-2 mb-4 text-primary">
                <ThumbsUp size={20} className="shrink-0" />
                <h4 className="font-bold uppercase tracking-wider text-sm">
                  Siga-nos:
                </h4>
              </div>
              <div className="flex flex-col gap-3">
                <a
                  href="https://www.instagram.com/myesthetic.curitiba/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors text-sm flex items-center gap-2 group"
                >
                  <span className="w-2 h-2 rounded-full bg-primary group-hover:scale-125 transition-transform"></span>
                  @myesthetic.curitiba
                </a>
              </div>
              <div className="flex gap-4 mt-6">
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors p-2 bg-gray-700/50 rounded-full hover:bg-gray-700"
                  aria-label="Facebook"
                >
                  <Facebook size={20} />
                </a>
                <a
                  href="https://www.instagram.com/myesthetic.curitiba/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-primary transition-colors p-2 bg-gray-700/50 rounded-full hover:bg-gray-700"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors p-2 bg-gray-700/50 rounded-full hover:bg-gray-700"
                  aria-label="Galeria"
                >
                  <Camera size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
            <p className="text-gray-500 text-xs">
              For My Esthetic - CNPJ 57.704.989/0001-31
            </p>
            <p className="text-gray-500 text-xs font-medium">
              SITE CRIADO E REFINADO POR <span className="text-gray-400">WINICIUS PACHECO</span>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;