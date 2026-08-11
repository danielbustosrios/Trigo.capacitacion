import React, { useState } from 'react';
import { StorageService } from '../../services/storage';
import { Dices, RotateCw, Trophy } from 'lucide-react';

export const RouletteGame: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const QUESTS = [
    { text: '¿Cuánto vale sin(0°)?', ans: '0', options: ['0', '1', '1/2', 'Indefinido'] },
    { text: '¿Cuánto vale cos(0°)?', ans: '1', options: ['0', '1', '1/2', 'Indefinido'] },
    { text: '¿Qué es el Teorema de Pitágoras?', ans: 'c² = a² + b²', options: ['c² = a² + b²', 'a + b = c', 'a² - b² = c', 'a · b = c'] },
    { text: '¿A cuánto equivale 360° en radianes?', ans: '2π rad', options: ['2π rad', 'π rad', 'π/2 rad', '4π rad'] }
  ];

  const [spinning, setSpinning] = useState(false);
  const [currentQuest, setCurrentQuest] = useState<typeof QUESTS[0] | null>(null);
  const [selectedAns, setSelectedAns] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const spinWheel = () => {
    setSpinning(true);
    setSelectedAns(null);
    setIsCorrect(null);
    setTimeout(() => {
      const randIdx = Math.floor(Math.random() * QUESTS.length);
      setCurrentQuest(QUESTS[randIdx]);
      setSpinning(false);
    }, 1000);
  };

  const handleAnswer = (opt: string) => {
    if (!currentQuest) return;
    setSelectedAns(opt);
    const correct = opt === currentQuest.ans;
    setIsCorrect(correct);
    if (correct) {
      StorageService.saveGameScore('roulette', 100);
      StorageService.addReward(100, 25);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200 max-w-md mx-auto space-y-4 text-center">
      <div className="border-b pb-3">
        <h3 className="font-extrabold text-slate-800 text-lg">Ruleta Matemática Trigonométrica</h3>
        <p className="text-xs text-slate-500">Gira la ruleta y responde el desafío aleatorio para ganar monedas.</p>
      </div>

      <div className="py-6 flex justify-center">
        <div className={`w-32 h-32 rounded-full border-4 border-indigo-600 bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white shadow-xl transition-transform duration-1000 ${spinning ? 'rotate-[720deg]' : ''}`}>
          <Dices className="w-12 h-12" />
        </div>
      </div>

      {!currentQuest ? (
        <button
          onClick={spinWheel}
          disabled={spinning}
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-600/20"
        >
          {spinning ? 'Girando Ruleta...' : 'Girar Ruleta'}
        </button>
      ) : (
        <div className="space-y-4">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 font-bold text-xs text-slate-800">
            {currentQuest.text}
          </div>

          <div className="grid grid-cols-2 gap-2">
            {currentQuest.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(opt)}
                disabled={selectedAns !== null}
                className={`p-3 rounded-xl border text-xs font-bold transition-all ${
                  selectedAns === opt
                    ? isCorrect
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-red-600 text-white border-red-600'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {isCorrect !== null && (
            <div className="pt-2">
              <button onClick={spinWheel} className="px-4 py-2 bg-slate-900 text-white font-bold text-xs rounded-xl shadow">
                Girar de Nuevo
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
