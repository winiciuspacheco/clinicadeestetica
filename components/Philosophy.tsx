import React from 'react';
import { PHILOSOPHY_IMAGES } from '../constants';
import { Reveal } from './Reveal';

const Philosophy: React.FC = () => {
  const words = ["técnica", "bem-estar", "beleza", "cuidado", "acolhimento", "autoestima"];

  return (
    <>
      <section id="diferenciais" className="py-12 md:py-24 text-center px-4 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl text-gray-800 mb-4">
              Nossos tratamentos são um convite para você <br />
              <span className="italic text-primary">redescobrir o bem-estar</span> em seu próprio corpo.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="w-16 h-1 bg-primary mx-auto my-6"></div>
          </Reveal>
          <Reveal delay={0.4}>
            <p className="text-gray-600 italic text-lg">
              Queremos que você se olhe no espelho e reconheça, em cada traço, a versão mais radiante de si mesma.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Ticker / Words strip */}
      <div className="bg-primary/10 border-y border-primary/20 overflow-hidden py-4 md:py-6">
        <div className="flex w-full group">
          <div className="flex min-w-full shrink-0 justify-around items-center animate-infinite-scroll gap-8 px-8 group-hover:[animation-play-state:paused]">
            {words.map((word, i) => (
              <span key={i} className="text-primary font-display italic text-lg md:text-2xl font-medium whitespace-nowrap">
                {word}
              </span>
            ))}
          </div>
          <div className="flex min-w-full shrink-0 justify-around items-center animate-infinite-scroll gap-8 px-8 group-hover:[animation-play-state:paused]" aria-hidden="true">
            {words.map((word, i) => (
              <span key={`dup-${i}`} className="text-primary font-display italic text-lg md:text-2xl font-medium whitespace-nowrap">
                {word}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
        {PHILOSOPHY_IMAGES.map((img, index) => (
          <div key={index} className="overflow-hidden group">
            <Reveal delay={index * 0.2} direction="up" className="h-full">
              <img
                src={img}
                alt={`Philosophy ${index + 1}`}
                referrerPolicy="no-referrer"
                className="w-full h-64 md:h-80 object-cover hover:scale-105 transition-transform duration-700"
              />
            </Reveal>
          </div>
        ))}
      </div>
    </>
  );
};

export default Philosophy;