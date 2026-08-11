import React, { useState } from 'react';
import { WorldDefinition, StudentStats } from '../../types';
import { WORLDS_DATA } from '../../data/worldsData';
import { Lock, Star, Play, CheckCircle2, Award, BookOpen, ChevronRight, Zap } from 'lucide-react';

interface WorldMapProps {
  stats: StudentStats;
  onSelectWorld: (world: WorldDefinition) => void;
}

export const WorldMap: React.FC<WorldMapProps> = ({ stats, onSelectWorld }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');

  const filteredWorlds = WORLDS_DATA.filter(w => {
    if (selectedCategory === 'todos') return true;
    return w.category === selectedCategory;
  });

  const categories = [
    { id: 'todos', label: 'Todos los Mundos (17)' },
    { id: 'fundamentos', label: 'Fundamentos (0-3)' },
    { id: 'trigonometria', label: 'Trigonometría (4-10)' },
    { id: 'funciones', label: 'Funciones & Análisis (11-15)' },
    { id: 'evaluacion', label: 'Evaluación Saber 11° (16)' }
  ];

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 text-white p-6 md:p-8 border border-slate-800 shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-bold mb-3">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Ruta de Aprendizaje Gamificada Grado 10°</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight bg-gradient-to-r from-white via-indigo-100 to-indigo-300 bg-clip-text text-transparent">
            Mapa de Mundos Trigonométricos
          </h1>
          <p className="text-sm text-slate-300 mt-2 leading-relaxed">
            Supera los 17 mundos interactivos, realiza ejercicios parametrizados, explora el círculo trigonométrico y domina las competencias matemáticas Saber 11°.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-bold">
            <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700">
              <span className="text-emerald-400">{stats.completedWorlds.length} / 17</span>
              <span className="text-slate-400">Completados</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700">
              <span className="text-indigo-400">{stats.unlockedWorlds.length} / 17</span>
              <span className="text-slate-400">Desbloqueados</span>
            </div>
          </div>
        </div>

        {/* Decorative background glow */}
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Category filter tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === cat.id
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 ring-2 ring-indigo-500/20'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Worlds Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredWorlds.map((world) => {
          const isUnlocked = stats.unlockedWorlds.includes(world.id) || stats.xp >= world.minXpToUnlock;
          const isCompleted = stats.completedWorlds.includes(world.id);
          const worldScore = stats.worldScores[world.id];

          return (
            <div
              key={world.id}
              onClick={() => isUnlocked && onSelectWorld(world)}
              className={`relative rounded-2xl p-5 border transition-all duration-300 flex flex-col justify-between ${
                isUnlocked
                  ? 'bg-white border-slate-200 shadow-md hover:shadow-xl hover:-translate-y-1 cursor-pointer group'
                  : 'bg-slate-100/80 border-slate-200 opacity-60 cursor-not-allowed'
              }`}
            >
              {/* Top Badge & Status */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                    world.category === 'fundamentos' ? 'bg-blue-100 text-blue-700' :
                    world.category === 'trigonometria' ? 'bg-purple-100 text-purple-700' :
                    world.category === 'funciones' ? 'bg-indigo-100 text-indigo-700' :
                    'bg-amber-100 text-amber-800'
                  }`}>
                    {world.category}
                  </span>

                  {isCompleted ? (
                    <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Completado</span>
                    </div>
                  ) : !isUnlocked ? (
                    <div className="flex items-center gap-1 text-slate-500 text-xs font-bold bg-slate-200/80 px-2.5 py-0.5 rounded-full">
                      <Lock className="w-3.5 h-3.5" />
                      <span>{world.minXpToUnlock} XP requ.</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-indigo-600 text-xs font-bold bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-200">
                      <Play className="w-3 h-3 fill-indigo-600" />
                      <span>Disponible</span>
                    </div>
                  )}
                </div>

                {/* World Title & Description */}
                <h3 className="font-extrabold text-base text-slate-800 group-hover:text-indigo-600 transition-colors">
                  {world.title}
                </h3>
                <p className="text-xs text-indigo-600 font-semibold mt-0.5">{world.subtitle}</p>
                <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                  {world.description}
                </p>
              </div>

              {/* Card Footer */}
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                {isUnlocked ? (
                  <div className="flex items-center gap-1 text-amber-500">
                    {[1, 2, 3].map(star => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          worldScore && worldScore.stars >= star
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                ) : (
                  <span className="text-[11px] text-slate-400 italic">Desbloquéalo ganando más XP</span>
                )}

                {isUnlocked && (
                  <div className="flex items-center gap-1 font-bold text-indigo-600 group-hover:translate-x-1 transition-transform">
                    <span>Ingresar</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
