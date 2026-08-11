import React, { useState } from 'react';
import { MemoryGame } from '../games/MemoryGame';
import { HanoiGame } from '../games/HanoiGame';
import { SudokuGame } from '../games/SudokuGame';
import { FlowGame } from '../games/FlowGame';
import { BossBattleGame } from '../games/BossBattleGame';
import { EscapeRoomGame } from '../games/EscapeRoomGame';
import { RouletteGame } from '../games/RouletteGame';
import { Gamepad2, Brain, Sparkles, Trophy, ArrowLeft, Flame, Play, ShieldAlert } from 'lucide-react';

export const GamifiedArcade: React.FC = () => {
  const [activeGame, setActiveGame] = useState<string | null>(null);

  const GAMES = [
    { id: 'memory', title: '1. Memoria Trigonométrica', desc: 'Encuentra las parejas de valores y ángulos equivalentes.', icon: Brain, badge: 'Lógica', color: 'bg-purple-500' },
    { id: 'hanoi', title: '2. Torres de Hanói', desc: 'Reordena los discos lógicos con el mínimo de movimientos.', icon: Trophy, badge: 'Estrategia', color: 'bg-blue-500' },
    { id: 'sudoku', title: '3. Sudoku 4x4', desc: 'Completa la cuadrícula con valores notables sin repetir.', icon: Gamepad2, badge: 'Numérico', color: 'bg-indigo-500' },
    { id: 'flow', title: '4. Flow Lógico', desc: 'Conecta nodos de razones trigonométricas sin cruzarlos.', icon: Sparkles, badge: 'Lógica', color: 'bg-emerald-500' },
    { id: 'boss_battle', title: '5. Batalla contra Jefe', desc: 'Enfrenta al Kraken Trigonométrico respondiendo rápido.', icon: Flame, badge: 'Desafío', color: 'bg-red-500' },
    { id: 'escape_room', title: '6. Escape Room', desc: 'Descifra 3 cerrojos trigonométricos para escapar del lab.', icon: ShieldAlert, badge: 'Misterio', color: 'bg-amber-500' },
    { id: 'roulette', title: '7. Ruleta Matemática', desc: 'Gira la ruleta y responde desafíos sorpresa para ganar XP.', icon: Trophy, badge: 'Azar y Saber', color: 'bg-pink-500' }
  ];

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 md:p-8 border border-purple-800/50 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold border border-purple-500/30 mb-3">
            <Gamepad2 className="w-3.5 h-3.5 text-pink-400" />
            <span>Arcade de Pensamiento Lógico Matemático</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Juegos Lógicos & Desafíos</h1>
          <p className="text-xs text-slate-300 mt-2 leading-relaxed">
            Ejercita tu razonamiento espacial, memoria, resolución de problemas y reflejos matemáticos acumulando XP y recompensas.
          </p>
        </div>
      </div>

      {/* Main Content: Selected Game View OR Selection Grid */}
      {activeGame ? (
        <div className="space-y-4">
          <button
            onClick={() => setActiveGame(null)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 text-slate-200 hover:text-white rounded-xl text-xs font-bold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Regresar al Menú del Arcade</span>
          </button>

          {activeGame === 'memory' && <MemoryGame onFinish={() => setActiveGame(null)} />}
          {activeGame === 'hanoi' && <HanoiGame onFinish={() => setActiveGame(null)} />}
          {activeGame === 'sudoku' && <SudokuGame onFinish={() => setActiveGame(null)} />}
          {activeGame === 'flow' && <FlowGame onFinish={() => setActiveGame(null)} />}
          {activeGame === 'boss_battle' && <BossBattleGame onFinish={() => setActiveGame(null)} />}
          {activeGame === 'escape_room' && <EscapeRoomGame onFinish={() => setActiveGame(null)} />}
          {activeGame === 'roulette' && <RouletteGame onFinish={() => setActiveGame(null)} />}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {GAMES.map(game => {
            const IconComp = game.icon;
            return (
              <div
                key={game.id}
                onClick={() => setActiveGame(game.id)}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl ${game.color} text-white flex items-center justify-center shadow-md`}>
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      {game.badge}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-base text-slate-800 group-hover:text-indigo-600 transition-colors">
                    {game.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{game.desc}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-indigo-600">
                  <span>Jugar Ahora</span>
                  <Play className="w-4 h-4 fill-indigo-600 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
