import { UserProfile, StudentStats, Question, QuestionAttempt, MiniGameProgress } from '../types';
import { INITIAL_QUESTION_BANK } from '../data/questionBank';
import { BADGES_DATA } from '../data/badgesData';
import { db } from './firebase';
import { doc, getDoc, setDoc, collection, getDocs, query, where, addDoc } from 'firebase/firestore';

const STORAGE_KEYS = {
  CURRENT_USER: 'trig_app_current_user',
  STUDENT_STATS: 'trig_app_student_stats',
  QUESTION_BANK: 'trig_app_question_bank',
  ATTEMPTS_LOG: 'trig_app_attempts_log',
  GAME_PROGRESS: 'trig_app_game_progress',
  STUDENT_USERS_LIST: 'trig_app_student_users_list'
};

// Default initial student state
export const DEFAULT_STUDENT_STATS: StudentStats = {
  xp: 100,
  level: 1,
  coins: 50,
  streak: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
  totalTimeSeconds: 180,
  worldTimeSeconds: { 0: 180 },
  unlockedWorlds: [0, 1], // Worlds 0 and 1 unlocked initially
  completedWorlds: [],
  badges: ['b_diagnostic'],
  worldScores: {}
};

// Default preset avatars
export const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
];

export class StorageService {
  // Current logged in user
  static getCurrentUser(): UserProfile | null {
    const raw = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  static setCurrentUser(user: UserProfile | null) {
    if (!user) {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    } else {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
      // Save to list of student users for teacher dashboard
      if (user.role === 'student') {
        const students = this.getAllStudents();
        if (!students.some(s => s.uid === user.uid)) {
          students.push(user);
          localStorage.setItem(STORAGE_KEYS.STUDENT_USERS_LIST, JSON.stringify(students));
        }
      }

      // Try background sync to Firestore
      try {
        if (db) {
          setDoc(doc(db, 'users', user.uid), user, { merge: true }).catch(() => {});
        }
      } catch (e) {}
    }
  }

  // Get all registered students for teacher view
  static getAllStudents(): UserProfile[] {
    const raw = localStorage.getItem(STORAGE_KEYS.STUDENT_USERS_LIST);
    if (!raw) {
      const defaultDemoStudents: UserProfile[] = [
        {
          uid: 's_demo_1',
          name: 'Camila Rodriguez',
          email: 'camila.r@colegio.edu.co',
          role: 'student',
          grade: '10°1',
          avatar: AVATAR_PRESETS[0],
          createdAt: Date.now() - 86400000 * 5
        },
        {
          uid: 's_demo_2',
          name: 'Mateo Gómez',
          email: 'mateo.g@colegio.edu.co',
          role: 'student',
          grade: '10°1',
          avatar: AVATAR_PRESETS[1],
          createdAt: Date.now() - 86400000 * 10
        },
        {
          uid: 's_demo_3',
          name: 'Sofia Martinez',
          email: 'sofia.m@colegio.edu.co',
          role: 'student',
          grade: '10°2',
          avatar: AVATAR_PRESETS[3],
          createdAt: Date.now() - 86400000 * 12
        }
      ];
      localStorage.setItem(STORAGE_KEYS.STUDENT_USERS_LIST, JSON.stringify(defaultDemoStudents));
      return defaultDemoStudents;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }

  // Student stats
  static getStudentStats(uid?: string): StudentStats {
    const raw = localStorage.getItem(STORAGE_KEYS.STUDENT_STATS + '_' + (uid || 'default'));
    if (!raw) {
      // Return default stats with streak calculation
      const initial = { ...DEFAULT_STUDENT_STATS };
      localStorage.setItem(STORAGE_KEYS.STUDENT_STATS + '_' + (uid || 'default'), JSON.stringify(initial));
      return initial;
    }
    try {
      const stats: StudentStats = JSON.parse(raw);
      // Auto streak check
      const today = new Date().toISOString().split('T')[0];
      if (stats.lastActiveDate !== today) {
        const lastDate = new Date(stats.lastActiveDate);
        const currDate = new Date(today);
        const diffDays = Math.floor((currDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));
        if (diffDays === 1) {
          stats.streak += 1;
        } else if (diffDays > 1) {
          stats.streak = 1;
        }
        stats.lastActiveDate = today;
        this.saveStudentStats(stats, uid);
      }
      return stats;
    } catch {
      return { ...DEFAULT_STUDENT_STATS };
    }
  }

  static saveStudentStats(stats: StudentStats, uid?: string) {
    const key = STORAGE_KEYS.STUDENT_STATS + '_' + (uid || 'default');
    localStorage.setItem(key, JSON.stringify(stats));

    if (uid && db) {
      try {
        setDoc(doc(db, 'student_stats', uid), stats, { merge: true }).catch(() => {});
      } catch (e) {}
    }
  }

  // Add XP and Coins & check Level Up & Badges
  static addReward(xpAmount: number, coinsAmount: number, worldId?: number, uid?: string): { levelUp: boolean; newBadges: string[] } {
    const stats = this.getStudentStats(uid);
    const oldLevel = stats.level;

    stats.xp += xpAmount;
    stats.coins += coinsAmount;

    // Level formula: level = Math.floor(xp / 250) + 1
    const newLevel = Math.floor(stats.xp / 250) + 1;
    const levelUp = newLevel > oldLevel;
    stats.level = newLevel;

    // Unlock worlds based on XP
    const newBadges: string[] = [];
    if (stats.streak >= 3 && !stats.badges.includes('b_streak_3')) {
      stats.badges.push('b_streak_3');
      newBadges.push('b_streak_3');
    }
    if (stats.streak >= 7 && !stats.badges.includes('b_streak_7')) {
      stats.badges.push('b_streak_7');
      newBadges.push('b_streak_7');
    }

    if (worldId !== undefined && !stats.completedWorlds.includes(worldId)) {
      stats.completedWorlds.push(worldId);
      // Unlock next world
      if (!stats.unlockedWorlds.includes(worldId + 1) && worldId + 1 <= 16) {
        stats.unlockedWorlds.push(worldId + 1);
      }
    }

    // Check world group badges
    if ([4, 5, 6].every(w => stats.completedWorlds.includes(w)) && !stats.badges.includes('b_trig_pioneer')) {
      stats.badges.push('b_trig_pioneer');
      newBadges.push('b_trig_pioneer');
    }

    if (stats.completedWorlds.includes(11) && !stats.badges.includes('b_unit_circle')) {
      stats.badges.push('b_unit_circle');
      newBadges.push('b_unit_circle');
    }

    if ([12, 13, 14, 15].every(w => stats.completedWorlds.includes(w)) && !stats.badges.includes('b_wave_master')) {
      stats.badges.push('b_wave_master');
      newBadges.push('b_wave_master');
    }

    this.saveStudentStats(stats, uid);
    return { levelUp, newBadges };
  }

  // Question Bank Management
  static getQuestionBank(): Question[] {
    const raw = localStorage.getItem(STORAGE_KEYS.QUESTION_BANK);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.QUESTION_BANK, JSON.stringify(INITIAL_QUESTION_BANK));
      return INITIAL_QUESTION_BANK;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return INITIAL_QUESTION_BANK;
    }
  }

  static saveQuestionBank(questions: Question[]) {
    localStorage.setItem(STORAGE_KEYS.QUESTION_BANK, JSON.stringify(questions));
  }

  static addQuestion(question: Question) {
    const bank = this.getQuestionBank();
    bank.push(question);
    this.saveQuestionBank(bank);
  }

  static updateQuestion(updated: Question) {
    let bank = this.getQuestionBank();
    bank = bank.map(q => q.id === updated.id ? updated : q);
    this.saveQuestionBank(bank);
  }

  static deleteQuestion(questionId: string) {
    let bank = this.getQuestionBank();
    bank = bank.filter(q => q.id !== questionId);
    this.saveQuestionBank(bank);
  }

  // Question Attempts Log
  static getAttemptsLog(): QuestionAttempt[] {
    const raw = localStorage.getItem(STORAGE_KEYS.ATTEMPTS_LOG);
    if (!raw) {
      // Demo initial attempts
      const demoAttempts: QuestionAttempt[] = [
        {
          id: 'att_1',
          studentId: 's_demo_1',
          studentName: 'Camila Rodriguez',
          worldId: 0,
          questionId: 'q0_1',
          isCorrect: true,
          timeSpentSeconds: 24,
          timestamp: Date.now() - 3600000 * 4,
          studentAnswer: '12'
        },
        {
          id: 'att_2',
          studentId: 's_demo_1',
          studentName: 'Camila Rodriguez',
          worldId: 5,
          questionId: 'q5_1',
          isCorrect: true,
          timeSpentSeconds: 15,
          timestamp: Date.now() - 3600000 * 2,
          studentAnswer: '\u03c0 rad'
        },
        {
          id: 'att_3',
          studentId: 's_demo_2',
          studentName: 'Mateo Gómez',
          worldId: 6,
          questionId: 'q6_1',
          isCorrect: false,
          timeSpentSeconds: 45,
          timestamp: Date.now() - 3600000 * 5,
          studentAnswer: '10'
        }
      ];
      localStorage.setItem(STORAGE_KEYS.ATTEMPTS_LOG, JSON.stringify(demoAttempts));
      return demoAttempts;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }

  static recordAttempt(attempt: Omit<QuestionAttempt, 'id' | 'timestamp'>) {
    const attempts = this.getAttemptsLog();
    const newAttempt: QuestionAttempt = {
      ...attempt,
      id: 'att_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
      timestamp: Date.now()
    };
    attempts.push(newAttempt);
    localStorage.setItem(STORAGE_KEYS.ATTEMPTS_LOG, JSON.stringify(attempts));

    if (db) {
      try {
        addDoc(collection(db, 'attempts'), newAttempt).catch(() => {});
      } catch (e) {}
    }
  }

  // Mini-game progress
  static getGameProgress(): Record<string, MiniGameProgress> {
    const raw = localStorage.getItem(STORAGE_KEYS.GAME_PROGRESS);
    if (!raw) return {};
    try {
      return JSON.parse(raw);
    } catch {
      return {};
    }
  }

  static saveGameScore(gameId: string, score: number) {
    const progress = this.getGameProgress();
    const current = progress[gameId] || { gameId, highScore: 0, playedCount: 0, lastPlayed: 0 };
    current.playedCount += 1;
    current.lastPlayed = Date.now();
    if (score > current.highScore) {
      current.highScore = score;
    }
    progress[gameId] = current;
    localStorage.setItem(STORAGE_KEYS.GAME_PROGRESS, JSON.stringify(progress));
  }
}
