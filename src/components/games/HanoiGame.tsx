import React, { useState } from 'react';
import { StorageService } from '../../services/storage';
import { RotateCw, Trophy } from 'lucide-react';

export const HanoiGame: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [towers, setTowers] = useState<number[][]>([[3, 2, 1], [], []]);
  const [selectedTower, setSelectedTower] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);

  const handleTowerClick = (index: number) => {
    if (isWon) return;

    if (selectedTower === null) {
      if (towers[index].length > 0) {
        setSelectedTower(index);
      }
    } else {
      if (selectedTower === index) {
        setSelectedTower(null);
        return;
      }

      const source = [...towers[selectedTower]];
      const target = [...towers[index]];
      const diskToMove = source[source.length - 1];

      if (target.length === 0 || target[target.length - 1] > diskToMove) {
        source.pop();
        target.push(diskToMove);

        const newTowers = [...towers];
        newTowers[selectedTower] = source;
        newTowers[index] = target;

        setTowers(newTowers);
        setMoves(prev => prev + 1);

        if (newTowers[2].length === 3) {
          setIsWon(true);
          StorageService.saveGameScore('hanoi', 100);
          StorageService.addReward(150, 40);
        }
      }
      setSelectedTower(null);
    }
  };

  const resetGame = () => {
    setTowers([[3, 2, 1], [], []]);
    setSelectedTower(null);
    setMoves(0);
    setIsWon(false);
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 max-w-2xl mx-auto space-y-4">
      <div className="flex justify-between items-center border-b pb-3">
        <div>
          <h3 className="font-extrabold text-slate-800 text-lg">Torres de Hanói</h3>
          <p className="text-xs text-slate-500">Mueve los 3 discos a la torre derecha. Un disco grande no puede ir sobre uno pequeño.</p>
        </div>

        <div className="flex items-center gap-3 text-xs font-bold">
          <span className="bg-slate-100 px-3 py-1 rounded-lg">Movimientos: {moves} (Mínimo 7)</span>
          <button onClick={resetGame} className="p-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700">
            <RotateCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 h-56 items-end bg-slate-900 rounded-2xl p-6 relative">
        {towers.map((tower, tIdx) => (
          <div
            key={tIdx}
            onClick={() => handleTowerClick(tIdx)}
            className={`flex flex-col-reverse items-center h-full relative cursor-pointer group p-2 rounded-xl border transition-all ${
              selectedTower === tIdx ? 'border-indigo-500 bg-indigo-950/40' : 'border-slate-800 hover:bg-slate-800/40'
            }`}
          >
            {/* Vertical Pole */}
            <div className="w-2.5 h-36 bg-slate-700 rounded-t-full absolute bottom-2 z-0" />

            {/* Base */}
            <div className="w-full h-3 bg-slate-700 rounded-full z-10" />

            {/* Disks */}
            <div className="flex flex-col-reverse items-center z-10 space-y-1 mb-1 w-full">
              {tower.map((disk) => {
                const widths = ['w-12', 'w-20', 'w-28'];
                const colors = ['bg-pink-500', 'bg-indigo-500', 'bg-purple-500'];
                return (
                  <div
                    key={disk}
                    className={`${widths[disk - 1]} h-7 ${colors[disk - 1]} rounded-lg shadow-md border border-white/20 flex items-center justify-center text-white text-xs font-bold`}
                  >
                    {disk}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {isWon && (
        <div className="p-4 bg-emerald-50 text-emerald-900 rounded-xl border border-emerald-200 text-center space-y-2">
          <p className="font-extrabold text-sm flex items-center justify-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <span>¡Torres resueltas perfectamente en {moves} pasos! (+150 XP)</span>
          </p>
          <button onClick={onFinish} className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-lg shadow">
            Volver al Arcade
          </button>
        </div>
      )}
    </div>
  );
};
