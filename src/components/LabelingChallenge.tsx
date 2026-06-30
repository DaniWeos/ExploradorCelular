import React, { useState, useEffect } from 'react';
import { CellType, Organelle } from '../types';
import { ORGANELLES } from '../data';
import { CellVisualizer } from './CellVisualizer';
import { playSuccessSound, playErrorSound, playCheerSound } from '../utils/audio';
import { Award, RotateCcw, AlertCircle, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface LabelingChallengeProps {
  cellType: CellType;
  onBackToStudy: () => void;
}

export const LabelingChallenge: React.FC<LabelingChallengeProps> = ({
  cellType,
  onBackToStudy
}) => {
  const eligibleOrganelles = ORGANELLES.filter(o => o.foundIn[cellType]);
  
  const [selectedWordId, setSelectedWordId] = useState<string | null>(null);
  const [correctLabels, setCorrectLabels] = useState<string[]>([]);
  const [mistakesCount, setMistakesCount] = useState<number>(0);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{ text: string; isCorrect: boolean } | null>(null);

  // Restart the game when cell type changes
  useEffect(() => {
    resetGame();
  }, [cellType]);

  const resetGame = () => {
    setSelectedWordId(null);
    setCorrectLabels([]);
    setMistakesCount(0);
    setIsGameOver(false);
    setFeedback(null);
  };

  const handleWordSelect = (id: string) => {
    if (correctLabels.includes(id)) return;
    setSelectedWordId(id);
    setFeedback(null);
  };

  const handleTargetClick = (organelleId: string) => {
    if (!selectedWordId) {
      setFeedback({
        text: '👉 Por favor, selecione primeiro uma das cartas com nomes abaixo!',
        isCorrect: false
      });
      playErrorSound();
      return;
    }

    if (correctLabels.includes(organelleId)) return;

    if (selectedWordId === organelleId) {
      // Correct!
      const updated = [...correctLabels, organelleId];
      setCorrectLabels(updated);
      setSelectedWordId(null);
      setFeedback({
        text: `✨ Excelente! Você rotulou corretamente a organela **${ORGANELLES.find(o => o.id === organelleId)?.name}**!`,
        isCorrect: true
      });
      playSuccessSound();

      // Check if finished
      if (updated.length === eligibleOrganelles.length) {
        setIsGameOver(true);
        playCheerSound();
      }
    } else {
      // Incorrect guess
      setMistakesCount(prev => prev + 1);
      setFeedback({
        text: `❌ Ops! Esse não é o lugar correto para a organela **${ORGANELLES.find(o => o.id === selectedWordId)?.name}**. Tente novamente!`,
        isCorrect: false
      });
      playErrorSound();
    }
  };

  // Calculate stars based on mistakes
  const getStarRating = () => {
    if (mistakesCount === 0) return 3;
    if (mistakesCount <= 2) return 2;
    return 1;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Interactive Visual canvas columns (7 out of 12) */}
      <div className="lg:col-span-7 flex flex-col items-center">
        <h3 className="text-lg font-bold text-slate-850 mb-2 capitalize text-center flex items-center gap-1.5 font-display">
          <Sparkles className="w-5 h-5 text-indigo-500 animate-pulse" />
          Rotular a {cellType === 'bacterium' ? 'Célula Bacteriana' : cellType === 'animal' ? 'Célula Animal' : 'Célula Vegetal'}
        </h3>
        <p className="text-xs text-slate-500 mb-4 text-center max-w-sm font-sans">
          Selecione uma organela no baralho abaixo e clique no ponto <span className="text-emerald-500 font-bold font-mono">?</span> correspondente no diagrama!
        </p>

        <CellVisualizer
          cellType={cellType}
          selectedOrganelleId={selectedWordId}
          onSelectOrganelle={() => {}} // Not used in game mode
          gameMode={true}
          correctLabels={correctLabels}
          onLabelTargetClick={handleTargetClick}
        />
      </div>

      {/* Control panel & word bank columns (5 out of 12) */}
      <div className="lg:col-span-5 flex flex-col gap-5 h-full justify-between">
        {/* Game status cardboard (Bento style) */}
        <div id="game_status_container" className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between border-b pb-3 mb-3 border-slate-100">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">Resultados do Laboratório</span>
            <button
              onClick={resetGame}
              className="text-xs font-bold text-teal-605 hover:text-teal-800 flex items-center gap-1 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reiniciar Desafio
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <span className="block text-slate-400 text-[10px] uppercase font-bold tracking-wider">Marcadas</span>
              <span className="text-2xl font-black text-teal-600">
                {correctLabels.length} / {eligibleOrganelles.length}
              </span>
            </div>
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <span className="block text-slate-400 text-[10px] uppercase font-bold tracking-wider">Erros</span>
              <span className={`text-2xl font-black ${mistakesCount > 3 ? 'text-rose-500' : 'text-slate-700'}`}>
                {mistakesCount}
              </span>
            </div>
          </div>

          {/* Feedback prompt banner */}
          <div className="mt-4">
            {feedback ? (
              <div
                className={`p-3.5 rounded-xl border flex items-start gap-2.5 text-xs ${
                  feedback.isCorrect
                    ? 'bg-emerald-50 border-emerald-100 text-emerald-850'
                    : 'bg-amber-50 border-amber-100 text-amber-800'
                } transition-all duration-300 animate-slide-in`}
              >
                <AlertCircle className={`w-4 h-4 mt-0.5 shrink-0 ${feedback.isCorrect ? 'text-emerald-500' : 'text-amber-500'}`} />
                <span dangerouslySetInnerHTML={{ __html: feedback.text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>') }}></span>
              </div>
            ) : (
              <div className="p-3.5 rounded-2xl bg-teal-50/50 border border-teal-100 text-teal-850 text-xs text-center font-bold">
                🎯 Selecione uma carta com nome no baralho abaixo para apontar seu alvo!
              </div>
            )}
          </div>
        </div>

        {/* Game completion modal styled box (Bento Style) */}
        {isGameOver ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 text-white p-6 rounded-[2rem] text-center shadow-xl flex flex-col items-center gap-4 border border-slate-800"
          >
            <div className="w-16 h-16 bg-teal-400 text-slate-900 rounded-full flex items-center justify-center shadow-lg transform -rotate-12 font-bold text-2xl">
              🎓
            </div>

            <div>
              <h4 className="text-xl font-black tracking-tight text-teal-300 font-display">Biólogo Incrível!</h4>
              <p className="text-xs text-slate-300 mt-1">
                Você rotulou com sucesso todo o modelo celular de {cellType === 'bacterium' ? 'bactéria' : cellType === 'animal' ? 'animal' : 'planta'}!
              </p>
            </div>

            {/* Stars rating illustration */}
            <div className="flex gap-2.5 my-1">
              {[1, 2, 3].map(star => (
                <span
                  key={star}
                  className={`text-3xl ${
                    star <= getStarRating() ? 'text-amber-400 scale-110 drop-shadow-md animate-bounce' : 'text-slate-800'
                  }`}
                  style={{ animationDelay: `${star * 150}ms` }}
                >
                  ★
                </span>
              ))}
            </div>

            <div className="text-xs font-mono text-teal-300 bg-black/25 px-4 py-1.5 rounded-full">
              Placar final: {mistakesCount === 0 ? '✨ DESEMPENHO PERFEITO! ✨' : `Apenas ${mistakesCount} erro(s)!`}
            </div>

            <div className="flex gap-3 w-full mt-2">
              <button
                onClick={resetGame}
                className="w-1/2 text-xs py-2.5 bg-slate-800 text-white hover:bg-slate-700 active:bg-slate-850 font-bold rounded-xl border border-slate-750 transition font-display"
              >
                Jogar Novamente
              </button>
              <button
                onClick={onBackToStudy}
                className="w-1/2 text-xs py-2.5 bg-teal-500 text-white hover:bg-teal-600 active:bg-teal-750 font-black rounded-xl transition shadow font-display"
              >
                Voltar ao Lab
              </button>
            </div>
          </motion.div>
        ) : (
          /* Word cards deck */
          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-bold text-slate-405 uppercase tracking-widest px-1 font-mono">Baralho de Palavras das Organelas</span>
            <div className="flex flex-wrap gap-2.5 p-1">
              {eligibleOrganelles.map(organelle => {
                const isCorrect = correctLabels.includes(organelle.id);
                const isSelected = selectedWordId === organelle.id;

                return (
                  <button
                    key={organelle.id}
                    disabled={isCorrect}
                    onClick={() => handleWordSelect(organelle.id)}
                    className={`px-4.5 py-2.5 text-xs font-bold rounded-2xl border select-none transition-all duration-200 ${
                      isCorrect
                        ? 'bg-slate-100 border-slate-200 text-slate-350 cursor-not-allowed line-through'
                        : isSelected
                        ? 'bg-teal-500 border-teal-600 text-white shadow-lg shadow-teal-100 ring-2 ring-teal-400 rotate-1 scale-105'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50 shadow-sm'
                    }`}
                  >
                    {organelle.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
