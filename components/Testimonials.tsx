import React from 'react';
import { Star, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../constants';
import { Reveal } from './Reveal';

const Testimonials: React.FC = () => {
  return (
    <section className="py-16 md:py-20 bg-primary/5">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <Reveal>
          <div className="inline-block p-3 rounded-xl border border-gold-accent mb-6">
            <div className="flex text-gold-accent gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill="#c5a47e" className="text-gold-accent" />
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <h2 className="font-display text-3xl md:text-4xl text-gray-800 mb-4">
            O que dizem nossas <span className="italic text-primary">pacientes</span>
          </h2>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="text-sm text-gray-500 mb-8 max-w-lg mx-auto">
            Desde o primeiro contato, você terá a certeza de que será uma experiência única. Deixe suas inseguranças para trás e saiba que pode contar com nossa equipe!
          </p>
        </Reveal>

        {TESTIMONIALS.map((testimonial, index) => (
          <Reveal key={testimonial.id} delay={0.4 + (index * 0.1)}>
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl relative mt-10">
              <span className="absolute top-0 left-0 transform -translate-x-4 -translate-y-4 text-6xl text-primary opacity-20 font-serif leading-none">
                "
              </span>
              <p className="text-lg text-gray-700 italic mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div className="font-bold text-gray-900">- {testimonial.author}</div>
              <div className="text-xs text-gray-500 uppercase mt-1">
                {testimonial.procedure}
              </div>
            </div>
          </Reveal>
        ))}

        <Reveal delay={0.6}>
          <div className="mt-8">
            <a
              href="https://wa.me/5541999345485"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-gray-600 font-bold hover:text-primary transition-colors"
            >
              Eu quero agendar minha consulta! <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Testimonials;