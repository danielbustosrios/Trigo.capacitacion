import React, { useState } from 'react';
import { Question, WorldDefinition } from '../../types';
import { WORLDS_DATA } from '../../data/worldsData';
import { StorageService } from '../../services/storage';
import { Plus, Trash2, Edit, Save, Search, Filter, HelpCircle, CheckCircle2 } from 'lucide-react';

export const QuestionBankEditor: React.FC = () => {
  const [questions, setQuestions] = useState<Question[]>(() => StorageService.getQuestionBank());
  const [selectedWorldFilter, setSelectedWorldFilter] = useState<number | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  
  const [isEditing, setIsEditing] = useState(false);
  const [currentQ, setCurrentQ] = useState<Partial<Question>>({
    worldId: 0,
    title: '',
    statement: '',
    type: 'multiple_choice',
    options: ['', '', '', ''],
    correctAnswer: '',
    explanation: '',
    difficulty: 'facil'
  });

  const filteredQuestions = questions.filter(q => {
    const matchesWorld = selectedWorldFilter === 'all' || q.worldId === selectedWorldFilter;
    const matchesSearch = q.title.toLowerCase().includes(searchTerm.toLowerCase()) || q.statement.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesWorld && matchesSearch;
  });

  const handleSaveQuestion = () => {
    if (!currentQ.title || !currentQ.statement || !currentQ.correctAnswer) return;

    const formattedQ: Question = {
      id: currentQ.id || 'q_custom_' + Date.now(),
      worldId: Number(currentQ.worldId || 0),
      title: currentQ.title,
      statement: currentQ.statement,
      type: currentQ.type || 'multiple_choice',
      options: currentQ.type === 'multiple_choice' ? currentQ.options : undefined,
      correctAnswer: currentQ.correctAnswer,
      explanation: currentQ.explanation || 'Responde aplicando los conocimientos del tema.',
      difficulty: currentQ.difficulty || 'facil'
    };

    if (currentQ.id) {
      StorageService.updateQuestion(formattedQ);
    } else {
      StorageService.addQuestion(formattedQ);
    }

    setQuestions(StorageService.getQuestionBank());
    setIsEditing(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    StorageService.deleteQuestion(id);
    setQuestions(StorageService.getQuestionBank());
  };

  const handleEdit = (q: Question) => {
    setCurrentQ(q);
    setIsEditing(true);
  };

  const resetForm = () => {
    setCurrentQ({
      worldId: 0,
      title: '',
      statement: '',
      type: 'multiple_choice',
      options: ['', '', '', ''],
      correctAnswer: '',
      explanation: '',
      difficulty: 'facil'
    });
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por título o contenido..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="text-xs p-2 rounded-xl border border-slate-200 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={selectedWorldFilter}
            onChange={e => setSelectedWorldFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
            className="text-xs p-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">Todos los Mundos (0-16)</option>
            {WORLDS_DATA.map(w => (
              <option key={w.id} value={w.id}>{w.title}</option>
            ))}
          </select>

          <button
            onClick={() => { resetForm(); setIsEditing(true); }}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow flex items-center gap-1.5 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Crear Pregunta</span>
          </button>
        </div>
      </div>

      {/* Edit Form Modal/Panel */}
      {isEditing && (
        <div className="bg-slate-50 rounded-2xl p-5 border border-indigo-200 space-y-4 animate-fadeIn">
          <div className="flex justify-between items-center border-b pb-2">
            <h3 className="font-extrabold text-slate-800 text-sm">
              {currentQ.id ? 'Editar Pregunta del Banco' : 'Nueva Pregunta para el Banco'}
            </h3>
            <button onClick={() => setIsEditing(false)} className="text-xs text-slate-500 hover:text-slate-800">
              Cancelar
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-bold">
            <div>
              <label className="block mb-1 text-slate-700">Mundo Asociado:</label>
              <select
                value={currentQ.worldId}
                onChange={e => setCurrentQ({ ...currentQ, worldId: Number(e.target.value) })}
                className="w-full p-2 rounded-xl border border-slate-300 bg-white"
              >
                {WORLDS_DATA.map(w => (
                  <option key={w.id} value={w.id}>{w.title}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-1 text-slate-700">Tipo de Pregunta:</label>
              <select
                value={currentQ.type}
                onChange={e => setCurrentQ({ ...currentQ, type: e.target.value as any })}
                className="w-full p-2 rounded-xl border border-slate-300 bg-white"
              >
                <option value="multiple_choice">Opción Múltiple</option>
                <option value="numeric">Respuesta Numérica</option>
              </select>
            </div>

            <div>
              <label className="block mb-1 text-slate-700">Dificultad:</label>
              <select
                value={currentQ.difficulty}
                onChange={e => setCurrentQ({ ...currentQ, difficulty: e.target.value as any })}
                className="w-full p-2 rounded-xl border border-slate-300 bg-white"
              >
                <option value="facil">Fácil</option>
                <option value="medio">Medio</option>
                <option value="dificil">Difícil</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Título de la Pregunta:</label>
            <input
              type="text"
              placeholder="Ej. Teorema de Pitágoras con Catetos Modificados"
              value={currentQ.title || ''}
              onChange={e => setCurrentQ({ ...currentQ, title: e.target.value })}
              className="w-full p-2 text-xs rounded-xl border border-slate-300 bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Enunciado / Problema:</label>
            <textarea
              rows={2}
              placeholder="Escribe el enunciado matemático claro para el estudiante..."
              value={currentQ.statement || ''}
              onChange={e => setCurrentQ({ ...currentQ, statement: e.target.value })}
              className="w-full p-2 text-xs rounded-xl border border-slate-300 bg-white"
            />
          </div>

          {currentQ.type === 'multiple_choice' && (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">Opciones de Respuesta:</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[0, 1, 2, 3].map(idx => (
                  <input
                    key={idx}
                    type="text"
                    placeholder={`Opción ${idx + 1}`}
                    value={currentQ.options?.[idx] || ''}
                    onChange={e => {
                      const opts = [...(currentQ.options || ['', '', '', ''])];
                      opts[idx] = e.target.value;
                      setCurrentQ({ ...currentQ, options: opts });
                    }}
                    className="p-2 text-xs rounded-xl border border-slate-300 bg-white"
                  />
                ))}
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Respuesta Correcta:</label>
            <input
              type="text"
              placeholder="Escribe la respuesta exacta..."
              value={currentQ.correctAnswer || ''}
              onChange={e => setCurrentQ({ ...currentQ, correctAnswer: e.target.value })}
              className="w-full p-2 text-xs rounded-xl border border-slate-300 bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Explicación Paso a Paso:</label>
            <input
              type="text"
              placeholder="Explicación detallada para retroalimentación..."
              value={currentQ.explanation || ''}
              onChange={e => setCurrentQ({ ...currentQ, explanation: e.target.value })}
              className="w-full p-2 text-xs rounded-xl border border-slate-300 bg-white"
            />
          </div>

          <button
            onClick={handleSaveQuestion}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow"
          >
            Guardar Pregunta en el Banco
          </button>
        </div>
      )}

      {/* Questions List Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase">
              <tr>
                <th className="p-3">Mundo</th>
                <th className="p-3">Título / Enunciado</th>
                <th className="p-3">Tipo</th>
                <th className="p-3">Respuesta Correcta</th>
                <th className="p-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredQuestions.map(q => {
                const world = WORLDS_DATA.find(w => w.id === q.worldId);
                return (
                  <tr key={q.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3 whitespace-nowrap">
                      <span className="font-bold text-indigo-600">{world ? world.title : `Mundo ${q.worldId}`}</span>
                    </td>
                    <td className="p-3">
                      <p className="font-bold text-slate-800">{q.title}</p>
                      <p className="text-[11px] text-slate-500 line-clamp-1">{q.statement}</p>
                    </td>
                    <td className="p-3 whitespace-nowrap uppercase text-[10px] font-bold text-slate-500">
                      {q.type}
                    </td>
                    <td className="p-3 font-mono font-bold text-emerald-700">
                      {q.correctAnswer}
                    </td>
                    <td className="p-3 text-right space-x-2 whitespace-nowrap">
                      <button onClick={() => handleEdit(q)} className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(q.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
