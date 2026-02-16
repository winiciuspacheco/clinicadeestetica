import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <header id="clinica" className="relative bg-surface-light overflow-hidden min-h-[90vh] md:min-h-0 flex items-center">
      <div className="absolute inset-0 z-0">
        {/* Gradiente mais forte no mobile para garantir leitura do texto */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent md:bg-gradient-to-r md:from-teal-50/90 md:to-transparent z-10"></div>
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5 }}
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuoVEr4VpjUU9SrjcXm5WsMfYtvZV7jY20j76HjuPmUFoqeevpSYDlrbglhkHniLusO0HL7Fjf-2aRk-qe3_a85tL3lWPa4U5M-I3P359p6MB2gfR8HqusQqbzBk9eMRs1ZSxhibGxUOTYc4tB5QW_1CNReDWj4zlXiU2Y58dcOr-46dRyLbZ9uRoRY1TdSQgFCqIDm4IqE-dGTLsPWxLRNlSknWgUpck8V1LSYZxTfLn3Nm__IoQJWmJBJyWt9erg4NWi139jP3wb"
          alt="Woman receiving facial treatment"
          className="w-full h-full object-cover object-center md:object-right-top"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-6 lg:px-8 py-12 md:py-32 lg:py-48 flex items-end md:items-center h-full">
        {/* Adjusted width for tablet: md:w-8/12 instead of 1/2 */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full md:w-8/12 lg:w-5/12 bg-white/90 backdrop-blur-md p-6 sm:p-8 md:p-10 lg:p-12 rounded-xl shadow-2xl border-l-4 border-primary mt-32 md:mt-0"
        >
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="font-display text-xs sm:text-sm md:text-base text-primary uppercase tracking-widest mb-2 font-bold"
          >
            Excelência Clínica
          </motion.h2>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-gray-800 mb-4 md:mb-6 leading-tight"
          >
            Muito mais que apenas <span className="italic text-primary">estética</span>.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-sm sm:text-base md:text-lg text-gray-700 mb-6 md:mb-8 font-light leading-relaxed"
          >
            Aqui você encontra verdadeiro conforto e expertise combinados para oferecer os melhores tratamentos faciais e corporais. Redescubra sua melhor versão.
          </motion.p>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            href="https://wa.me/5541999345485"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-primary text-white px-6 sm:px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl hover:bg-opacity-90 transition-all text-sm sm:text-lg w-full sm:w-auto"
          >
            Agende sua Consulta
            <ArrowRight className="ml-2 w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </header>
  );
};

export default Hero;