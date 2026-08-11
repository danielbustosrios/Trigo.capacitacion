export type UserRole = 'student' | 'teacher';

export interface UserProfile {
  uid: string;
  email: string;
  name: string;
  role: UserRole;
  avatar: string; // Avatar URL or preset ID
  grade?: string; // e.g., '10°A', '10°B'
  createdAt: number;
}

export interface StudentStats {
  xp: number;
  level: number;
  coins: number;
  streak: number; // Current daily streak
  lastActiveDate: string; // YYYY-MM-DD
  totalTimeSeconds: number; // Overall time spent in app
  worldTimeSeconds: Record<number, number>; // Time spent per world
  unlockedWorlds: number[]; // World IDs unlocked
  completedWorlds: number[]; // World IDs passed
  badges: string[]; // Badge IDs unlocked
  worldScores: Record<number, { score: number; maxScore: number; stars: number; attempts: number }>;
}

export interface Question {
  id: string;
  worldId: number;
  title: string;
  statement: string;
  type: 'multiple_choice' | 'numeric' | 'parameterized';
  options?: string[]; // For multiple choice
  correctAnswer: string | number;
  explanation: string;
  difficulty: 'facil' | 'medio' | 'dificil';
  paramsSchema?: {
    varName: string;
    min: number;
    max: number;
    step: number;
  }[]; // Parameterized formula variables e.g., {a: 3..10, b: 4..12}
  formulaTemplate?: string; // e.g. "Calcula la hipotenusa de un triángulo con catetos a = {a} y b = {b}"
}

export interface QuestionAttempt {
  id: string;
  studentId: string;
  studentName: string;
  worldId: number;
  questionId: string;
  isCorrect: boolean;
  timeSpentSeconds: number;
  timestamp: number;
  studentAnswer: string;
}

export interface WorldDefinition {
  id: number;
  title: string;
  subtitle: string;
  category: 'fundamentos' | 'trigonometria' | 'funciones' | 'evaluacion';
  description: string;
  theory: {
    summary: string;
    keyPoints: string[];
    formulas?: string[];
  };
  geogebraAppletId?: string; // Optional GeoGebra materials ID or custom applet type
  geogebraType?: 'unit_circle' | 'function_grapher' | 'triangle_solver' | 'general';
  minXpToUnlock: number;
  iconName: string;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'mundo' | 'juego' | 'racha' | 'excelencia';
  unlockedAt?: number;
}

export interface MiniGameProgress {
  gameId: string;
  highScore: number;
  playedCount: number;
  lastPlayed: number;
}
