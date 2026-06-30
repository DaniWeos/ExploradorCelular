import React from 'react';
import { CellType, Organelle } from '../types';
import { ORGANELLES } from '../data';
import { playTapSound } from '../utils/audio';

interface CellVisualizerProps {
  cellType: CellType;
  selectedOrganelleId: string | null;
  onSelectOrganelle: (id: string) => void;
  gameMode?: boolean; // Labeling game mode
  correctLabels?: string[]; // Organelles correctly labeled in game
  onLabelTargetClick?: (organelleId: string) => void;
}

export const CellVisualizer: React.FC<CellVisualizerProps> = ({
  cellType,
  selectedOrganelleId,
  onSelectOrganelle,
  gameMode = false,
  correctLabels = [],
  onLabelTargetClick
}) => {
  // Filter organelles belonging to this cell type
  const cellOrganelles = ORGANELLES.filter(o => o.foundIn[cellType]);

  const handleOrganelleClick = (id: string) => {
    playTapSound();
    if (gameMode && onLabelTargetClick) {
      onLabelTargetClick(id);
    } else {
      onSelectOrganelle(id);
    }
  };

  /**
   * Underlaying SVG drawings for each cell type with beautiful aesthetic vectors.
   */
  const renderCellSVG = () => {
    switch (cellType) {
      case 'animal':
        return (
          <>
            {/* DEFINE DECORATIVE GRADIENTS */}
            <defs>
              <radialGradient id="cytoplasmGradient" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f3f8fe" />
                <stop offset="70%" stopColor="#e0eefe" />
                <stop offset="100%" stopColor="#bfdbfe" />
              </radialGradient>
              <linearGradient id="nucleusGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#93c5fd" />
                <stop offset="100%" stopColor="#2563eb" />
              </linearGradient>
              <linearGradient id="mitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fca5a5" />
                <stop offset="100%" stopColor="#df1c1c" />
              </linearGradient>
              <linearGradient id="golgiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f5d0fe" />
                <stop offset="100%" stopColor="#c084fc" />
              </linearGradient>
            </defs>

            {/* Cell Membrane Outer Border & Body */}
            <circle
              id="cell_membrane_body"
              cx="250"
              cy="250"
              r="220"
              fill="url(#cytoplasmGradient)"
              stroke="#60a5fa"
              strokeWidth="10"
              className="z-0 transition-all duration-300"
            />
            
            {/* Inner Membrane border decoration */}
            <circle cx="250" cy="250" r="215" fill="none" stroke="#2563eb" strokeWidth="2" strokeDasharray="6 3" opacity="0.4" />

            {/* Cytoplasm dotted highlights */}
            <g opacity="0.3" fill="#3b82f6">
              <circle cx="110" cy="150" r="2" />
              <circle cx="120" cy="280" r="3" />
              <circle cx="380" cy="150" r="3" />
              <circle cx="340" cy="380" r="2" />
              <circle cx="210" cy="390" r="2.5" />
              <circle cx="80" cy="220" r="3" />
            </g>

            {/* Endoplasmic Reticulum (under nucleus) */}
            <g stroke="#0d9488" strokeWidth="12" fill="none" strokeLinecap="round" opacity="0.75" className="cursor-pointer" onClick={() => handleOrganelleClick('er')}>
              <path d="M 180,220 C 160,200 140,240 180,260 C 220,280 230,300 250,300 C 270,300 300,280 320,260 C 340,240 320,200 300,220" />
              <path d="M 160,220 C 120,180 120,260 170,290 C 210,310 230,320 250,320 C 270,320 300,310 330,290 C 380,260 380,180 340,220" strokeWidth="8" />
            </g>

            {/* Large Nucleus */}
            <circle
              id="nucleus_body"
              cx="250"
              cy="220"
              r="60"
              fill="url(#nucleusGrad)"
              stroke="#1d4ed8"
              strokeWidth="4"
              className="cursor-pointer hover:brightness-105 transition-all duration-200"
              onClick={() => handleOrganelleClick('nucleus')}
            />

            {/* Nucleolus inside Nucleus */}
            <circle
              id="nucleolus_body"
              cx="250"
              cy="205"
              r="22"
              fill="#c084fc"
              stroke="#6b21a8"
              strokeWidth="2.5"
              className="cursor-pointer hover:scale-105 transition-transform duration-200 [transform-box:fill-box] [transform-origin:center]"
              onClick={() => handleOrganelleClick('nucleolus')}
            />

            {/* Mitochondria Detail 1 (Bottom Left) */}
            <g className="cursor-pointer hover:opacity-90" onClick={() => handleOrganelleClick('mitochondrion')}>
              {/* Outer oval representation */}
              <ellipse cx="140" cy="310" rx="38" ry="20" fill="url(#mitGrad)" stroke="#b91c1c" strokeWidth="2" transform="rotate(-15 140 310)" />
              {/* Inner folds (cristae) */}
              <path d="M 115,312 C 125,300 120,320 135,305 C 130,318 145,308 150,314 C 158,302 155,320 162,310" stroke="#fff" strokeWidth="1.5" fill="none" transform="rotate(-15 140 310)" />
            </g>

            {/* Mitochondria Detail 2 (Top Left decorative) */}
            <g className="cursor-pointer opacity-70 hover:opacity-100" onClick={() => handleOrganelleClick('mitochondrion')}>
              <ellipse cx="120" cy="160" rx="28" ry="15" fill="url(#mitGrad)" stroke="#b91c1c" strokeWidth="1.5" transform="rotate(45 120 160)" />
              <path d="M 105,160 C 112,150 110,165 120,155 C 117,165 127,158 131,162" stroke="#fff" strokeWidth="1.2" fill="none" transform="rotate(45 120 160)" />
            </g>

            {/* Golgi Apparatus (Right Side) */}
            <g className="cursor-pointer" onClick={() => handleOrganelleClick('golgi')} stroke="#c084fc" strokeWidth="10" fill="none" strokeLinecap="round">
              <path d="M 350,260 C 370,250 390,265 370,280" />
              <path d="M 345,270 C 375,258 400,278 375,295" strokeWidth="8" />
              <path d="M 348,285 C 378,272 405,292 380,310" strokeWidth="6" />
              {/* Golgi vesicles */}
              <circle cx="340" cy="250" r="5" fill="#d946ef" stroke="none" />
              <circle cx="395" cy="270" r="4" fill="#d946ef" stroke="none" />
              <circle cx="390" cy="320" r="5" fill="#d946ef" stroke="none" />
            </g>

            {/* Lysosome (Garbage disposal circles) */}
            <g className="cursor-pointer" onClick={() => handleOrganelleClick('lysosome')}>
              <circle cx="170" cy="220" r="16" fill="#f43f5e" stroke="#be123c" strokeWidth="2.5" />
              <circle cx="166" cy="216" r="4" fill="#ffe4e6" opacity="0.6" />
              <circle cx="174" cy="224" r="2.5" fill="#fff" opacity="0.3" />
              
              <circle cx="320" cy="120" r="12" fill="#f43f5e" stroke="#be123c" strokeWidth="2" opacity="0.8" />
            </g>

            {/* Ribosomes (Tiny pink protein builders sprinkled throughout) */}
            <g fill="#ec4899" className="cursor-pointer" onClick={() => handleOrganelleClick('ribosome')}>
              <circle cx="180" cy="140" r="5" />
              <circle cx="190" cy="145" r="4.5" />
              <circle cx="170" cy="135" r="4" />
              
              {/* Scattered lonely ribosomes */}
              <circle cx="210" cy="350" r="4.5" />
              <circle cx="95" cy="240" r="5" />
              <circle cx="300" cy="350" r="4" />
              <circle cx="350" cy="190" r="4.5" />
            </g>

            {/* Centrioles (Yellow/Amber perpendicular cylinders near nucleus) */}
            <g className="cursor-pointer hover:brightness-110 transition-all duration-200" onClick={() => handleOrganelleClick('centriole')}>
              {/* Cylinder 1 - tilted slightly */}
              <g transform="translate(290, 110) rotate(15)">
                <rect x="-12" y="-5" width="24" height="10" rx="2" fill="#eab308" stroke="#a16207" strokeWidth="1.5" />
                <line x1="-12" y1="-2" x2="12" y2="-2" stroke="#fef08a" strokeWidth="0.8" />
                <line x1="-12" y1="2" x2="12" y2="2" stroke="#fef08a" strokeWidth="0.8" />
                <ellipse cx="12" cy="0" rx="2" ry="5" fill="#a16207" />
              </g>
              {/* Cylinder 2 - perpendicular */}
              <g transform="translate(283, 121) rotate(-75)">
                <rect x="-12" y="-5" width="24" height="10" rx="2" fill="#eab308" stroke="#a16207" strokeWidth="1.5" />
                <line x1="-12" y1="-2" x2="12" y2="-2" stroke="#fef08a" strokeWidth="0.8" />
                <line x1="-12" y1="2" x2="12" y2="2" stroke="#fef08a" strokeWidth="0.8" />
                <ellipse cx="12" cy="0" rx="2" ry="5" fill="#a16207" />
              </g>
            </g>
          </>
        );

      case 'plant':
        return (
          <>
            <defs>
              <linearGradient id="wallGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#15803d" />
                <stop offset="100%" stopColor="#14532d" />
              </linearGradient>
              <radialGradient id="plantCytoplasm" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f0fdf4" />
                <stop offset="80%" stopColor="#dcfce7" />
                <stop offset="100%" stopColor="#bbf7d0" />
              </radialGradient>
              <linearGradient id="vacGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#a5f3fc" />
                <stop offset="60%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#0891b2" />
              </linearGradient>
              <linearGradient id="chlorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4ade80" />
                <stop offset="100%" stopColor="#15803d" />
              </linearGradient>
              <linearGradient id="nucleusGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#93c5fd" />
                <stop offset="100%" stopColor="#2563eb" />
              </linearGradient>
              <linearGradient id="mitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fca5a5" />
                <stop offset="100%" stopColor="#df1c1c" />
              </linearGradient>
            </defs>

            {/* Rigid Hexagonal Cell Wall (Outer armor) */}
            <polygon
              points="140,40 360,40 450,180 390,430 110,430 50,180"
              fill="url(#wallGrad)"
              stroke="#166534"
              strokeWidth="12"
              className="cursor-pointer hover:opacity-95 transition-all duration-200"
              onClick={() => handleOrganelleClick('cell_wall')}
            />

            {/* Cell Membrane (Just inside Cell Wall) */}
            <polygon
              points="143,47 357,47 442,180 384,422 116,422 58,180"
              fill="url(#plantCytoplasm)"
              stroke="#a3e635"
              strokeWidth="4"
              className="cursor-pointer"
              onClick={() => handleOrganelleClick('cell_membrane')}
            />

            {/* Large Central Vacuole (Huge storage balloon taking center stage) */}
            <g className="cursor-pointer" onClick={() => handleOrganelleClick('vacuole')}>
              {/* Rounded kidney shape */}
              <path
                d="M 180,230 C 170,180 260,160 310,200 C 360,240 340,320 280,340 C 220,360 190,280 180,230 Z"
                fill="url(#vacGrad)"
                stroke="#0891b2"
                strokeWidth="3.5"
              />
              {/* Liquid reflection */}
              <path d="M 200,210 C 220,185 270,185 290,210" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6" />
            </g>

            {/* Nucleus (Pushed into left corner by large vacuole) */}
            <g className="cursor-pointer" onClick={() => handleOrganelleClick('nucleus')}>
              <circle cx="140" cy="140" r="45" fill="url(#nucleusGrad)" stroke="#1d4ed8" strokeWidth="3.5" />
              {/* Nucleolus inside plant nucleus */}
              <circle cx="145" cy="135" r="16" fill="#c084fc" stroke="#6b21a8" strokeWidth="2" onClick={(e) => { e.stopPropagation(); handleOrganelleClick('nucleolus'); }} />
            </g>

            {/* Endoplasmic Reticulum in Plant Cell (under nucleus) */}
            <g stroke="#14b8a6" strokeWidth="8" fill="none" strokeLinecap="round" opacity="0.75" className="cursor-pointer" onClick={() => handleOrganelleClick('er')}>
              <path d="M 90,170 C 70,190 90,210 110,210 C 130,210 135,230 150,230" />
              <path d="M 80,180 C 60,205 85,225 115,225 C 145,225 150,245 170,245" strokeWidth="5.5" />
            </g>

            {/* Chloroplast 1 (Top Right) */}
            <g className="cursor-pointer hover:brightness-105 transition-all" onClick={() => handleOrganelleClick('chloroplast')}>
              <ellipse cx="340" cy="120" rx="32" ry="18" fill="url(#chlorGrad)" stroke="#166534" strokeWidth="2.5" transform="rotate(-10 340 120)" />
              {/* Inside Stacks (Thylakoids) */}
              <line x1="320" y1="115" x2="335" y2="115" stroke="#fff" strokeWidth="4" strokeLinecap="round" transform="rotate(-10 340 120)" />
              <line x1="345" y1="120" x2="360" y2="120" stroke="#fff" strokeWidth="4" strokeLinecap="round" transform="rotate(-10 340 120)" />
              <line x1="330" y1="125" x2="350" y2="125" stroke="#fff" strokeWidth="4" strokeLinecap="round" transform="rotate(-10 340 120)" />
            </g>

            {/* Chloroplast 2 (Bottom Right) */}
            <g className="cursor-pointer hover:brightness-105 transition-all" onClick={() => handleOrganelleClick('chloroplast')}>
              <ellipse cx="360" cy="330" rx="28" ry="16" fill="url(#chlorGrad)" stroke="#166534" strokeWidth="2.5" transform="rotate(30 360 330)" />
              <line x1="345" y1="326" x2="358" y2="326" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" transform="rotate(30 360 330)" />
              <line x1="352" y1="334" x2="368" y2="334" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" transform="rotate(30 360 330)" />
            </g>

            {/* Mitochondria in Plant Cell */}
            <g className="cursor-pointer" onClick={() => handleOrganelleClick('mitochondrion')}>
              <ellipse cx="140" cy="330" rx="26" ry="14" fill="url(#mitGrad)" stroke="#b91c1c" strokeWidth="2" transform="rotate(-40 140 330)" />
              <path d="M 125,330 L 155,330" stroke="#fff" strokeWidth="1.5" strokeDasharray="3 2" transform="rotate(-40 140 330)" fill="none" />
            </g>

            {/* Golgi inside Plant */}
            <g className="cursor-pointer" onClick={() => handleOrganelleClick('golgi')} stroke="#d946ef" strokeWidth="7" fill="none" strokeLinecap="round">
              <path d="M 330,260 C 345,250 365,255 350,270" />
              <path d="M 330,270 C 350,262 370,268 355,282" strokeWidth="5.5" />
            </g>

            {/* Ribosome spots in Plant */}
            <g fill="#ec4899" className="cursor-pointer" onClick={() => handleOrganelleClick('ribosome')}>
              <circle cx="210" cy="110" r="4" />
              <circle cx="270" cy="95" r="4" />
              <circle cx="100" cy="240" r="4" />
              <circle cx="130" cy="270" r="4.5" />
            </g>
          </>
        );

      case 'bacterium':
        return (
          <>
            <defs>
              <linearGradient id="coatGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4d7c0f" />
                <stop offset="100%" stopColor="#1e3a0a" />
              </linearGradient>
              <radialGradient id="bactCytoplasm" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fef08a" opacity="0.30" />
                <stop offset="100%" stopColor="#fef08a" opacity="0.75" />
              </radialGradient>
            </defs>

            {/* Flagellum (The whip propeller tail moving bacterium) */}
            <g className="cursor-pointer group" onClick={() => handleOrganelleClick('flagellum')}>
              <path
                d="M 390,230 Q 420,180 450,260 T 510,230 T 560,260"
                fill="none"
                stroke="#a855f7"
                strokeWidth="8"
                strokeLinecap="round"
                className="transition-all duration-300 group-hover:stroke-purple-400"
              />
              <path d="M 385,220 C 400,210 400,240 410,230" fill="none" stroke="#7e22ce" strokeWidth="4" />
            </g>

            {/* Capsule Outer Capsule Wall Layer */}
            <rect
              x="80"
              y="110"
              width="310"
              height="200"
              rx="100"
              fill="url(#coatGrad)"
              stroke="#3f6212"
              strokeWidth="10"
              className="cursor-pointer hover:opacity-95 transition-all"
              onClick={() => handleOrganelleClick('capsule')}
            />

            {/* Pill Cell Wall Inner Border */}
            <rect
              x="90"
              y="120"
              width="290"
              height="180"
              rx="90"
              fill="#fef9c3" /* Cytoplasm tint */
              stroke="#22c55e"
              strokeWidth="6"
              className="cursor-pointer"
              onClick={() => handleOrganelleClick('cell_wall')}
            />

            {/* Inside Cell Membrane */}
            <rect
              x="98"
              y="128"
              width="274"
              height="164"
              rx="82"
              fill="url(#bactCytoplasm)"
              stroke="#eab308"
              strokeWidth="3.5"
              className="cursor-pointer"
              onClick={() => handleOrganelleClick('cell_membrane')}
            />

            {/* Pili (Hairs sticking out everywhere for Velcro grip) */}
            <g stroke="#84cc16" strokeWidth="3" strokeLinecap="round" className="cursor-pointer hover:brightness-110 transition-all duration-200" onClick={() => handleOrganelleClick('pili')}>
              <line x1="80" y1="160" x2="60" y2="150" />
              <line x1="80" y1="210" x2="55" y2="210" />
              <line x1="85" y1="250" x2="65" y2="265" />
              <line x1="150" y1="110" x2="140" y2="85" />
              <line x1="220" y1="110" x2="220" y2="80" />
              <line x1="290" y1="110" x2="300" y2="85" />
              <line x1="380" y1="160" x2="405" y2="150" /> {/* custom pili */}
              <line x1="385" y1="250" x2="405" y2="265" />
              <line x1="250" y1="310" x2="250" y2="335" />
              <line x1="180" y1="310" x2="170" y2="335" />
              <line x1="310" y1="310" x2="320" y2="335" />
            </g>

            {/* Tangled DNA / Nucleoid (Genetic instructions float loosely inside) */}
            <g className="cursor-pointer" onClick={() => handleOrganelleClick('nucleoid')}>
              {/* A beautiful complex tangled loop vector path */}
              <path
                d="M 180,210 C 150,180 200,150 240,180 C 280,210 210,250 250,250 C 290,250 310,190 280,165 C 250,140 210,180 200,210 C 190,240 280,250 260,210 C 240,170 170,230 200,240 C 230,250 170,250 180,210 Z"
                fill="none"
                stroke="#8b5cf6"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.85"
              />
              <path
                d="M 230,195 C 220,180 260,180 250,210 C 240,240 210,210 230,195 Z"
                fill="none"
                stroke="#6d28d9"
                strokeWidth="3.5"
                opacity="0.6"
              />
            </g>

            {/* Plasmids (tiny circular bacteria accessory genes) */}
            <g className="cursor-pointer" onClick={() => handleOrganelleClick('nucleoid')}>
              <circle cx="120" cy="180" r="10" fill="none" stroke="#a855f7" strokeWidth="2.5" />
              <circle cx="340" cy="220" r="8" fill="none" stroke="#a855f7" strokeWidth="2" />
            </g>

            {/* Ribosomes (Sprinkled small pink circles inside bacteriums) */}
            <g fill="#ec4899" className="cursor-pointer" onClick={() => handleOrganelleClick('ribosome')}>
              <circle cx="150" cy="150" r="4.5" />
              <circle cx="160" cy="240" r="5" />
              <circle cx="210" cy="140" r="4" />
              <circle cx="280" cy="135" r="4.5" />
              <circle cx="320" cy="180" r="5" />
              <circle cx="300" cy="245" r="4" />
            </g>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="relative w-full aspect-square max-w-[500px] mx-auto bg-slate-900/5 rounded-3xl p-4 border border-slate-200/50 shadow-inner overflow-hidden flex items-center justify-center">
      <svg
        viewBox="0 0 500 500"
        className="w-full h-full select-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Draw the visual structure */}
        {renderCellSVG()}

        {/* STUDY / INTERACTIVE OVERLAYS */}
        {cellOrganelles.map(organelle => {
          const isSelected = selectedOrganelleId === organelle.id;
          const isCorrectGameLabel = correctLabels.includes(organelle.id);
          
          // Resolve coordinates per cell type if specified in dataset
          let cx = organelle.cx;
          let cy = organelle.cy;
          let rSize = organelle.r || 20;
          
          if (organelle.coords && organelle.coords[cellType]) {
            const specific = organelle.coords[cellType]!;
            cx = specific.cx;
            cy = specific.cy;
            if (specific.r !== undefined) {
              rSize = specific.r;
            }
          }

          return (
            <g key={organelle.id} className="group">
              {/* Click target helper for smaller invisible nodes */}
              <circle
                cx={cx}
                cy={cy}
                r={rSize * 1.3}
                fill="transparent"
                className="cursor-pointer"
                onClick={() => handleOrganelleClick(organelle.id)}
              />

              {/* GAME TARGET INDICATORS (Labels Game) */}
              {gameMode ? (
                <g className="pointer-events-none">
                  {isCorrectGameLabel ? (
                    // Correct green check badge
                    <g>
                      <circle
                        cx={cx}
                        cy={cy}
                        r="14"
                        fill="#10b981"
                        stroke="#fff"
                        strokeWidth="1.5"
                        className="animate-pulse"
                      />
                      <path
                        d={`M ${cx - 5} ${cy} L ${cx - 1} ${cy + 4} L ${cx + 5} ${cy - 4}`}
                        fill="none"
                        stroke="#fff"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </g>
                  ) : (
                    // Unlabeled yellow question target
                    <g>
                      <circle
                        cx={cx}
                        cy={cy}
                        r="12"
                        fill="#f59e0b"
                        stroke="#fff"
                        strokeWidth="1.5"
                        className="shadow"
                      />
                      <text
                        x={cx}
                        y={cy + 4}
                        fill="#fff"
                        fontSize="11"
                        fontWeight="bold"
                        textAnchor="middle"
                      >
                        ?
                      </text>
                    </g>
                  )}
                </g>
              ) : (
                // STUDY EXPLORE HIGHLIGTHER
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? rSize + 8 : rSize}
                  fill="none"
                  stroke={organelle.color}
                  strokeWidth={isSelected ? '4' : '1.5'}
                  strokeDasharray={isSelected ? '0' : '4 2'}
                  opacity={isSelected ? '1' : '0.2'}
                  className="transition-all duration-300 pointer-events-none"
                />
              )}

              {/* Holographic pulse ring on selected */}
              {isSelected && !gameMode && (
                <circle
                  cx={cx}
                  cy={cy}
                  r={rSize + 16}
                  fill="none"
                  stroke={organelle.color}
                  strokeWidth="1.5"
                  className="animate-ping pointer-events-none opacity-45"
                  style={{ transformOrigin: `${cx}px ${cy}px` }}
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
