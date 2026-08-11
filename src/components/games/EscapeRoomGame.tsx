import React, { useState } from 'react';
import { StorageService } from '../../services/storage';
import { KeyRound, DoorClosed, DoorOpen, ShieldCheck } from 'lucide-react';

export const EscapeRoomGame: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [code1, setCode1] = useState(''); // 180 (grad to rad conversion)
  const [code2, setCode2] = useState(''); // 5 (Pythagoras 3,4,5)
  const [code3, setCode3] = useState(''); // 1 (tan 45)

  const [unlocked1, setUnlocked1] = useState(false);
  const [unlocked2, setUnlocked2] = useState(false);
  const [unlocked3, setUnlocked3] = useState(false);

  const handleUnlock1 = () => {
    if (code1.trim() === '180') setUnlocked1(true);
  };

  const handleUnlock2 = () => {
    if (code2.trim() === '5') setUnlocked2(true);
  };

  const handleUnlock3 = () => {
    if (code3.trim() === '1') {
      setUnlocked3(true);
      StorageService.saveGameScore('escape_room', 100);
      StorageService.addReward(200, 50);
    }
  };

  const allUnlocked = unlocked1 && unlocked2 && unlocked3;

  return (
    <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 max-w-xl mx-auto space-y-5 shadow-2xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          {allUnlocked ? <DoorOpen className="w-6 h-6 text-emerald-400" /> : <DoorClosed className="w-6 h-6 text-amber-400" />}
          <h3 className="font-extrabold text-lg">Escape Room: Laboratorio Secreto</h3>
        </div>
      </div>

      <p className="text-xs text-slate-300">
        Resuelve los 3 cerrojos trigonométricos para descifrar la clave de escape antes de que se cierre el recinto.
      </p>

      {/* Lock 1 */}
      <div className={`p-4 rounded-2xl border ${unlocked1 ? 'bg-emerald-950/40 border-emerald-500/50' : 'bg-slate-800 border-slate-700'}`}>
        <div className="flex items-center justify-between mb-2">
          <span className="font-bold text-xs text-indigo-300">Cerrojo 1: ¿A cuántos grados equivalen π radianes?</span>
          {unlocked1 && <ShieldCheck className="w-4 h-4 text-emerald-400" />}
        </div>
        {!unlocked1 ? (
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Ingresa valor..."
              value={code1}
              onChange={e => setCode1(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 flex-1"
            />
            <button onClick={handleUnlock1} className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-xs font-bold rounded-xl">
              Probar
            </button>
          </div>
        ) : (
          <span className="text-xs text-emerald-400 font-bold">¡Desbloqueado! (180°)</span>
        )}
      </div>

      {/* Lock 2 */}
      <div className={`p-4 rounded-2xl border ${unlocked2 ? 'bg-emerald-950/40 border-emerald-500/50' : 'bg-slate-800 border-slate-700'}`}>
        <div className="flex items-center justify-between mb-2">
          <span className="font-bold text-xs text-indigo-300">Cerrojo 2: Hipotenusa c con catetos a = 3 y b = 4</span>
          {unlocked2 && <ShieldCheck className="w-4 h-4 text-emerald-400" />}
        </div>
        {!unlocked2 ? (
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Ingresa valor..."
              value={code2}
              onChange={e => setCode2(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 flex-1"
            />
            <button onClick={handleUnlock2} className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-xs font-bold rounded-xl">
              Probar
            </button>
          </div>
        ) : (
          <span className="text-xs text-emerald-400 font-bold">¡Desbloqueado! (5)</span>
        )}
      </div>

      {/* Lock 3 */}
      <div className={`p-4 rounded-2xl border ${unlocked3 ? 'bg-emerald-950/40 border-emerald-500/50' : 'bg-slate-800 border-slate-700'}`}>
        <div className="flex items-center justify-between mb-2">
          <span className="font-bold text-xs text-indigo-300">Cerrojo 3: Valor exacto de tan(45°)</span>
          {unlocked3 && <ShieldCheck className="w-4 h-4 text-emerald-400" />}
        </div>
        {!unlocked3 ? (
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Ingresa valor..."
              value={code3}
              onChange={e => setCode3(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 flex-1"
            />
            <button onClick={handleUnlock3} className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-xs font-bold rounded-xl">
              Probar
            </button>
          </div>
        ) : (
          <span className="text-xs text-emerald-400 font-bold">¡Desbloqueado! (1)</span>
        )}
      </div>

      {allUnlocked && (
        <div className="p-4 bg-emerald-900/80 border border-emerald-500 rounded-2xl text-center space-y-2">
          <p className="font-extrabold text-sm text-emerald-200">¡Escape Exitoso! Has abierto la puerta del laboratorio (+200 XP)</p>
          <button onClick={onFinish} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow">
            Volver al Arcade
          </button>
        </div>
      )}
    </div>
  );
};
