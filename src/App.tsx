import { useState } from 'react';
import { CellType, AppTab, EducationLevel } from './types';
import { ORGANELLES, FACTS_SHUFFLE } from './data';
import { CellVisualizer } from './components/CellVisualizer';
import { LabelingChallenge } from './components/LabelingChallenge';
import { CompareGame } from './components/CompareGame';
import { LandingPage } from './components/LandingPage';
import { playTapSound, playSuccessSound } from './utils/audio';
import {
  Compass,
  Award,
  BookOpen,
  Info,
  Volume2,
  Tablet,
  Maximize2,
  ChevronRight,
  Search,
  Dna,
  Layers,
  HelpCircle,
  Lightbulb,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // Application entry state
  const [hasStarted, setHasStarted] = useState<boolean>(false);

  // Navigation & configuration states
  const [activeTab, setActiveTab] = useState<AppTab>('explore');
  const [educationLevel, setEducationLevel] = useState<EducationLevel>('primary');
  const [cellType, setCellType] = useState<CellType>('animal');
  const [selectedOrganelleId, setSelectedOrganelleId] = useState<string | null>(null);

  // Custom device frame emulator for classroom engagement
  const [isTabletPreview, setIsTabletPreview] = useState<boolean>(false);

  // Trivia facts states
  const [factIndex, setFactIndex] = useState<number>(0);

  // Glossary search term
  const [glossarySearch, setGlossarySearch] = useState<string>('');

  // Toast "em breve"
  const [showComingSoon, setShowComingSoon] = useState<boolean>(false);

  const triggerComingSoon = () => {
    setShowComingSoon(true);
    setTimeout(() => setShowComingSoon(false), 2500);
  };

  const currentFact = FACTS_SHUFFLE[factIndex];
  const activeOrganelle = ORGANELLES.find(o => o.id === selectedOrganelleId);

  const handleOrganelleSelect = (id: string) => {
    setSelectedOrganelleId(id);
  };

  const handleTabChange = (tab: AppTab) => {
    setActiveTab(tab);
    setSelectedOrganelleId(null);
    playTapSound();
  };

  const toggleEducationLevel = (level: EducationLevel) => {
    if (level === 'secondary') {
      triggerComingSoon();
      return;
    }
    setEducationLevel(level);
    playSuccessSound();
  };

  const cycleFact = () => {
    setFactIndex((prev) => (prev + 1) % FACTS_SHUFFLE.length);
    playTapSound();
  };

  // Cell Type Overview statistics for study guide when no organelle is highlighted
  const renderCellOverview = () => {
    const list = ORGANELLES.filter(o => o.foundIn[cellType]);

    const getOverviewsBody = () => {
      switch (cellType) {
        case 'animal':
          return (
            <div className="space-y-4 animate-slide-in">
              <div className="flex items-center gap-2.5">
                <span className="text-3xl">🦁</span>
                <div>
                  <h4 className="text-md font-bold text-slate-800 font-display">Célula Animal Eucarionte</h4>
                  <p className="text-[11px] font-semibold text-sky-600 uppercase font-mono tracking-wider">Estrutura complexa e organizada</p>
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">
                As células animais são estruturas complexas que formam os tecidos de animais, humanos e insetos. Ao contrário das bactérias simples, elas possuem seções internas especializadas e protegidas por membranas para organizar suas tarefas químicas internas.
              </p>
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 space-y-2 text-xs">
                <h5 className="font-bold text-slate-705 text-[11px] uppercase tracking-wider">Características Principais</h5>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                    <span className="text-emerald-500">✔</span> Núcleo Verdadeiro
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400 line-through">
                    <span>✘</span> Parede Celular Rígida
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                    <span className="text-emerald-500">✔</span> Mitocôndrias
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400 line-through">
                    <span>✘</span> Cloroplastos
                  </div>
                </div>
              </div>
            </div>
          );
        case 'plant':
          return (
            <div className="space-y-4 animate-slide-in">
              <div className="flex items-center gap-2.5">
                <span className="text-3xl">🌴</span>
                <div>
                  <h4 className="text-md font-bold text-slate-800 font-display">Célula Vegetal Eucarionte</h4>
                  <p className="text-[11px] font-semibold text-emerald-600 uppercase font-mono tracking-wider">Arquitetura reforçada e energia solar</p>
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">
                As células vegetais compartilham muitas partes com as células animais, mas possuem adaptações incríveis como Paredes Celulares rígidas de celulose que ajudam as plantas a ficarem em pé, além de Cloroplastos geradores de energia solar.
              </p>
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 space-y-2 text-xs">
                <h5 className="font-bold text-slate-705 text-[11px] uppercase tracking-wider">Características Principais</h5>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                    <span className="text-emerald-500">✔</span> Núcleo Verdadeiro
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                    <span className="text-emerald-500">✔</span> Parede Celular Rígida
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                    <span className="text-emerald-500">✔</span> Grande Vacúolo
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                    <span className="text-emerald-500">✔</span> Cloroplastos
                  </div>
                </div>
              </div>
            </div>
          );
        case 'bacterium':
          return (
            <div className="space-y-4 animate-slide-in">
              <div className="flex items-center gap-2.5">
                <span className="text-3xl">🦠</span>
                <div>
                  <h4 className="text-md font-bold text-slate-800 font-display">Bactéria Procarionte</h4>
                  <p className="text-[11px] font-semibold text-amber-600 uppercase font-mono tracking-wider">Exploradores ágeis com DNA livre</p>
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">
                Os procariontes são as formas de vida mais antigas, simples e resistentes do planeta! Eles não possuem estruturas internas envoltas por membranas como os eucariontes. Em vez disso, seu DNA fica flutuando diretamente no citoplasma.
              </p>
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 space-y-2 text-xs">
                <h5 className="font-bold text-slate-705 text-[11px] uppercase tracking-wider">Características Principais</h5>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="flex items-center gap-1.5 text-slate-400 line-through">
                    <span>✘</span> Núcleo Verdadeiro
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                    <span className="text-emerald-500">✔</span> Cápsula/Parede Firme
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400 line-through">
                    <span>✘</span> Mitocôndrias
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                    <span className="text-emerald-500">✔</span> Ribossomos
                  </div>
                </div>
              </div>
            </div>
          );
      }
    };

    return (
      <div className="space-y-5">
        {getOverviewsBody()}
        
        {/* Clickable Index of Organelles - SELECTION FROM TEXT FEATURE */}
        <div className="pt-4 border-t border-slate-100 space-y-3">
          <div>
            <h5 className="font-extrabold text-slate-705 text-[11px] uppercase tracking-wider flex items-center gap-1.5 font-display">
              <span className="text-teal-555">🔬</span> Partes da Célula (Clique para ver no modelo):
            </h5>
            <p className="text-[10px] text-slate-400">
              Escolha qualquer componente abaixo para realçar seu formato e ler sua explicação!
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {list.map(org => (
              <button
                key={org.id}
                onClick={() => handleOrganelleSelect(org.id)}
                className="flex items-center gap-2.5 p-2 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-350 hover:shadow-sm active:scale-95 transition-all duration-200 text-left group"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm"
                  style={{ backgroundColor: org.color }}
                ></span>
                <div className="min-w-0">
                  <span className="block text-xs font-bold text-slate-750 group-hover:text-teal-600 truncate transition-colors">
                    {org.name}
                  </span>
                  <span className="block text-[9px] text-slate-400 truncate">
                    {org.analogy.split(' / ')[0].replace(/"/g, '')}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const filteredGlossary = ORGANELLES.filter(o => {
    const search = glossarySearch.toLowerCase();
    return (
      o.name.toLowerCase().includes(search) ||
      o.simpleDescription.toLowerCase().includes(search) ||
      o.analogy.toLowerCase().includes(search)
    );
  });

  const renderAppContent = () => (
    <div className="w-full flex flex-col min-h-screen bg-[#f8fafc] text-slate-900 font-sans p-4 md:p-6 lg:p-8 relative">

      {/* Toast "em breve" */}
      {showComingSoon && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-slate-800 text-white text-xs font-semibold px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2 animate-fade-in pointer-events-none">
          <span>🚧</span> Ensino Médio está sendo preparado — em breve!
        </div>
      )}
      
      {/* APP TOP DASHBOARD HEADER - Elegant Floating Bento Card */}
      <header className="bg-white border border-slate-200/80 px-6 py-4 rounded-[2rem] shadow-sm mb-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-5">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-500 text-white rounded-2xl flex items-center justify-center shadow-md shadow-teal-100 border border-teal-400">
              <Dna className="w-5 h-5 animate-pulse text-white" />
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight text-slate-800 font-display">EXPLORADOR CELULAR</h1>
              <p className="text-[10px] text-teal-600 uppercase font-mono tracking-wider font-bold">Laboratório Interativo de Ciências</p>
            </div>
          </div>

          {/* Classroom Grade Toggle Selector */}
          <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-2xl border border-slate-200 shadow-inner">
            <button
              onClick={() => toggleEducationLevel('primary')}
              className={`flex items-center gap-1.5 px-4.5 py-2 text-xs font-bold rounded-xl transition ${
                educationLevel === 'primary'
                  ? 'bg-white text-teal-700 shadow border border-teal-100'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              🧒 Ensino Fundamental
            </button>
            <button
              onClick={() => toggleEducationLevel('secondary')}
              className={`flex items-center gap-1.5 px-4.5 py-2 text-xs font-bold rounded-xl transition ${
                educationLevel === 'secondary'
                  ? 'bg-white text-teal-700 shadow border border-teal-100'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              🔬 Ensino Médio
            </button>
          </div>

          {/* Quick Tab selectors */}
          <nav className="flex flex-wrap items-center justify-center gap-1.5 border border-slate-200 p-1.5 rounded-2xl bg-slate-50/50">
            <button
              onClick={() => handleTabChange('explore')}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                activeTab === 'explore'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-200/50'
              }`}
            >
              <Compass className="w-4 h-4" /> Explorar
            </button>
            <button
              onClick={() => handleTabChange('quiz')}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                activeTab === 'quiz'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-200/50'
              }`}
            >
              <Award className="w-4 h-4" /> Rotulagem
            </button>
            <button
              onClick={() => handleTabChange('compare')}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                activeTab === 'compare'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-200/50'
              }`}
            >
              <Layers className="w-4 h-4" /> Classificação
            </button>
            <button
              onClick={() => handleTabChange('dictionary')}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                activeTab === 'dictionary'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-200/50'
              }`}
            >
              <BookOpen className="w-4 h-4" /> Manual das Organelas
            </button>
          </nav>
        </div>
      </header>

      {/* VIEWPORT BODY CONTROLLERS */}
      <main className="flex-grow max-w-7xl w-full mx-auto space-y-6">
        
        {/* TAB 1: CELL LAB DISSECTION */}
        {activeTab === 'explore' && (
          <div className="space-y-6">
            {/* Cell Family Selectors (Bento grid cells layout) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <button
                onClick={() => { setCellType('animal'); setSelectedOrganelleId(null); playTapSound(); }}
                className={`flex flex-col items-start p-5 rounded-3xl border-2 text-left transition-all duration-300 relative overflow-hidden ${
                  cellType === 'animal'
                    ? 'bg-gradient-to-br from-blue-50/90 to-sky-50/60 border-blue-500 text-blue-900 ring-4 ring-blue-100 shadow-md'
                    : 'bg-white border-slate-200/80 text-slate-600 hover:border-slate-300 hover:bg-slate-50 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">🦁</span>
                  <h3 className="font-extrabold text-sm tracking-tight font-display text-slate-800">Célula Animal</h3>
                </div>
                <p className="text-xs text-slate-500 leading-snug">
                  Modelo eucarionte complexo contendo núcleo, mitocôndrias, complexo de Golgi e lisossomos. Sem parede celular.
                </p>
                <span className="mt-4 text-[10px] font-mono font-bold tracking-wider uppercase text-blue-600">
                  {cellType === 'animal' ? '● Alvo Ativo' : 'Selecionar Modelo'}
                </span>
              </button>

              <button
                onClick={() => { setCellType('plant'); setSelectedOrganelleId(null); playTapSound(); }}
                className={`flex flex-col items-start p-5 rounded-3xl border-2 text-left transition-all duration-300 relative overflow-hidden ${
                  cellType === 'plant'
                    ? 'bg-gradient-to-br from-emerald-50/90 to-green-50/60 border-emerald-500 text-emerald-900 ring-4 ring-emerald-100 shadow-md'
                    : 'bg-white border-slate-200/80 text-slate-600 hover:border-slate-300 hover:bg-slate-50 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">🌳</span>
                  <h3 className="font-extrabold text-sm tracking-tight font-display text-slate-800">Célula Vegetal</h3>
                </div>
                <p className="text-xs text-slate-500 leading-snug">
                  Estrutura eucarionte rígida com paredes de celulose, grande vacúolo de armazenamento e cloroplastos fotossintéticos.
                </p>
                <span className="mt-4 text-[10px] font-mono font-bold tracking-wider uppercase text-emerald-600">
                  {cellType === 'plant' ? '● Alvo Ativo' : 'Selecionar Modelo'}
                </span>
              </button>

              <button
                onClick={() => { setCellType('bacterium'); setSelectedOrganelleId(null); playTapSound(); }}
                className={`flex flex-col items-start p-5 rounded-3xl border-2 text-left transition-all duration-300 relative overflow-hidden ${
                  cellType === 'bacterium'
                    ? 'bg-gradient-to-br from-amber-50/90 to-yellow-50/60 border-amber-500 text-amber-950 ring-4 ring-amber-100 shadow-md'
                    : 'bg-white border-slate-200/80 text-slate-600 hover:border-slate-300 hover:bg-slate-50 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">🦠</span>
                  <h3 className="font-extrabold text-sm tracking-tight font-display text-slate-800">Bactéria</h3>
                </div>
                <p className="text-xs text-slate-500 leading-snug">
                  Procarionte unicelular antigo com cápsula protetora, pelos superficiais (pili) e DNA livre flutuante.
                </p>
                <span className="mt-4 text-[10px] font-mono font-bold tracking-wider uppercase text-amber-600">
                  {cellType === 'bacterium' ? '● Alvo Ativo' : 'Selecionar Modelo'}
                </span>
              </button>
            </div>

            {/* Split Screen Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column: SVG interactive canvas (Bento style) */}
              <div className="lg:col-span-6 bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm flex flex-col items-center">
                <div className="w-full flex items-center justify-between mb-4 border-b pb-3 border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-teal-500 animate-ping"></span>
                    <span className="w-2 h-2 rounded-full bg-teal-500 absolute"></span>
                    <span className="text-xs font-bold text-slate-450 uppercase tracking-widest font-mono pl-1">Microscópio Interativo</span>
                  </div>
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-slate-200"></span>
                    <span className="w-2 h-2 rounded-full bg-slate-300"></span>
                    <span className="w-2 h-2 rounded-full bg-slate-400"></span>
                  </div>
                </div>

                <CellVisualizer
                  cellType={cellType}
                  selectedOrganelleId={selectedOrganelleId}
                  onSelectOrganelle={handleOrganelleSelect}
                />

                <div className="mt-4 text-center">
                  <p className="text-[10px] text-slate-400 font-medium italic">
                    💡 Clique diretamente nas partes coloridas da célula para inspecionar suas funções!
                  </p>
                </div>
              </div>

              {/* Right Column: Educational analyzer details card (Bento style) */}
              <div className="lg:col-span-6 bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm min-h-[480px] flex flex-col justify-between">
                
                <AnimatePresence mode="wait">
                  {activeOrganelle ? (
                    <motion.div
                      key={activeOrganelle.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-6"
                    >
                      {/* Organelle Title & Badge */}
                      <div className="flex items-start justify-between border-b pb-4 border-slate-100">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-2xl font-black text-slate-800 tracking-tight font-display">
                              {activeOrganelle.name}
                            </h3>
                            <button
                              onClick={() => {
                                const audio = new SpeechSynthesisUtterance(activeOrganelle.name);
                                audio.lang = 'pt-BR';
                                window.speechSynthesis?.speak(audio);
                              }}
                              className="p-1 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-indigo-600 transition"
                              title="Pronunciar Palavra"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </div>
                          
                          <span
                            className="inline-block mt-1.5 text-[9px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                            style={{
                              backgroundColor: `${activeOrganelle.color}15`,
                              color: activeOrganelle.color
                            }}
                          >
                            {activeOrganelle.category === 'both'
                              ? 'Estrutura Universal (Todas as Células)'
                              : activeOrganelle.category === 'eukaryote'
                              ? 'Exclusivo de Eucariontes (Célula Complexa)'
                              : 'Exclusivo de Procariontes (Bactéria)'}
                          </span>
                        </div>
                        <button
                          onClick={() => setSelectedOrganelleId(null)}
                          className="text-xs text-slate-400 hover:text-slate-600 font-semibold font-mono"
                        >
                          Limpar Seleção &times;
                        </button>
                      </div>

                      {/* Analogy callout banner */}
                      <div className="p-4 bg-amber-50/60 border border-amber-100 rounded-2xl flex items-start gap-3">
                        <span className="text-2xl mt-0.5">💡</span>
                        <div>
                          <h5 className="text-[11px] font-extrabold text-amber-800 uppercase tracking-wider font-mono">Analogia Escolar</h5>
                          <p className="text-sm font-bold text-slate-800 font-display mt-0.5 leading-relaxed">
                            "{activeOrganelle.analogy}"
                          </p>
                        </div>
                      </div>

                      {/* Simple vs Advanced description block */}
                      <div className="space-y-2">
                        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest block font-mono">
                          {educationLevel === 'primary' ? 'Explicação Didática (Ensino Fundamental)' : 'Detalhes Científicos (Ensino Médio)'}
                        </span>
                        <p className="text-sm text-slate-500 leading-relaxed bg-slate-50/50 p-4 rounded-xl border border-slate-100 font-sans">
                          {educationLevel === 'primary' ? activeOrganelle.simpleDescription : activeOrganelle.advancedDescription}
                        </p>
                      </div>

                      {/* Found-In checklist summary */}
                      <div className="bg-slate-50/60 rounded-xl p-3.5 border border-slate-100 space-y-2">
                        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest block font-mono">Encontrada nestes tipos celulares</span>
                        <div className="grid grid-cols-3 gap-3 text-xs">
                          <div className="flex items-center gap-1.5">
                            {activeOrganelle.foundIn.animal ? (
                              <CheckCircle className="w-4 h-4 text-emerald-500" />
                            ) : (
                              <XCircle className="w-4 h-4 text-slate-300" />
                            )}
                            <span className={activeOrganelle.foundIn.animal ? 'text-slate-700 font-bold' : 'text-slate-400 line-through'}>Animal</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            {activeOrganelle.foundIn.plant ? (
                              <CheckCircle className="w-4 h-4 text-emerald-500" />
                            ) : (
                              <XCircle className="w-4 h-4 text-slate-300" />
                            )}
                            <span className={activeOrganelle.foundIn.plant ? 'text-slate-700 font-bold' : 'text-slate-400 line-through'}>Vegetal</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            {activeOrganelle.foundIn.bacterium ? (
                              <CheckCircle className="w-4 h-4 text-emerald-500" />
                            ) : (
                              <XCircle className="w-4 h-4 text-slate-300" />
                            )}
                            <span className={activeOrganelle.foundIn.bacterium ? 'text-slate-700 font-bold' : 'text-slate-400 line-through'}>Bactéria</span>
                          </div>
                        </div>
                      </div>

                      {/* Interactive Organelle quick switcher */}
                      <div className="pt-3 border-t border-slate-150 space-y-2">
                        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest block font-mono">Navegar entre outras estruturas:</span>
                        <div className="flex flex-wrap gap-1.5 max-h-[88px] overflow-y-auto pr-1">
                          {ORGANELLES.filter(o => o.foundIn[cellType]).map(org => {
                            const isSelected = org.id === activeOrganelle.id;
                            return (
                              <button
                                key={org.id}
                                onClick={() => handleOrganelleSelect(org.id)}
                                className={`px-2.5 py-1 text-[11px] font-bold rounded-xl border transition-all duration-200 active:scale-95 flex items-center ${
                                  isSelected
                                    ? 'bg-teal-500 text-white border-teal-600 shadow-sm ring-2 ring-teal-200'
                                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-800'
                                }`}
                              >
                                <span
                                  className="inline-block w-2 h-2 rounded-full mr-1.5 shrink-0"
                                  style={{ backgroundColor: org.color }}
                                ></span>
                                <span>{org.name}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    renderCellOverview()
                  )}
                </AnimatePresence>

                {/* Switcher help footer */}
                <div className="border-t pt-4 mt-6 border-slate-100 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono">Baralho Educacional v1.2</span>
                  <button
                    onClick={() => {
                      // pick random organelle for student search
                      const available = ORGANELLES.filter(o => o.foundIn[cellType]);
                      const rand = available[Math.floor(Math.random() * available.length)];
                      handleOrganelleSelect(rand.id);
                    }}
                    className="text-teal-600 hover:text-teal-800 font-extrabold flex items-center gap-1 font-display"
                  >
                    Analisar Próxima Aleatória <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>

            {/* Microscopic Discovery Facts Bar (Premium Bento block) */}
            <div className="bg-slate-900 text-white rounded-[2rem] p-6 shadow-lg border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-2xl pointer-events-none"></div>
              <div className="flex items-center gap-4.5 z-10">
                <span className="text-3xl bg-slate-800 border border-slate-700/85 p-3 rounded-2xl shadow animate-subtle-bounce flex items-center justify-center shrink-0">
                  {currentFact.icon}
                </span>
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-teal-400 font-mono flex items-center gap-1">
                    <Lightbulb className="w-3.5 h-3.5 text-teal-400" /> Curiosidade do Microscópio
                  </span>
                  <h4 className="text-base font-black font-display text-white mt-0.5">{currentFact.title}</h4>
                  <p className="text-xs text-slate-300 mt-1 max-w-3xl leading-relaxed">{currentFact.text}</p>
                </div>
              </div>
              <button
                onClick={cycleFact}
                className="bg-teal-500 hover:bg-teal-600 active:scale-95 text-xs text-white px-5 py-3 rounded-xl font-bold transition shrink-0 shadow-md shadow-teal-900/20 border border-teal-400 z-10 font-display"
              >
                Próximo Fato &rarr;
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: INTERACTIVE LABELING LAB */}
        {activeTab === 'quiz' && (
          <div className="space-y-6 animate-slide-in">
            {/* Cell toggle for quiz block (Bento style) */}
            <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm flex items-center justify-between flex-wrap gap-4">
              <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider font-mono pl-2">Selecione o modelo celular para o desafio:</span>
              <div className="flex gap-2">
                <button
                  onClick={() => { setCellType('animal'); playTapSound(); }}
                  className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                    cellType === 'animal' ? 'bg-slate-900 text-white shadow-md' : 'bg-slate-100/50 text-slate-600 hover:text-slate-800 border border-slate-200/60'
                  }`}
                >
                  🦁 Animal
                </button>
                <button
                  onClick={() => { setCellType('plant'); playTapSound(); }}
                  className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                    cellType === 'plant' ? 'bg-slate-900 text-white shadow-md' : 'bg-slate-100/50 text-slate-600 hover:text-slate-800 border border-slate-200/60'
                  }`}
                >
                  🌳 Vegetal
                </button>
                <button
                  onClick={() => { setCellType('bacterium'); playTapSound(); }}
                  className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                    cellType === 'bacterium' ? 'bg-slate-900 text-white shadow-md' : 'bg-slate-100/50 text-slate-600 hover:text-slate-800 border border-slate-200/60'
                  }`}
                >
                  🦠 Bactéria
                </button>
              </div>
            </div>

            <LabelingChallenge cellType={cellType} onBackToStudy={() => handleTabChange('explore')} />
          </div>
        )}

        {/* TAB 3: SORTING LAB COMPARATIVE GAME */}
        {activeTab === 'compare' && (
          <CompareGame educationLevel={educationLevel} />
        )}

        {/* TAB 4: COMPREHENSIVE CITOLOGY HANDBOOK */}
        {activeTab === 'dictionary' && (
          <div className="space-y-6 animate-slide-in">
            {/* Search and control header - Bento Style */}
            <div className="bg-white p-5 rounded-[2rem] border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-black text-slate-800 font-display">Manual de Organelas</h3>
                <p className="text-xs text-slate-400 mt-0.5">Busca rápida para todas as estruturas celulares encontradas nos domínios da vida.</p>
              </div>
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Buscar termos (ex: cérebro, gelatina, parede)..."
                  value={glossarySearch}
                  onChange={(e) => setGlossarySearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-400 text-slate-700"
                />
              </div>
            </div>

            {/* Table or Cards of indexes */}
            {filteredGlossary.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredGlossary.map(organelle => (
                  <div
                    key={organelle.id}
                    className="bg-white border border-slate-200/80 rounded-[1.75rem] p-5 hover:border-slate-350 hover:shadow-md transition duration-200 flex flex-col justify-between gap-4 shadow-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <h4 className="text-base font-black text-slate-850 font-display">{organelle.name}</h4>
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-white shadow-sm ring-2 ring-slate-100"
                          style={{ backgroundColor: organelle.color }}
                        ></span>
                      </div>
                      
                      <span className="text-[10px] font-bold text-teal-600 uppercase font-mono mt-1 inline-block">
                        {organelle.category === 'both' ? 'Estrutura Universal' : organelle.category === 'eukaryote' ? 'Exclusivo de Eucariontes' : 'Exclusivo de Procariontes'}
                      </span>

                      <p className="text-xs font-semibold text-slate-705 bg-teal-50 border border-teal-100/50 px-3 py-2 rounded-xl my-2.5 leading-relaxed">
                        Metáfora: "{organelle.analogy}"
                      </p>

                      <p className="text-xs text-slate-500 leading-relaxed mt-2 font-sans">
                        {educationLevel === 'primary' ? organelle.simpleDescription : organelle.advancedDescription}
                      </p>
                    </div>

                    <div className="border-t pt-2.5 border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                      <span>Roteiro de estudo interativo</span>
                      <button
                        onClick={() => {
                          const matchingCells = Object.keys(organelle.foundIn).filter(
                            key => organelle.foundIn[key as CellType]
                          ) as CellType[];
                          if (matchingCells.length > 0) {
                            setCellType(matchingCells[0]);
                          }
                          setSelectedOrganelleId(organelle.id);
                          handleTabChange('explore');
                        }}
                        className="text-teal-600 font-extrabold hover:text-teal-800"
                      >
                        Inspecionar no Laboratório &rarr;
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 text-slate-400 shadow-inner">
                <HelpCircle className="w-12 h-12 mx-auto text-slate-300 animate-bounce" />
                <h4 className="text-md font-bold mt-3 text-slate-700 font-display">Nenhuma organela corresponde à busca!</h4>
                <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto font-sans">Tente digitar um nome ou categoria simplificada (ex: mitocôndria, membrana, DNA ou parede celular).</p>
              </div>
            )}
          </div>
        )}

      </main>

      {/* FOOTER OF WEB APP */}
      <footer className="bg-slate-900 text-slate-400 text-center py-6 px-4 border-t border-slate-850 mt-12 rounded-[2rem]">
        <p className="text-[11px] uppercase tracking-widest font-mono text-slate-400">
          🔬 Explorador Celular - Desenvolvido para Tablets Escolares e Lousas Digitais
        </p>
        <p className="text-[10px] text-slate-500 mt-1 font-sans">
          Projetado estaticamente para navegadores modernos e sistemas de ensino. Áudio sintetizado de forma nativa.
        </p>
      </footer>
    </div>
  );

  if (!hasStarted) {
    return (
      <LandingPage
        onStart={() => {
          setHasStarted(true);
          playSuccessSound();
        }}
      />
    );
  }

  return (
    <div className="bg-slate-100 min-h-screen">
      
      {/* Emulator framework wrapper button */}
      <div className="bg-indigo-950 text-white px-6 py-2.5 border-b border-indigo-900 flex items-center justify-between text-xs">
        <span className="font-mono text-[10px] tracking-wider text-indigo-300 font-bold uppercase flex items-center gap-1.5">
          <Tablet className="w-4 h-4 text-indigo-400" /> SIMULADOR DE DISPOSITIVO ESCOLAR
        </span>
        <div className="flex items-center gap-3">
          <span className="text-[11px] text-slate-300 hidden md:inline">
            Alterne a visualização para simular a tela de tablets escolares Android:
          </span>
          <button
            onClick={() => { setIsTabletPreview(!isTabletPreview); playTapSound(); }}
            className={`px-3 py-1 text-[10px] font-extrabold uppercase rounded-lg border transition flex items-center gap-1.5 ${
              isTabletPreview
                ? 'bg-yellow-400 border-yellow-500 text-slate-900'
                : 'bg-white/10 hover:bg-white/20 border-white/20 text-white'
            }`}
          >
            {isTabletPreview ? <Maximize2 className="w-3 h-3" /> : <Tablet className="w-3 h-3" />}
            {isTabletPreview ? 'Tela Cheia do Navegador' : 'Simular Tablet Android'}
          </button>
        </div>
      </div>

      {isTabletPreview ? (
        /* TABLET DEVICE SHELL RENDER */
        <div className="py-8 px-4 flex justify-center items-center select-none bg-slate-900 min-h-[calc(100vh-41px)] bg-[radial-gradient(#1e1e38_1px,transparent_1px)] [background-size:16px_16px]">
          <div className="w-full max-w-[1024px] rounded-[48px] bg-slate-800 p-6 border-8 border-slate-700 shadow-2xl relative">
            
            {/* Tablet Camera & Speaker decoration */}
            <div className="absolute top-1/2 left-3 -translate-y-1/2 w-1.5 h-10 bg-slate-600 rounded-full"></div>
            <div className="absolute top-1/2 right-3.5 -translate-y-1/2 w-2 h-2 bg-slate-600 rounded-full"></div>

            {/* Android Screen body inside bezel */}
            <div className="rounded-[28px] overflow-hidden bg-slate-50 text-slate-800 shadow-inner">
               
              {/* Simulated Android Status Bar */}
              <div className="bg-slate-900 text-slate-400 text-[10px] px-6 py-1 flex justify-between items-center select-none font-mono">
                <span className="font-bold text-slate-400">CellLab OS v10.0</span>
                <div className="flex items-center gap-3">
                  <span>📶 Wi-Fi da Escola</span>
                  <span>🔋 98%</span>
                  <span className="font-semibold text-white">10:00</span>
                </div>
              </div>

              {/* Real App Content */}
              <div className="max-h-[720px] overflow-y-auto select-text">
                {renderAppContent()}
              </div>

              {/* Simulated Android Navigation Bar */}
              <div className="bg-black py-2.5 flex justify-center gap-16 items-center select-none">
                <div className="w-4 h-4 border border-slate-500 rounded-md"></div> {/* App switch */}
                <div className="w-4.5 h-4.5 border-2 border-slate-300 rounded-full bg-slate-400/20"></div> {/* Home */}
                <div className="border-t-4 border-r-4 border-slate-500 w-3.5 h-3.5 rotate-225 transform translate-x-1"></div> {/* Back arrow */}
              </div>

            </div>

          </div>
        </div>
      ) : (
        /* REGULAR IMMERSIVE FULLSCREEN MODE */
        <div className="animate-slide-in">
          {renderAppContent()}
        </div>
      )}
    </div>
  );
}
