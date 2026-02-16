import React, { useRef, useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { FACIAL_TREATMENTS, BODY_TREATMENTS } from '../constants';
import { Reveal } from './Reveal';

// Hook to handle auto-scrolling logic
const useAutoScroll = (ref: React.RefObject<HTMLDivElement>, intervalTime: number = 3000) => {
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const handleAutoScroll = () => {
      if (isPaused) return;
      // If content fits within container, no need to scroll
      if (container.scrollWidth <= container.clientWidth) return;

      const { scrollLeft, scrollWidth, clientWidth } = container;
      // Check if we are near the end (allow small tolerance)
      const isAtEnd = scrollLeft + clientWidth >= scrollWidth - 10;

      if (isAtEnd) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        // Scroll approximately one card width
        // Use first element width if available, otherwise fallback to 300
        const cardWidth = container.firstElementChild?.getBoundingClientRect().width || 300;
        const gap = 16; // md:gap-4 is 1rem (16px) or gap-8 (32px).
        container.scrollBy({ left: cardWidth + gap, behavior: 'smooth' });
      }
    };

    const timer = setInterval(handleAutoScroll, intervalTime);
    return () => clearInterval(timer);
  }, [ref, isPaused, intervalTime]);

  return {
    onMouseEnter: () => setIsPaused(true),
    onMouseLeave: () => setIsPaused(false),
    onTouchStart: () => setIsPaused(true),
    onTouchEnd: () => setIsPaused(false)
  };
};

// Hook to handle mouse drag scrolling (drag-to-scroll)
const useDragScroll = (ref: React.RefObject<HTMLDivElement>) => {
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const onMouseDown = (e: React.MouseEvent) => {
    if (!ref.current) return;
    setIsDragging(true);
    setStartX(e.pageX - ref.current.offsetLeft);
    setScrollLeft(ref.current.scrollLeft);
    
    // Visual and functional updates for dragging
    ref.current.style.cursor = 'grabbing';
    ref.current.style.scrollSnapType = 'none'; // Disable snap for smooth dragging
    ref.current.style.userSelect = 'none'; // Prevent text selection
  };

  const stopDragging = () => {
    if (!isDragging || !ref.current) return;
    setIsDragging(false);
    
    // Restore styles
    ref.current.style.cursor = 'grab';
    ref.current.style.scrollSnapType = 'x mandatory'; // Re-enable snap
    ref.current.style.removeProperty('user-select');
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !ref.current) return;
    e.preventDefault();
    const x = e.pageX - ref.current.offsetLeft;
    const walk = (x - startX) * 2; // Scroll speed multiplier
    ref.current.scrollLeft = scrollLeft - walk;
  };

  return {
    onMouseDown,
    onMouseUp: stopDragging,
    onMouseLeave: stopDragging,
    onMouseMove
  };
};

const Treatments: React.FC = () => {
  const facialScrollRef = useRef<HTMLDivElement>(null);
  const bodyScrollRef = useRef<HTMLDivElement>(null);
  
  const [activeFacialIndex, setActiveFacialIndex] = useState(0);
  const [activeBodyIndex, setActiveBodyIndex] = useState(0);

  const facialAutoScroll = useAutoScroll(facialScrollRef, 3500);
  const bodyAutoScroll = useAutoScroll(bodyScrollRef, 4000);

  const facialDrag = useDragScroll(facialScrollRef);
  const bodyDrag = useDragScroll(bodyScrollRef);

  const scroll = (ref: React.RefObject<HTMLDivElement>, direction: 'left' | 'right') => {
    if (ref.current) {
      const scrollAmount = 350; 
      if (direction === 'left') {
        ref.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        ref.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  const scrollToIndex = (ref: React.RefObject<HTMLDivElement>, index: number) => {
    if (ref.current) {
      const card = ref.current.firstElementChild;
      if (card) {
        const cardWidth = card.getBoundingClientRect().width;
        const gap = 16; 
        ref.current.scrollTo({
          left: index * (cardWidth + gap),
          behavior: 'smooth'
        });
      }
    }
  };

  const handleScrollUpdate = (e: React.UIEvent<HTMLDivElement>, setIndex: (i: number) => void) => {
    const container = e.currentTarget;
    const card = container.firstElementChild;
    if (card) {
      const cardWidth = card.getBoundingClientRect().width;
      const gap = 16;
      // Calculate index based on scroll position
      const newIndex = Math.round(container.scrollLeft / (cardWidth + gap));
      setIndex(newIndex);
    }
  };

  return (
    <>
      {/* Facial Treatments */}
      <section id="tratamentos" className="py-12 md:py-20 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-16">
            <Reveal>
              <h2 className="font-display text-3xl md:text-5xl text-gray-800 mb-4 italic">
                Tratamentos Faciais
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="max-w-2xl mx-auto text-gray-600 text-sm md:text-base px-2">
                Mais do que suavizar linhas ou definir contornos, nossos protocolos de tratamento facial promovem a saúde da pele e a autoestima.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.4}>
            <div className="relative group">
              {/* Navigation Buttons (Desktop only) */}
              <button
                onClick={() => scroll(facialScrollRef, 'left')}
                className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 z-10 bg-white text-primary p-3 rounded-full shadow-lg hover:bg-primary hover:text-white transition-all opacity-0 group-hover:opacity-100 disabled:opacity-0"
                aria-label="Scroll left"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={() => scroll(facialScrollRef, 'right')}
                className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 z-10 bg-white text-primary p-3 rounded-full shadow-lg hover:bg-primary hover:text-white transition-all opacity-0 group-hover:opacity-100 disabled:opacity-0"
                aria-label="Scroll right"
              >
                <ChevronRight size={24} />
              </button>

              {/* Carousel Container */}
              <div
                ref={facialScrollRef}
                onScroll={(e) => handleScrollUpdate(e, setActiveFacialIndex)}
                
                // Event Handlers for Drag
                onMouseDown={facialDrag.onMouseDown}
                onMouseUp={facialDrag.onMouseUp}
                onMouseMove={facialDrag.onMouseMove}
                
                // Event Handlers for AutoScroll + Drag Cleanup
                onMouseEnter={facialAutoScroll.onMouseEnter}
                onMouseLeave={(e) => {
                  facialAutoScroll.onMouseLeave();
                  facialDrag.onMouseLeave();
                }}
                onTouchStart={facialAutoScroll.onTouchStart}
                onTouchEnd={facialAutoScroll.onTouchEnd}

                className="flex overflow-x-auto gap-4 sm:gap-6 md:gap-8 pb-8 snap-x snap-mandatory no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 scroll-pl-4 sm:scroll-pl-6 touch-pan-x cursor-grab"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {FACIAL_TREATMENTS.map((item) => (
                  <div
                    key={item.id}
                    className="w-[85vw] xs:w-[320px] sm:w-[360px] md:w-[400px] lg:w-[350px] flex-shrink-0 snap-center group/card bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 flex flex-col select-none"
                  >
                    <div className="relative h-64 overflow-hidden shrink-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-700 pointer-events-none"
                        draggable={false}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
                    </div>
                    <div className="p-6 text-center relative flex flex-col flex-grow">
                      <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-primary text-white p-3 rounded-full shadow-lg border-4 border-white">
                        {item.icon && <item.icon size={24} />}
                      </div>
                      <h3 className="font-display text-lg font-bold text-gray-800 uppercase tracking-wide mb-3 mt-6 px-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600 font-light leading-relaxed mb-4 flex-grow">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination Dots */}
              <div className="flex justify-center gap-2 mt-2">
                {FACIAL_TREATMENTS.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => scrollToIndex(facialScrollRef, index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      activeFacialIndex === index 
                        ? 'bg-primary w-6' 
                        : 'bg-gray-300 hover:bg-primary/50'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Body Treatments */}
      <section className="py-12 md:py-20 bg-teal-50 relative overflow-hidden">
        {/* Background blob decoration */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-primary opacity-5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-10 md:mb-16">
            <Reveal>
              <h2 className="font-display text-3xl md:text-5xl text-gray-800 mb-4 italic">
                Tratamentos Corporais
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="max-w-2xl mx-auto text-gray-600 text-sm md:text-base">
                Com tecnologias avançadas e protocolos personalizados, trabalhamos na redução de medidas, firmeza da pele, drenagem linfática e depilação definitiva.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.4}>
            <div className="relative group">
              {/* Navigation Buttons (Enabled on Desktop now) */}
              <button
                onClick={() => scroll(bodyScrollRef, 'left')}
                className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 z-10 bg-white text-primary p-3 rounded-full shadow-lg hover:bg-primary hover:text-white transition-all opacity-0 group-hover:opacity-100 disabled:opacity-0"
                aria-label="Scroll left"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={() => scroll(bodyScrollRef, 'right')}
                className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 z-10 bg-white text-primary p-3 rounded-full shadow-lg hover:bg-primary hover:text-white transition-all opacity-0 group-hover:opacity-100 disabled:opacity-0"
                aria-label="Scroll right"
              >
                <ChevronRight size={24} />
              </button>

              <div 
                ref={bodyScrollRef}
                onScroll={(e) => handleScrollUpdate(e, setActiveBodyIndex)}

                // Event Handlers for Drag
                onMouseDown={bodyDrag.onMouseDown}
                onMouseUp={bodyDrag.onMouseUp}
                onMouseMove={bodyDrag.onMouseMove}

                // Event Handlers for AutoScroll + Drag Cleanup
                onMouseEnter={bodyAutoScroll.onMouseEnter}
                onMouseLeave={(e) => {
                  bodyAutoScroll.onMouseLeave();
                  bodyDrag.onMouseLeave();
                }}
                onTouchStart={bodyAutoScroll.onTouchStart}
                onTouchEnd={bodyAutoScroll.onTouchEnd}

                className="flex overflow-x-auto gap-4 sm:gap-6 md:gap-8 pb-8 snap-x snap-mandatory no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 scroll-pl-4 sm:scroll-pl-6 touch-pan-x cursor-grab"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {BODY_TREATMENTS.map((item) => (
                  <div
                    key={item.id}
                    className="w-[85vw] xs:w-[320px] sm:w-[360px] md:w-[400px] lg:w-[350px] flex-shrink-0 snap-center group/card bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 flex flex-col select-none"
                  >
                    <div className="relative h-64 overflow-hidden shrink-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-700 pointer-events-none"
                        draggable={false}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
                    </div>
                    <div className="p-6 text-center relative flex flex-col flex-grow">
                      {item.icon && (
                        <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-primary text-white p-3 rounded-full shadow-lg border-4 border-white">
                           <item.icon size={24} />
                        </div>
                      )}
                      <h3 className="font-display text-lg font-bold text-gray-800 uppercase tracking-wide mb-3 mt-6 px-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600 font-light leading-relaxed mb-4 flex-grow">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

               {/* Pagination Dots - Enabled for all sizes */}
               <div className="flex justify-center gap-2 mt-2">
                {BODY_TREATMENTS.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => scrollToIndex(bodyScrollRef, index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      activeBodyIndex === index 
                        ? 'bg-primary w-6' 
                        : 'bg-gray-300 hover:bg-primary/50'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default Treatments;