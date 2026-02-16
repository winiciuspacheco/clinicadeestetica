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
        <div className="w-full md:w-1/2 p-8 md:p-24 flex flex-col justify-center bg-gray-50">
          <h2 className="font-display text-3xl md:text-4xl text-gray-800 mb-6">
            Você encontrou <br />
            <span className="text-primary italic">o lugar ideal.</span>
          </h2>
          <div className="flex flex-wrap gap-2 text-xs font-bold text-gray-400 mb-6 uppercase tracking-wider items-center">
            <a href="#clinica" onClick={(e) => scrollToSection(e, '#clinica')} className="hover:text-primary transition-colors cursor-pointer">Início</a>
            <span>•</span>
            <a href="#tratamentos" onClick={(e) => scrollToSection(e, '#tratamentos')} className="hover:text-primary transition-colors cursor-pointer">Tratamentos Corporais</a>
            <span>•</span>
            <a href="#tratamentos" onClick={(e) => scrollToSection(e, '#tratamentos')} className="hover:text-primary transition-colors cursor-pointer">Tratamentos Faciais</a>
            <span>•</span>
            <a href="#diferenciais" onClick={(e) => scrollToSection(e, '#diferenciais')} className="hover:text-primary transition-colors cursor-pointer">Equipe</a>
          </div>
          <p className="text-gray-600 mb-8">
            Tratamentos personalizados: aqui você e sua pele são únicos!
          </p>
          <a 
            href="https://wa.me/5541999345485"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold-accent text-white px-8 py-4 rounded-full font-bold shadow-md hover:bg-opacity-90 w-fit flex items-center gap-3 transition-transform hover:-translate-y-1"
          >
            <Sparkles size={24} />
            <div className="text-left">
              <div className="text-xs font-normal opacity-90 uppercase">
                Sua nova versão começa agora
              </div>
              <div className="text-sm">AGENDE SUA CONSULTA!</div>
            </div>
          </a>
        </div>
        <div className="w-full md:w-1/2 h-64 md:h-auto relative">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAZhqMfmNGb5ww67maUC16IyTl4WKE7brwCo3igjQ_OyPzgzJeh6x8ZvbJyUwVJB9R7D2OAvkL3p3RZK7yC3_sD0c0Lk1w2dZyjU74oijCUq-NDnim_cdOjLVLfbaJTUQM6YyVdLFxOTneIS-y6eRaZDK65RNAehx3_wFoRfmhA_dTSHMo27TpIcgCXLqLXqe680gjXNgPKsm-T1gwvxg3sHvC-9liQHbodDKYjUcvrOSKyuOqTVVomtYSQdRz7O-4HQ_MhcoCDiKu"
            alt="Doctor Portrait"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-white/80 to-transparent flex items-center justify-center pointer-events-none">
            <span className="transform rotate-90 whitespace-nowrap text-4xl md:text-6xl font-display text-gray-300 font-bold opacity-50 tracking-widest origin-center">
              myEsthetic
            </span>
          </div>
        </div>
      </section>

      <footer className="bg-gray-800 text-white pt-12 md:pt-16 pb-8 border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4 text-primary">
                <MapPin size={20} />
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
            <div>
              <div className="flex items-center gap-2 mb-4 text-primary">
                <Phone size={20} />
                <h4 className="font-bold uppercase tracking-wider text-sm">
                  Agendamentos:
                </h4>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-2">
                +55 (41) 99934-5485
              </p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-4 text-primary">
                <Clock size={20} />
                <h4 className="font-bold uppercase tracking-wider text-sm">
                  Horários:
                </h4>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Seg - Sex: 9:00 - 20:00<br />
                Sábados: 9:00 - 13:00<br />
                Domingos: Fechados
              </p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-4 text-primary">
                <ThumbsUp size={20} />
                <h4 className="font-bold uppercase tracking-wider text-sm">
                  Siga-nos:
                </h4>
              </div>
              <div className="flex flex-col gap-2">
                <a
                  href="https://www.instagram.com/myesthetic.curitiba/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-primary"></span>{' '}
                  @myesthetic.curitiba
                </a>
              </div>
              <div className="flex gap-4 mt-6">
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  <Facebook size={24} />
                </a>
                <a
                  href="https://www.instagram.com/myesthetic.curitiba/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  <Instagram size={24} />
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  <Camera size={24} />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-xs mb-4 md:mb-0">
              For My Esthetic - CNPJ 57.704.989/0001-31
            </p>
            <p className="text-gray-500 text-xs">
              SITE CRIADO E REFINADO POR WINICIUS PACHECO
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;