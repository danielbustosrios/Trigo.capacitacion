import React from 'react';
import { UserProfile, StudentStats } from '../../types';
import { Flame, Award, Zap, Coins, UserCheck, Shield, Sparkles, BookOpen, Gamepad2, LayoutDashboard, LogOut } from 'lucide-react';

interface HeaderProps {
  currentUser: UserProfile | null;
  stats: StudentStats;
  currentTab: 'worlds' | 'arcade' | 'teacher' | 'profile';
  setCurrentTab: (tab: 'worlds' | 'arcade' | 'teacher' | 'profile') => void;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  stats,
  currentTab,
  setCurrentTab,
  onOpenAuth,
  onLogout
}) => {
  const isTeacher = currentUser?.role === 'teacher';
  const xpInLevel = stats.xp % 250;
  const xpPercent = Math.min(100, Math.floor((xpInLevel / 250) * 100));

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur border-b border-slate-800 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand logo & title */}
        <div 
          onClick={() => setCurrentTab(isTeacher ? 'teacher' : 'worlds')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-transparent">
              TrigMaster 10°
            </span>
            <span className="hidden sm:inline-block ml-2 text-xs bg-indigo-500/20 text-indigo-300 font-semibold px-2 py-0.5 rounded-full border border-indigo-500/30">
              Trigonometría & Lógica
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-800/80 p-1 rounded-xl border border-slate-700/60">
          <button
            onClick={() => setCurrentTab('worlds')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              currentTab === 'worlds' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Mundos (0-16)</span>
          </button>

          <button
            onClick={() => setCurrentTab('arcade')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              currentTab === 'arcade' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <Gamepad2 className="w-4 h-4 text-pink-400" />
            <span>Juegos Lógicos (13)</span>
          </button>

          {isTeacher && (
            <button
              onClick={() => setCurrentTab('teacher')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                currentTab === 'teacher' ? 'bg-emerald-600 text-white shadow-md' : 'text-emerald-400 hover:text-white hover:bg-emerald-700/50'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Panel Profesor</span>
            </button>
          )}
        </nav>

        {/* User Stats & Profile Controls */}
        <div className="flex items-center gap-3">
          {/* Gamification Bar (Only for Student Role) */}
          {!isTeacher && (
            <div className="hidden sm:flex items-center gap-3">
              {/* Streak Pill */}
              <div className="flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 rounded-full text-xs font-bold text-amber-400">
                <Flame className="w-4 h-4 fill-amber-400 animate-pulse text-amber-400" />
                <span>{stats.streak} Días</span>
              </div>

              {/* XP Pill */}
              <div className="flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/30 px-3 py-1.5 rounded-full text-xs font-bold text-indigo-300">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>{stats.xp} XP</span>
              </div>

              {/* Coins Pill */}
              <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-full text-xs font-bold text-emerald-400">
                <Coins className="w-4 h-4 text-emerald-400" />
                <span>{stats.coins}</span>
              </div>
            </div>
          )}

          {/* User Button / Profile */}
          {currentUser ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentTab('profile')}
                className="flex items-center gap-2.5 p-1 rounded-xl bg-slate-800 border border-slate-700 hover:border-slate-600 transition-colors"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-8 h-8 rounded-lg object-cover ring-2 ring-indigo-500/50"
                />
                <div className="hidden md:block text-left pr-2">
                  <p className="text-xs font-bold text-slate-100 truncate max-w-[100px]">{currentUser.name}</p>
                  <p className="text-[10px] text-indigo-400 font-semibold uppercase">{currentUser.role === 'teacher' ? 'Profesor' : 'Estudiante'}</p>
                </div>
              </button>

              <button
                onClick={onLogout}
                title="Cerrar sesión"
                className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all"
            >
              <UserCheck className="w-4 h-4" />
              <span>Ingresar</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
