import React, { useState } from 'react';
import { StorageService } from '../../services/storage';
import { CheckCircle2, RotateCw } from 'lucide-react';

export const SudokuGame: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  // 4x4 Grid representation: 1 = '1/2', 2 = '1', 3 = '\u221a2/2', 4 = '\u221a3/2'
  const INITIAL_GRID = [
    [1, 2, 0, 4],
    [0, 4, 1, 0],
    [0, 1, 4, 0],
    [4, 0, 2, 1]
  ];

  const SOLUTION = [
    [1, 2, 3, 4],
    [3, 4, 1, 2],
    [2, 1, 4, 3],
    [4, 3, 2, 1]
  ];

  const SYMBOLS: Record<number, string> = {
    1: '1/2',
    2: '1',
    3: '\u221a2/2',
    4: '\u221a3/2'
  };

  const [grid, setGrid] = useState<number[][]>(INITIAL_GRID);
  const [selectedCell, setSelectedCell] = useState<[number, number] | null>(null);
  const [isWon, setIsWon] = useState(false);

  const handleSelectNumber = (num: number) => {
    if (!selectedCell || isWon) return;
    const [r, c] = selectedCell;
    if (INITIAL_GRID[r][c] !== 0) return; // Original cell fixed

    const newGrid = grid.map((row, ri) =>
      row.map((val, ci) => (ri === r && ci === c ? num : val))
    );
    setGrid(newGrid);

    // Check solution
    let correct = true;
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (newGrid[r][c] !== SOLUTION[r][c]) correct = false;
      }
    }

    if (correct) {
      setIsWon(true);
      StorageService.saveGameScore('sudoku', 100);
      StorageService.addReward(180, 50);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 max-w-md mx-auto space-y-4">
      <div className="border-b pb-3">
        <h3 className="font-extrabold text-slate-800 text-lg">Sudoku Trigonométrico 4x4</h3>
        <p className="text-xs text-slate-500">Completa la cuadrícula sin repetir valores notables por fila o columna.</p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-4 gap-2 bg-slate-900 p-4 rounded-2xl">
        {grid.map((row, r) =>
          row.map((val, c) => {
            const isFixed = INITIAL_GRID[r][c] !== 0;
            const isSelected = selectedCell?.[0] === r && selectedCell?.[1] === c;

            return (
              <button
                key={`${r}-${c}`}
                onClick={() => setSelectedCell([r, c])}
                className={`h-16 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center border ${
                  isFixed
                    ? 'bg-slate-800 text-amber-400 border-slate-700 font-extrabold'
                    : isSelected
                    ? 'bg-indigo-600 text-white border-indigo-400 ring-2 ring-indigo-300'
                    : val !== 0
                    ? 'bg-indigo-900/60 text-indigo-200 border-indigo-700'
                    : 'bg-slate-900 text-slate-600 border-slate-800 hover:border-slate-700'
                }`}
              >
                {val !== 0 ? SYMBOLS[val] : ''}
              </button>
            );
          })
        )}
      </div>

      {/* Number Pad */}
      <div className="grid grid-cols-4 gap-2">
        {[1, 2, 3, 4].map(num => (
          <button
            key={num}
            onClick={() => handleSelectNumber(num)}
            className="py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-xs rounded-xl border border-slate-200 shadow"
          >
            {SYMBOLS[num]}
          </button>
        ))}
      </div>

      {isWon && (
        <div className="p-4 bg-emerald-50 text-emerald-900 rounded-xl border border-emerald-200 text-center space-y-2">
          <p className="font-extrabold text-sm">¡Sudoku Trigonométrico Resuelto! (+180 XP)</p>
          <button onClick={onFinish} className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-lg shadow">
            Volver al Arcade
          </button>
        </div>
      )}
    </div>
  );
};
