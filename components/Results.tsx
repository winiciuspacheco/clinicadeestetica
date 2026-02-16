import React from 'react';
import { ArrowLeftRight, Clock, Images } from 'lucide-react';
import { RESULTS } from '../constants';
import { Reveal } from './Reveal';

const Results: React.FC = () => {
  return (
    <section id="resultados" className="py-12 md:py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <Reveal>
            <span className="text-primary font-bold uppercase tracking-wider text-xs md:text-sm block mb-2">
              Resultados Reais
            </span>
            <h2 className="font-display text-3xl md:text-5xl text-gray-800 mb-6">
              Transformações que <span className="italic text-primary">inspiram</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="max-w-2xl mx-auto text-gray-600 text-sm md:text-base">
              Explore nossa galeria de casos antes e depois. Cada resultado reflete nosso compromisso com a beleza natural e a excelência técnica.
            </p>
          </Reveal>
        </div>

        {/* Added [&>*:last-child]:md:col-span-2 [&>*:last-child]:lg:col-span-1 to handle 3 items in 2 cols */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 [&>*:last-child]:md:col-span-2 [&>*:last-child]:lg:col-span-1">
          {RESULTS.map((result, index) => (
            <Reveal key={result.id} delay={index * 0.2}>
              <div
                className="bg-gray-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group"
              >
                {/* Before/After Split */}
                <div className="grid grid-cols-2 h-56 md:h-64 relative">
                  <div className="relative h-full border-r border-white/20">
                    <img
                      src={result.imageBefore}
                      alt={`Before ${result.title}`}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                    <div className="absolute bottom-3 left-3 bg-black/60 text-white text-[10px] md:text-xs font-bold px-2 py-1 rounded backdrop-blur-sm">
                      ANTES
                    </div>
                  </div>
                  <div className="relative h-full">
                    <img
                      src={result.imageAfter}
                      alt={`After ${result.title}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-3 right-3 bg-primary/90 text-white text-[10px] md:text-xs font-bold px-2 py-1 rounded backdrop-blur-sm shadow-sm">
                      DEPOIS
                    </div>
                  </div>
                  {/* Center Icon */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg text-primary border border-gray-100">
                    <ArrowLeftRight size={16} className="md:w-5 md:h-5" />
                  </div>
                </div>

                <div className="p-5 md:p-8">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-display text-lg md:text-xl font-bold text-gray-800">
                      {result.title}
                    </h3>
                    <span className="bg-teal-100 text-teal-800 text-[10px] md:text-xs px-2 py-1 rounded font-semibold uppercase">
                      {result.category}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed line-clamp-3">
                    {result.description}
                  </p>
                  <div className="flex items-center text-xs text-gray-500 font-medium uppercase tracking-wide">
                    <Clock className="w-3 h-3 mr-1" />
                    Recuperação: {result.recovery}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.5}>
          <div className="mt-10 md:mt-12 text-center">
            <a
              href="#"
              className="inline-flex items-center px-6 py-3 border border-transparent text-sm md:text-base font-medium rounded-full shadow-sm text-white bg-primary hover:bg-primary-dark transition-all duration-300 hover:-translate-y-1"
            >
              Ver Galeria Completa
              <Images className="ml-2 w-4 h-4 md:w-5 md:h-5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Results;