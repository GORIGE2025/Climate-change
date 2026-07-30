export type BlockCategory = 'good' | 'bad' | 'loop' | 'condition';

export interface CodeBlock {
  id: string;
  category: BlockCategory;
  emoji: string;
  teTitle: string;
  enTitle: string;
  code: string;
  pythonCode: string;
  healthImpact: number; // e.g. +10, -12
  treeImpact: number;   // e.g. +1, -1
  smokeImpact: number;  // e.g. -1, +1
  waterImpact: number;  // e.g. +1, -1
  teDescription: string;
  enDescription: string;
  soundType: 'plant' | 'chop' | 'solar' | 'smoke' | 'cycle' | 'water' | 'recycle' | 'car' | 'waste';
}

export type LevelId = 'beginner' | 'intermediate' | 'advanced' | 'sandbox';

export interface LevelConfig {
  id: LevelId;
  teName: string;
  enName: string;
  badge: string;
  maxBlocks: number;
  targetHealth: number;
  allowedBlockIds: string[];
  teGoal: string;
  enGoal: string;
  teDescription: string;
}

export interface WorldState {
  health: number;       // 0 - 100
  trees: number;        // 0 - 8
  smokeLevel: number;   // 0 - 5
  waterLevel: number;   // 0 - 5 (river flow & rain)
  cleanEnergy: number;  // 0 - 5 (solar & bikes)
  trashLevel: number;   // 0 - 5
  weather: 'sunny' | 'cloudy' | 'smog' | 'storm' | 'rainy';
  temperature: number;  // 24°C to 42°C
}

export interface ExecutionStepLog {
  stepIndex: number;
  block: CodeBlock;
  repeatIndex?: number;
  totalRepeats?: number;
  messageTe: string;
  messageEn: string;
  impactText: string;
  targetPosition: { x: number; y: number }; // percentage on stage where animation happens
}

export interface TextbookTopic {
  id: string;
  titleTe: string;
  titleEn: string;
  icon: string;
  contentTe: string[];
  contentEn: string[];
  keyTermsTe: string[];
}
