import React from 'react';
import { motion } from 'motion/react';
import { Dna, Microscope, Play, ChevronRight, BookOpen } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center relative overflow-hidden font-sans">
      {/* Background decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-teal-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
      
      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e1e38_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12 flex flex-col items-center text-center">
        
        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-slate-800/80 border border-slate-700 backdrop-blur-sm px-4 py-1.5 rounded-full mb-8 inline-flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
          <span className="text-[10px] font-bold tracking-widest text-teal-300 uppercase font-mono">
            Laboratório Virtual 3D
          </span>
        </motion.div>

        {/* Main Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-24 h-24 bg-gradient-to-br from-teal-400 to-blue-500 rounded-3xl flex items-center justify-center shadow-xl shadow-teal-900/30 mb-8 border border-teal-300/30"
        >
          <Dna className="w-12 h-12 text-white" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-5xl md:text-7xl font-black text-white tracking-tight font-display mb-6 leading-tight"
        >
          Explorador <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">Celular</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-lg md:text-xl text-slate-300 max-w-2xl mb-12 leading-relaxed"
        >
          Mergulhe no mundo microscópico e descubra os segredos da vida. Inspecione células interativas, rotule suas organelas e aprenda através de analogias do dia a dia.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <button
            onClick={onStart}
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-teal-500 hover:bg-teal-400 text-white rounded-2xl font-bold text-lg transition-all duration-300 shadow-[0_0_40px_-10px_rgba(45,212,191,0.5)] hover:shadow-[0_0_60px_-15px_rgba(45,212,191,0.6)] hover:-translate-y-1"
          >
            <Microscope className="w-6 h-6" />
            <span>Iniciar Exploração</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>

        {/* Bottom Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 text-left w-full max-w-4xl border-t border-slate-800 pt-12"
        >
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center shrink-0">
              <span className="text-xl">🦁</span>
            </div>
            <div>
              <h3 className="text-white font-bold mb-1">Modelos 3D</h3>
              <p className="text-slate-400 text-xs leading-relaxed">Células animal, vegetal e bacteriana ricamente detalhadas.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center shrink-0">
              <span className="text-xl">🎓</span>
            </div>
            <div>
              <h3 className="text-white font-bold mb-1">Dois Níveis</h3>
              <p className="text-slate-400 text-xs leading-relaxed">Conteúdo adaptado para o ensino fundamental e médio.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center shrink-0">
              <span className="text-xl">🎮</span>
            </div>
            <div>
              <h3 className="text-white font-bold mb-1">Gamificação</h3>
              <p className="text-slate-400 text-xs leading-relaxed">Fixe o conhecimento com quizzes de rotulagem interativos.</p>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};
