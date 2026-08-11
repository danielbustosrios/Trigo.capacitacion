import React, { useState } from 'react';
import { UserProfile, StudentStats } from '../../types';
import { BADGES_DATA } from '../../data/badgesData';
import { AVATAR_PRESETS, StorageService } from '../../services/storage';
import { WORLDS_DATA } from '../../data/worldsData';
import { X, Award, Flame, Coins, Clock, CheckCircle2, User, Sparkles } from 'lucide-react';

interface ProfileModalProps {
  isOpen: boolean;
  user: UserProfile | null;
  stats: StudentStats;
  onClose: () => void;
  onUpdateUser: (updated: UserProfile) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  user,
  stats,
  onClose,
  onUpdateUser
}) => {
  if (!isOpen || !user) return null;

  const [selectedAvatar, setSelectedAvatar] = useState(user.avatar);
  const totalMinutes = Math.round(stats.totalTimeSeconds / 60);

  const handleSaveAvatar = (newAvatar: string) => {
    setSelectedAvatar(newAvatar);
    const updated = { ...user, avatar: newAvatar };
    StorageService.setCurrentUser(updated);
    onUpdateUser(updated);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col relative">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <img
              src={selectedAvatar}
              alt={user.name}
              className="w-20 h-20 rounded-2xl object-cover ring-4 ring-indigo-500/50 shadow-xl"
            />
            <div className="text-center sm:text-left">
              <span className="text-[10px] font-extrabold uppercase bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full border border-indigo-500/30">
                {user.role === 'teacher' ? 'Profesor Docente' : `Estudiante Grado ${user.grade || '10°'}`}
              </span>
              <h2 className="text-2xl font-black text-white mt-1">{user.name}</h2>
              <p className="text-xs text-slate-300 mt-0.5">{user.email}</p>
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Key Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="bg-indigo-50 p-3.5 rounded-2xl border border-indigo-100">
              <span className="text-xs font-bold text-indigo-700">Nivel de Dominio</span>
              <p className="font-extrabold text-2xl text-indigo-900 mt-1">{stats.level}</p>
            </div>

            <div className="bg-amber-50 p-3.5 rounded-2xl border border-amber-100">
              <span className="text-xs font-bold text-amber-700">Monedas</span>
              <p className="font-extrabold text-2xl text-amber-900 mt-1">{stats.coins}</p>
            </div>

            <div className="bg-orange-50 p-3.5 rounded-2xl border border-orange-100">
              <span className="text-xs font-bold text-orange-700">Racha de Estudio</span>
              <p className="font-extrabold text-2xl text-orange-900 mt-1">{stats.streak} días</p>
            </div>

            <div className="bg-emerald-50 p-3.5 rounded-2xl border border-emerald-100">
              <span className="text-xs font-bold text-emerald-700">Tiempo de Estudio</span>
              <p className="font-extrabold text-2xl text-emerald-900 mt-1">{totalMinutes} min</p>
            </div>
          </div>

          {/* Change Avatar Picker */}
          <div>
            <h3 className="font-extrabold text-slate-800 text-sm mb-3">Personaliza tu Avatar:</h3>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {AVATAR_PRESETS.map((av, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSaveAvatar(av)}
                  className={`relative rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                    selectedAvatar === av ? 'border-indigo-600 scale-105 ring-2 ring-indigo-500/30' : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={av} alt={`Avatar ${idx}`} className="w-14 h-14 object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Badges Collection */}
          <div>
            <h3 className="font-extrabold text-slate-800 text-sm mb-3">Insignias y Logros Obtenidos ({stats.badges.length} / {BADGES_DATA.length}):</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BADGES_DATA.map(badge => {
                const isUnlocked = stats.badges.includes(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`p-3.5 rounded-2xl border flex items-center gap-3 transition-all ${
                      isUnlocked ? 'bg-amber-50/60 border-amber-200' : 'bg-slate-50 border-slate-200 opacity-50'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold shadow ${
                      isUnlocked ? 'bg-amber-500 text-white' : 'bg-slate-300 text-slate-600'
                    }`}>
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-xs text-slate-800">{badge.title}</h4>
                      <p className="text-[11px] text-slate-500 line-clamp-1">{badge.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
