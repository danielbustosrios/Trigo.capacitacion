import React, { useState } from 'react';
import { StorageService } from '../../services/storage';

export const FlowGame: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  // Flow grid state (5x5) where matching nodes must be connected
  const NODES = [
    { id: 1, color: 'bg-red-500', label: 'sin(90°)', start: [0, 0], end: [4, 0] },
    { id: 2, color: 'bg-blue-500', label: 'cos(0°)', start: [0, 4], end: [4, 4] },
    { id: 3, color: 'bg-emerald-500', label: '1', start: [2, 2], end: [0, 2] }
  ];

  const [connected, setConnected] = useState<number[]>([]);

  const handleConnect = (id: number) => {
    if (!connected.includes(id)) {
      const newConn = [...connected, id];
      setConnected(newConn);
      if (newConn.length === 3) {
        StorageService.saveGameScore('flow', 100);
        StorageService.addReward(140, 35);
      }
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 max-w-md mx-auto space-y-4">
      <div className="border-b pb-3">
        <h3 className="font-extrabold text-slate-800 text-lg">Flow Trigonométrico</h3>
        <p className="text-xs text-slate-500">Haz clic en los pares equivalentes para activar las conexiones de flujo lógico.</p>
      </div>

      <div className="space-y-3">
        {NODES.map(node => {
          const isDone = connected.includes(node.id);
          return (
            <div
              key={node.id}
              onClick={() => handleConnect(node.id)}
              className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                isDone ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-4 h-4 rounded-full ${node.color}`} />
                <span className="font-bold text-xs text-slate-800">{node.label} \u21d2 Conexión Lógica</span>
              </div>
              <span className={`text-xs font-bold ${isDone ? 'text-emerald-600' : 'text-slate-400'}`}>
                {isDone ? 'Conectado \u2713' : 'Conectar'}
              </span>
            </div>
          );
        })}
      </div>

      {connected.length === 3 && (
        <div className="p-4 bg-emerald-50 text-emerald-900 rounded-xl border border-emerald-200 text-center space-y-2">
          <p className="font-extrabold text-sm">¡Flujo completado con éxito! (+140 XP)</p>
          <button onClick={onFinish} className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-lg shadow">
            Volver al Arcade
          </button>
        </div>
      )}
    </div>
  );
};
