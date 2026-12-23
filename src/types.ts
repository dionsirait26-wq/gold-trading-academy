export type NavRoute =
  | 'dashboard'
  | 'learning-path'
  | 'courses'
  | 'chart-lab'
  | 'simulation'
  | 'journal'
  | 'quiz'
  | 'analytics'
  | 'mentor'
  | 'settings';

export type MentorMode = 'teacher' | 'mentor' | 'examiner';

export type Timeframe = 'M15' | 'H1' | 'H4' | 'D1';

export type ChartDataLabel = 'SIMULASI' | 'HISTORIS' | 'CONTOH';

export interface Candle {
  id: number;
  timeLabel: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface ChartZone {
  id: string;
  type: 'OB_BULL' | 'OB_BEAR' | 'FVG_BULL' | 'FVG_BEAR' | 'LIQ_HIGH' | 'LIQ_LOW' | 'SR';
  label: string;
  startIndex: number;
  endIndex: number;
  topPrice: number;
  bottomPrice: number;
  description: string;
}

export interface StructureMarker {
  index: number;
  price: number;
  label: 'HH' | 'HL' | 'LH' | 'LL' | 'BOS' | 'CHoCH';
  position: 'above' | 'below';
  explanation: string;
}

export interface ChartScenario {
  id: string;
  title: string;
  timeframe: Timeframe;
  dataLabel: ChartDataLabel;
  session: string;
  summary: string;
  candles: Candle[];
  zones: ChartZone[];
  structureMarkers: StructureMarker[];
  exercisePrompt: string;
  exerciseHint: string;
  targetPriceMin: number;
  targetPriceMax: number;
  targetExplanation: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface LessonDiagramStep {
  label: string;
  value: string;
  tone: 'gold' | 'bull' | 'bear' | 'neutral';
}

export interface Lesson {
  id: string;
  levelId: number;
  order: number;
  title: string;
  durationMin: number;
  topicTag: string;
  objective: string;
  conceptExplanation: string;
  whyItMatters: string;
  howItWorks: string[];
  analogy: string;
  visualExampleTitle: string;
  visualDiagramType:
    | 'xauusd-pair'
    | 'candlestick'
    | 'sessions'
    | 'trend-structure'
    | 'support-resistance'
    | 'liquidity-sweep'
    | 'ob-fvg'
    | 'fibonacci'
    | 'macro-dxy'
    | 'risk-reward'
    | 'expectancy'
    | 'psychology-loop';
  visualDiagramCaption: string;
  visualSteps: LessonDiagramStep[];
  commonMistakes: string[];
  guidedExercise: {
    prompt: string;
    steps: string[];
    expectedInsight: string;
  };
  independentExercise: {
    prompt: string;
    checklist: string[];
  };
  knowledgeCheck: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface Level {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  objectives: string[];
  passingScore: number;
  lessonIds: string[];
}

export type QuestionType =
  | 'multiple-choice'
  | 'true-false'
  | 'scenario'
  | 'candlestick'
  | 'chart-reading'
  | 'risk-math'
  | 'fundamental';

export interface QuizQuestion {
  id: string;
  levelId: number;
  topic: string;
  type: QuestionType;
  prompt: string;
  visualNote?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SimulatedTrade {
  id: string;
  createdAt: string;
  closedAt?: string;
  symbol: 'XAUUSD';
  direction: 'BUY' | 'SELL';
  timeframe: Timeframe;
  scenarioName: string;
  entryPrice: number;
  stopLoss: number;
  takeProfit: number;
  exitPrice?: number;
  riskPercent: number;
  positionOunces: number;
  status: 'OPEN' | 'CLOSED';
  resultPnlUsd?: number;
  rMultiple?: number;
  riskRewardPlanned: number;
  hypothesis: string;
  marketCondition: string;
}

export interface JournalEntry {
  id: string;
  tradeId?: string;
  date: string;
  marketCondition: string;
  timeframe: Timeframe;
  hypothesis: string;
  marketStructure: string;
  decisionReason: string;
  riskAssessment: string;
  expectedScenario: string;
  outcome: string;
  mistakes: string;
  lessonsLearned: string;
  reflectionUnderstood: string;
  reflectionWrongAssumption: string;
  reflectionNextInvestigation: string;
  disciplineRating: 1 | 2 | 3 | 4 | 5;
}

export interface QuizAttempt {
  id: string;
  timestamp: string;
  kind: 'diagnostic' | 'level' | 'adaptive' | 'final';
  levelId?: number;
  scorePercent: number;
  correctCount: number;
  totalCount: number;
  topicBreakdown: Record<string, { correct: number; total: number }>;
  passed: boolean;
}

export interface MentorMessage {
  id: string;
  role: 'user' | 'assistant';
  mode: MentorMode;
  text: string;
  timestamp: string;
  engine: 'gemini' | 'local';
}

export interface UserSettings {
  studentName: string;
  startingBalance: number;
  defaultRiskPercent: number;
  defaultMentorMode: MentorMode;
  showDisclaimerBanner: boolean;
  fontSizeScale: 'normal' | 'large';
}

export interface DrawnLine {
  id: string;
  scenarioId: string;
  price: number;
  label: string;
  color: string;
}

export interface AcademyState {
  version: number;
  startedAt: string;
  lastActiveDate: string;
  streakDays: number;
  diagnosticCompleted: boolean;
  diagnosticScore: number | null;
  recommendedStartLevel: number;
  completedLessonIds: string[];
  lessonCheckPassedIds: string[];
  passedLevelIds: number[];
  completedChartExercises: string[];
  quizAttempts: QuizAttempt[];
  trades: SimulatedTrade[];
  journalEntries: JournalEntry[];
  mentorMessages: MentorMessage[];
  drawnLines: DrawnLine[];
  virtualBalance: number;
  settings: UserSettings;
}
