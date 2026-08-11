import React, { useState, useEffect } from 'react';
import { StorageService } from '../../services/storage';
import { RotateCw, Award, CheckCircle } from 'lucide-react';

interface Card {
  id: number;
  val: string;
  matchId: number;
  isFlipped: boolean;
  isMatched: boolean;
}

export const MemoryGame: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const PAIRS = [
    { val: 'sin(30°)', matchId: 1 },
    { val: '1/2', matchId: 1 },
    { val: 'cos(60°)', matchId: 2 },
    { val: '0.5', matchId: 2 },
    { val: 'tan(45°)', matchId: 3 },
    { val: '1', matchId: 3 },
    { val: '\u03c0 rad', matchId: 4 },
    { val: '180°', matchId: 4 },
    { val: 'sin²\u03b8 + cos²\u03b8', matchId: 5 },
    { val: '1', matchId: 5 },
    { val: 'Pitágoras', matchId: 6 },
    { val: 'c² = a² + b²', matchId: 6 }
  ];

  const [cards, setCards] = useState<Card[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matchesCount, setMatchesCount] = useState(0);

  useEffect(() => {
    initGame();
  }, []);

  const initGame = () => {
    const shuffled = [...PAIRS]
      .sort(() => Math.random() - 0.5)
      .map((item, index) => ({
        id: index,
        val: item.val,
        matchId: item.matchId,
        isFlipped: false,
        isMatched: false
      }));
    setCards(shuffled);
    setFlipped([]);
    setMoves(0);
    setMatchesCount(0);
  };

  const handleCardClick = (id: number) => {
    if (flipped.length === 2) return;
    const clickedCard = cards.find(c => c.id === id);
    if (!clickedCard || clickedCard.isFlipped || clickedCard.isMatched) return;

    const newCards = cards.map(c => c.id === id ? { ...c, isFlipped: true } : c);
    setCards(newCards);

    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(prev => prev + 1);
      const card1 = newCards.find(c => c.id === newFlipped[0]);
      const card2 = newCards.find(c => c.id === newFlipped[1]);

      if (card1 && card2 && card1.matchId === card2.matchId) {
        // Match found
        setTimeout(() => {
          setCards(prev => prev.map(c => c.matchId === card1.matchId ? { ...c, isMatched: true } : c));
          setFlipped([]);
          setMatchesCount(prev => {
            const updated = prev + 1;
            if (updated === PAIRS.length / 2) {
              StorageService.saveGameScore('memory', 100);
              StorageService.addReward(120, 30);
            }
            return updated;
          });
        }, 500);
      } else {
        // Unflip
        setTimeout(() => {
          setCards(prev => prev.map(c => newFlipped.includes(c.id) ? { ...c, isFlipped: false } : c));
          setFlipped([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 max-w-2xl mx-auto space-y-4">
      <div className="flex justify-between items-center border-b pb-3">
        <div>
          <h3 className="font-extrabold text-slate-800 text-lg">Memoria Trigonométrica</h3>
          <p className="text-xs text-slate-500">Encuentra las parejas de identidades, ángulos y valores equivalentes.</p>
        </div>

        <div className="flex items-center gap-3 text-xs font-bold">
          <span className="bg-slate-100 px-3 py-1 rounded-lg">Movimientos: {moves}</span>
          <button onClick={initGame} className="p-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700">
            <RotateCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {cards.map(c => (
          <button
            key={c.id}
            onClick={() => handleCardClick(c.id)}
            className={`h-24 rounded-xl font-bold text-xs p-2 transition-all flex items-center justify-center text-center shadow ${
              c.isFlipped || c.isMatched
                ? 'bg-indigo-600 text-white rotate-0'
                : 'bg-slate-800 text-transparent hover:bg-slate-700'
            }`}
          >
            {(c.isFlipped || c.isMatched) ? c.val : '?'}
          </button>
        ))}
      </div>

      {matchesCount === PAIRS.length / 2 && (
        <div className="p-4 bg-emerald-50 text-emerald-900 rounded-xl border border-emerald-200 text-center space-y-2">
          <p className="font-extrabold text-sm">¡Completado en {moves} movimientos! (+120 XP)</p>
          <button onClick={onFinish} className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-lg shadow">
            Volver al Arcade
          </button>
        </div>
      )}
    </div>
  );
};
