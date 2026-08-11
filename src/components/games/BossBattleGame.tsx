import React, { useState, useEffect } from 'react';
import { StorageService } from '../../services/storage';
import { Shield, Zap, Heart, Trophy, Swords, Flame } from 'lucide-react';

export const BossBattleGame: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [bossHp, setBossHp] = useState(100);
  const [playerHp, setPlayerHp] = useState(100);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [isWon, setIsWon] = useState(false);
  const [isLost, setIsLost] = useState(false);

  const BOSS_QUESTIONS = [
    {
      q: '¿Cuál es el valor exacto de sin(30°)?',
      options: ['1/2', '√3/2', '1', '0'],
      correct: '1/2'
    },
    {
      q: 'Si a = 3 y b = 4 en un triángulo rectángulo, ¿cuánto mide la hipotenusa c?',
      options: ['5', '7', '12', '25'],
      correct: '5'
    },
    {
      q: '¿A cuántos radianes equivalen 180°?',
      options: ['π rad', '2π rad', 'π/2 rad', 'π/4 rad'],
      correct: 'π rad'
    },
    {
      q: '¿Cuál es la relación de la razón Tangente?',
      options: ['Opuesto / Adyacente', 'Adyacente / Hipotenusa', 'Opuesto / Hipotenusa', 'Hipotenusa / Opuesto'],
      correct: 'Opuesto / Adyacente'
    }
  ];

  const handleAnswer = (option: string) => {
    const q = BOSS_QUESTIONS[currentQIndex];
    if (option === q.correct) {
      const newBossHp = Math.max(0, bossHp - 25);
      setBossHp(newBossHp);
      if (newBossHp === 0) {
        setIsWon(true);
        StorageService.saveGameScore('boss_battle', 100);
        StorageService.addReward(250, 60);
      } else {
        setCurrentQIndex(prev => (prev + 1) % BOSS_QUESTIONS.length);
      }
    } else {
      const newPlayerHp = Math.max(0, playerHp - 25);
      setPlayerHp(newPlayerHp);
      if (newPlayerHp === 0) {
        setIsLost(true);
      }
    }
  };

  return (
    <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 max-w-xl mx-auto space-y-6 shadow-2xl relative overflow-hidden">
      {/* Header / Battle Title */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <Swords className="w-6 h-6 text-red-500 animate-pulse" />
          <h3 className="font-extrabold text-lg text-white">Batalla de Jefes: El Kraken Trigonométrico</h3>
        </div>
      </div>

      {/* Health Bars */}
      <div className="grid grid-cols-2 gap-4">
        {/* Player HP */}
        <div className="bg-slate-800/80 p-3 rounded-2xl border border-slate-700">
          <div className="flex justify-between text-xs font-bold mb-1">
            <span className="text-emerald-400">Jugador (Tú)</span>
            <span>{playerHp} / 100 HP</span>
          </div>
          <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 transition-all" style={{ width: `${playerHp}%` }} />
          </div>
        </div>

        {/* Boss HP */}
        <div className="bg-slate-800/80 p-3 rounded-2xl border border-slate-700">
          <div className="flex justify-between text-xs font-bold mb-1">
            <span className="text-red-400">Kraken Trigonométrico</span>
            <span>{bossHp} / 100 HP</span>
          </div>
          <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-red-500 transition-all" style={{ width: `${bossHp}%` }} />
          </div>
        </div>
      </div>

      {/* Battle Canvas / Monster Image Area */}
      {!isWon && !isLost ? (
        <div className="space-y-4">
          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 text-center">
            <span className="text-xs text-indigo-400 font-extrabold uppercase">Ataque Trigonométrico</span>
            <p className="font-bold text-sm text-slate-100 mt-2">{BOSS_QUESTIONS[currentQIndex].q}</p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {BOSS_QUESTIONS[currentQIndex].options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(opt)}
                className="p-3 bg-slate-800 hover:bg-indigo-600 text-white font-bold text-xs rounded-xl border border-slate-700 transition-all text-center"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      ) : isWon ? (
        <div className="text-center py-6 space-y-3 bg-emerald-950/60 p-6 rounded-2xl border border-emerald-500/30">
          <Trophy className="w-12 h-12 text-amber-400 mx-auto animate-bounce" />
          <h4 className="font-extrabold text-xl text-emerald-300">¡Has Derrotado al Kraken Trigonométrico!</h4>
          <p className="text-xs text-slate-300">Obtuviste +250 XP y +60 Monedas por tu victoria en combate.</p>
          <button onClick={onFinish} className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow">
            Volver al Arcade
          </button>
        </div>
      ) : (
        <div className="text-center py-6 space-y-3 bg-red-950/60 p-6 rounded-2xl border border-red-500/30">
          <h4 className="font-extrabold text-xl text-red-300">Has Sido Derrotado...</h4>
          <p className="text-xs text-slate-300">Revisa la teoría de los mundos e inténtalo de nuevo.</p>
          <button onClick={() => { setBossHp(100); setPlayerHp(100); setIsLost(false); }} className="px-5 py-2.5 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-xl shadow">
            Reintentar Batalla
          </button>
        </div>
      )}
    </div>
  );
};
