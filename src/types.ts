export type CellType = 'animal' | 'plant' | 'bacterium';

export interface Organelle {
  id: string;
  name: string;
  category: 'eukaryote' | 'prokaryote' | 'both';
  foundIn: {
    animal: boolean;
    plant: boolean;
    bacterium: boolean;
  };
  simpleDescription: string; // Tailored for primary school (ages 7-11)
  advancedDescription: string; // Tailored for secondary school (ages 12-16)
  analogy: string; // Real-world comparison (e.g., Nucleus = "The Brain")
  color: string; // Theme color (e.g., hex or Tailwind identifier)
  // Approximate center of the interactive hotspot on a 500x500 box
  cx: number;
  cy: number;
  r?: number; // fallback radius for simple circles
  // Coordinates customized per cell type to match visual drawings precisely
  coords?: {
    animal?: { cx: number; cy: number; r?: number };
    plant?: { cx: number; cy: number; r?: number };
    bacterium?: { cx: number; cy: number; r?: number };
  };
  svgPath?: string; // custom shape path if relevant
}

export interface QuizQuestion {
  id: string;
  cellType: CellType;
  organelleId: string;
  questionText: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export type AppTab = 'explore' | 'quiz' | 'compare' | 'dictionary';
export type EducationLevel = 'primary' | 'secondary';
