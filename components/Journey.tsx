import React from 'react';
import { MessageCircle } from 'lucide-react';
import { STEPS } from '../constants';
import { Reveal } from './Reveal';

const Journey: React.FC = () => {
  return (
    <section id="faq" className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl text-gray-800 mb-2">
              Será sua <span className="italic text-primary">primeira visita</span> na myEsthetic?
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-gray-600 font-light">
              Descubra como será sua experiência:
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {STEPS.map((step, index) => (
            <Reveal key={step.id} delay={index * 0.2} direction={index % 2 === 0 ? "left" : "right"}>
              <div className="flex gap-4 md:gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-primary/30 flex items-center justify-center text-primary bg-primary/5">
                    <step.icon size={28} className="md:w-8 md:h-8" />
                  </div>
                </div>
                <div>
                  <h3 className="font-display text-lg md:text-xl font-bold text-gray-800 italic mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.6}>
          <div className="mt-12 md:mt-16 text-center">
            <a 
              href="https://wa.me/5541999345485"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold-accent hover:bg-opacity-90 text-white font-bold py-4 px-8 md:px-10 rounded-full shadow-lg transition-transform transform hover:-translate-y-1 inline-flex items-center mx-auto gap-3 text-sm md:text-base"
            >
              Clique aqui para agendar sua primeira consulta conosco!
              <MessageCircle className="w-5 h-5" />
            </a>
            <p className="mt-4 text-xs text-primary uppercase tracking-widest font-bold">
              Atendimento Acolhedor e Humanizado
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Journey;