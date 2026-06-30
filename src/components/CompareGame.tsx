import React, { useState } from 'react';
import { ORGANELLES } from '../data';
import { Organelle, EducationLevel } from '../types';
import { playSuccessSound, playErrorSound, playCheerSound } from '../utils/audio';
import { RefreshCw, CheckCircle, XCircle, Sparkles, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

interface CompareGameProps {
  educationLevel: EducationLevel;
}

export const CompareGame: React.FC<CompareGameProps> = ({ educationLevel }) => {
  // Shuffle or take unique set of organelles for sorting
  const [shuffledList, setShuffledList] = useState<Organelle[]>(() => 
    [...ORGANELLES].sort(() => Math.random() - 0.5)
  );
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [sortedCount, setSortedCount] = useState<number>(0);
  const [checkedAnswer, setCheckedAnswer] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [streak, setStreak] = useState<number>(0);

  const activeOrganelle = shuffledList[currentIndex];
  const isFinished = sortedCount === shuffledList.length;

  const handleCategorySort = (category: 'eukaryote' | 'prokaryote' | 'both') => {
    if (showExplanation) return; // Prevent double-clicks

    setSelectedCategory(category);
    const correctCategory = activeOrganelle.category;

    if (category === correctCategory) {
      setScore(prev => prev + 1);
      setStreak(prev => prev + 1);
      setCheckedAnswer('correct');
      playSuccessSound();
    } else {
      setStreak(0);
      setCheckedAnswer('incorrect');
      playErrorSound();
    }

    setSortedCount(prev => prev + 1);
    setShowExplanation(true);

    if (sortedCount + 1 === shuffledList.length) {
      playCheerSound();
    }
  };

  const handleNext = () => {
    setSelectedCategory(null);
    setCheckedAnswer(null);
    setShowExplanation(false);
    setCurrentIndex(prev => prev + 1);
  };

  const handleRestart = () => {
    setShuffledList([...ORGANELLES].sort(() => Math.random() - 0.5));
    setCurrentIndex(0);
    setScore(0);
    setSortedCount(0);
    setCheckedAnswer(null);
    setSelectedCategory(null);
    setShowExplanation(false);
    setStreak(0);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-[2rem] border border-slate-200/80 shadow-sm p-6 md:p-8 overflow-hidden">
      <div className="flex items-center justify-between border-b pb-4 mb-6 border-slate-100">
        <div>
          <h3 className="text-lg font-black text-slate-800 flex items-center gap-1.5 font-display">
            <Sparkles className="w-5 h-5 text-teal-500 animate-pulse" />
            Laboratório de Classificação
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Classifique onde cada componente celular pertence na árvore da vida!
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-2.5 py-1 bg-teal-50 text-teal-700 rounded-full border border-teal-100 flex items-center gap-1 font-mono">
            🔥 Sequência: {streak}
          </span>
          <button
            onClick={handleRestart}
            className="p-1.5 hover:bg-slate-50 border border-slate-200 rounded-xl transition text-slate-400 hover:text-slate-600"
            title="Reiniciar Desafio"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {isFinished ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-8 flex flex-col items-center gap-5"
        >
          <div className="w-16 h-16 bg-teal-50 text-teal-605 rounded-full flex items-center justify-center shadow-md animate-pulse font-bold text-2xl border border-teal-200">
            🏆
          </div>

          <div>
            <h4 className="text-xl font-black text-slate-800 font-display">Classificação Concluída!</h4>
            <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto font-sans">
              Você classificou corretamente <strong>{score} de {shuffledList.length}</strong> organelas celulares!
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 space-y-2 text-xs text-left max-w-xs w-full font-sans">
            <div className="flex justify-between">
              <span className="text-slate-400">Cartas Verificadas:</span>
              <span className="font-semibold text-slate-700 font-mono">{shuffledList.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400 font-medium">Respostas Corretas:</span>
              <span className="font-bold text-emerald-600 font-mono">{score} ({Math.round((score / shuffledList.length) * 100)}%)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400 font-medium">Ranking Escolar:</span>
              <span className="font-bold text-teal-605">
                {score === shuffledList.length ? '🌟 Citologista Líder 🌟' : score > 10 ? '🔬 Patologista Assistente' : '📚 Estudante de Biologia'}
              </span>
            </div>
          </div>

          <button
            onClick={handleRestart}
            className="bg-teal-500 text-white rounded-xl px-6 py-2.5 text-xs font-bold hover:bg-teal-600 shadow transition-all duration-250 active:scale-95 font-display"
          >
            Jogar com Outro Baralho
          </button>
        </motion.div>
      ) : (
        <div className="space-y-6 font-sans">
          {/* Progress bar container */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-400 font-mono">
              <span className="capitalize">Carta {currentIndex + 1} de {shuffledList.length}</span>
              <span>Placar: {score}</span>
            </div>
            <div className="h-2 bg-slate-100 w-full rounded-full overflow-hidden">
              <div
                className="h-full bg-teal-500 transition-all duration-305"
                style={{ width: `${((currentIndex) / shuffledList.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Current organelle card */}
          <motion.div
            key={activeOrganelle.id}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#f8fafc] border border-slate-200/65 rounded-[2rem] p-6 shadow-inner flex flex-col items-center text-center relative gap-4 min-h-[160px]"
          >
            {/* Hologram style layout */}
            <div
              className="w-4 h-4 rounded-full absolute top-5 left-5 border border-white shadow"
              style={{ backgroundColor: activeOrganelle.color }}
            ></div>

            <div>
              <span className="text-[10px] text-slate-405 font-extrabold tracking-widest uppercase bg-slate-200/50 px-2.5 py-0.5 rounded-full mb-1.5 inline-block font-mono">
                Estrutura para Classificar
              </span>
              <h4 className="text-2xl font-black text-slate-800 tracking-tight font-display">{activeOrganelle.name}</h4>
              <p className="text-xs text-teal-605 font-bold mt-0.5 flex items-center justify-center gap-1 font-display">
                <BookOpen className="w-3.5 h-3.5 text-teal-505" /> Analogia: "{activeOrganelle.analogy}"
              </p>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed max-w-md font-sans">
              {educationLevel === 'primary' ? activeOrganelle.simpleDescription : activeOrganelle.advancedDescription}
            </p>
          </motion.div>

          {/* Verification / Answer reveal screen */}
          {showExplanation ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className={`p-4 rounded-2xl border flex flex-col gap-2.5 text-xs transition shadow-sm ${
                checkedAnswer === 'correct'
                  ? 'bg-emerald-50 border-emerald-100 text-emerald-800'
                  : 'bg-rose-50 border-rose-100 text-rose-800'
              }`}
            >
              <div className="flex items-center gap-2">
                {checkedAnswer === 'correct' ? (
                  <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                )}
                <span className="font-extrabold text-sm uppercase tracking-wider font-display">
                  {checkedAnswer === 'correct' ? 'Classificação Correta!' : 'Erro de Classificação!'}
                </span>
              </div>

              <p className="leading-relaxed">
                A estrutura <strong>{activeOrganelle.name}</strong> é classificada como{' '}
                <span className="font-bold underline">
                  {activeOrganelle.category === 'both'
                    ? 'Presente em Ambas as Células'
                    : activeOrganelle.category === 'eukaryote'
                    ? 'Apenas em Eucariontes'
                    : 'Apenas em Procariontes'}
                </span>
                .
              </p>

              <p className="opacity-90 leading-relaxed bg-white/40 p-2.5 rounded-lg border border-teal-100">
                {educationLevel === 'primary'
                  ? `💡 Curiosidade Didática: ${activeOrganelle.simpleDescription} ${
                      activeOrganelle.category === 'both'
                        ? 'Bactérias, plantas e organismos animais precisam de instruções ou alimento, por isso compartilham essa estrutura!'
                        : activeOrganelle.category === 'eukaryote'
                        ? 'As células de plantas e animais são altamente complexas (Eucariontes) e por isso necessitam dessas partes extras.'
                        : 'Bactérias são minúsculas e simples (Procariontes). Elas flutuam livremente em líquidos ou solos!'
                    }`
                  : `🔬 Nota Biológica: ${activeOrganelle.advancedDescription}`}
              </p>

              <button
                onClick={handleNext}
                className="mt-1 font-bold text-white bg-teal-500 hover:bg-teal-600 py-2 rounded-xl transition shadow flex items-center justify-center gap-1 self-end px-5 font-display"
              >
                Próxima Estrutura &rarr;
              </button>
            </motion.div>
          ) : (
            /* Categorized buttons tree */
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-2 font-display">
              <button
                onClick={() => handleCategorySort('eukaryote')}
                className="flex flex-col items-center p-3 text-center rounded-2xl border border-blue-200 bg-blue-50/70 text-blue-900 font-extrabold text-xs hover:bg-blue-100/90 transition shadow-sm active:scale-95"
              >
                <span className="text-xl mb-1">🦁🌴</span>
                Apenas Eucariontes
                <span className="text-[10px] text-blue-450 font-semibold font-sans mt-1">Animais e Plantas</span>
              </button>

              <button
                onClick={() => handleCategorySort('both')}
                className="flex flex-col items-center p-3 text-center rounded-2xl border border-teal-250 bg-teal-50/70 text-teal-950 font-extrabold text-xs hover:bg-teal-100/90 transition shadow-sm active:scale-95"
              >
                <span className="text-xl mb-1">🔗</span>
                Em Ambos os Grupos
                <span className="text-[10px] text-teal-600 font-semibold font-sans mt-1">Universal nos tipos celulares</span>
              </button>

              <button
                onClick={() => handleCategorySort('prokaryote')}
                className="flex flex-col items-center p-3 text-center rounded-2xl border border-amber-200 bg-amber-50/70 text-amber-900 font-extrabold text-xs hover:bg-amber-100/90 transition shadow-sm active:scale-95"
              >
                <span className="text-xl mb-1">🦠</span>
                Apenas Procariontes
                <span className="text-[10px] text-amber-600 font-semibold font-sans mt-1">Cápsulas bacterianas</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
