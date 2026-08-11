import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { StorageService } from '../../services/storage';
import { exportGroupAnalyticsToExcel } from '../../services/exportExcel';
import { QuestionBankEditor } from './QuestionBankEditor';
import { WORLDS_DATA } from '../../data/worldsData';
import { Users, FileSpreadsheet, BookOpen, Trophy, Clock, CheckCircle2, AlertCircle, Search, Award, TrendingUp, BarChart3, Filter } from 'lucide-react';

export const TeacherDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'analytics' | 'questions'>('analytics');
  const [searchTerm, setSearchTerm] = useState('');
  const [gradeFilter, setGradeFilter] = useState('all');

  const students = StorageService.getAllStudents();
  const attempts = StorageService.getAttemptsLog();

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = gradeFilter === 'all' || s.grade === gradeFilter;
    return matchesSearch && matchesGrade;
  });

  // Calculate group metrics
  const totalStudentsCount = students.length;
  const totalAttempts = attempts.length;
  const totalCorrect = attempts.filter(a => a.isCorrect).length;
  const averageAccuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-teal-900 to-slate-900 text-white rounded-3xl p-6 md:p-8 border border-emerald-800/40 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30 mb-3">
              <BarChart3 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Panel de Control del Docente</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Seguimiento y Analítica de Grupo</h1>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              Monitorea el progreso en tiempo real de tus estudiantes de Grado 10°, edita el banco de preguntas y exporta los reportes a Excel.
            </p>
          </div>

          <button
            onClick={exportGroupAnalyticsToExcel}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-xl shadow-emerald-500/20 transition-all flex-shrink-0"
          >
            <FileSpreadsheet className="w-5 h-5" />
            <span>Exportar Informe a Excel (.xlsx)</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 bg-white rounded-2xl p-2 gap-2 border shadow-sm">
        <button
          onClick={() => setActiveTab('analytics')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all ${
            activeTab === 'analytics'
              ? 'bg-emerald-600 text-white shadow'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Analítica de Estudiantes ({students.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('questions')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all ${
            activeTab === 'questions'
              ? 'bg-emerald-600 text-white shadow'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Banco de Preguntas Editables</span>
        </button>
      </div>

      {activeTab === 'analytics' ? (
        <div className="space-y-6">
          {/* Summary Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-500">Estudiantes Registrados</span>
                <p className="font-black text-2xl text-slate-800">{totalStudentsCount}</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-500">Porcentaje de Acierto Grupal</span>
                <p className="font-black text-2xl text-slate-800">{averageAccuracy}%</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-500">Total Ejercicios Resueltos</span>
                <p className="font-black text-2xl text-slate-800">{totalAttempts}</p>
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar estudiante por nombre..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="text-xs p-2 rounded-xl border border-slate-200 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Filter className="w-4 h-4 text-slate-400" />
              <select
                value={gradeFilter}
                onChange={e => setGradeFilter(e.target.value)}
                className="text-xs p-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
              >
                <option value="all">Todos los Cursos</option>
                <option value="10°1">Curso 10°1</option>
                <option value="10°2">Curso 10°2</option>
                <option value="10°3">Curso 10°3</option>
                <option value="10°4">Curso 10°4</option>
              </select>
            </div>
          </div>

          {/* Student Performance Table */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase">
                  <tr>
                    <th className="p-3">Estudiante</th>
                    <th className="p-3">Curso</th>
                    <th className="p-3">Nivel & XP</th>
                    <th className="p-3">Mundos</th>
                    <th className="p-3">Aciertos / Intentos</th>
                    <th className="p-3">Efectividad</th>
                    <th className="p-3">Tiempo Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {filteredStudents.map(s => {
                    const stats = StorageService.getStudentStats(s.uid);
                    const sAttempts = attempts.filter(a => a.studentId === s.uid);
                    const correctCount = sAttempts.filter(a => a.isCorrect).length;
                    const totalSAttempts = sAttempts.length;
                    const accPercent = totalSAttempts > 0 ? Math.round((correctCount / totalSAttempts) * 100) : 0;
                    const mins = Math.round(stats.totalTimeSeconds / 60);

                    return (
                      <tr key={s.uid} className="hover:bg-slate-50/80 transition-colors">
                        <td className="p-3">
                          <div className="flex items-center gap-2.5">
                            <img src={s.avatar} alt={s.name} className="w-8 h-8 rounded-lg object-cover ring-1 ring-slate-200" />
                            <div>
                              <p className="font-bold text-slate-800">{s.name}</p>
                              <p className="text-[10px] text-slate-400">{s.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-3 whitespace-nowrap font-bold text-slate-600">
                          {s.grade || '10°1'}
                        </td>
                        <td className="p-3 whitespace-nowrap">
                          <span className="font-extrabold text-indigo-600">Nivel {stats.level}</span>
                          <span className="text-slate-400 text-[10px] ml-1">({stats.xp} XP)</span>
                        </td>
                        <td className="p-3 whitespace-nowrap font-bold text-slate-700">
                          {stats.completedWorlds.length} / 17
                        </td>
                        <td className="p-3 whitespace-nowrap">
                          <span className="text-emerald-600 font-bold">{correctCount}</span> / <span className="text-slate-600">{totalSAttempts}</span>
                        </td>
                        <td className="p-3 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                            accPercent >= 70 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {accPercent}%
                          </span>
                        </td>
                        <td className="p-3 whitespace-nowrap text-slate-500 font-mono">
                          {mins} min
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <QuestionBankEditor />
      )}
    </div>
  );
};
