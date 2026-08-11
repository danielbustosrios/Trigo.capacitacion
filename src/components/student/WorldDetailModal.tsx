import React, { useState, useEffect } from 'react';
import { WorldDefinition, Question, StudentStats } from '../../types';
import { StorageService } from '../../services/storage';
import { instantiateQuestion } from '../../data/questionBank';
import { GeoGebraEmbed } from '../common/GeoGebraEmbed';
import confetti from 'canvas-confetti';
import { X, BookOpen, CheckCircle2, AlertCircle, Award, Sparkles, Clock, HelpCircle, ArrowRight, RefreshCw, Flame } from 'lucide-react';

interface WorldDetailModalProps {
  world: WorldDefinition | null;
  stats: StudentStats;
  onClose: () => void;
  onRewardClaimed: () => void;
}

export const WorldDetailModal: React.FC<WorldDetailModalProps> = ({
  world,
  stats,
  onClose,
  onRewardClaimed
}) => {
  const [activeTab, setActiveTab] = useState<'teoria' | 'geogebra' | 'practica'>('teoria');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentInstantiated, setCurrentInstantiated] = useState<{ statement: string; expectedAnswer: string; paramsUsed?: Record<string, number> } | null>(null);
  
  const [userAnswer, setUserAnswer] = useState('');
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  
  const [quizScore, setQuizScore] = useState(0);
  const [startTime, setStartTime] = useState(Date.now());
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);

  useEffect(() => {
    if (!world) return;
    const allQuestions = StorageService.getQuestionBank();
    const worldQuestions = allQuestions.filter(q => q.worldId === world.id);
    
    // Fallback default question if none exists for this specific world
    if (!worldQuestions.length) {
      const fallback: Question = {
        id: `q_${world.id}_fallback`,
        worldId: world.id,
        title: `Pregunta de ${world.title}`,
        statement: `Demuestra tu aprendizaje en ${world.title}. ¿Cuál es la propiedad fundamental de este tema?`,
        type: 'multiple_choice',
        options: [
          'Aplicación correcta de fórmulas y relaciones proporcionales',
          'Suma directa de números sin considerar ángulos',
          'Uso de medidas negativas en la hipotenusa',
          'Ignorar las unidades de medida'
        ],
        correctAnswer: 'Aplicación correcta de fórmulas y relaciones proporcionales',
        explanation: 'En trigonometría y matemáticas avanzadas, la aplicación rigurosa de las fórmulas y unidades es clave para la resolución de problemas.',
        difficulty: 'facil'
      };
      setQuestions([fallback]);
      setupQuestion(fallback);
    } else {
      setQuestions(worldQuestions);
      setupQuestion(worldQuestions[0]);
    }
    
    setStartTime(Date.now());
    setCurrentIndex(0);
    setQuizScore(0);
    setIsQuizCompleted(false);
  }, [world]);

  const setupQuestion = (q: Question) => {
    const inst = instantiateQuestion(q);
    setCurrentInstantiated(inst);
    setUserAnswer('');
    setSelectedOption(null);
    setIsSubmitted(false);
    setIsCorrect(false);
  };

  if (!world) return null;

  const currentQ = questions[currentIndex];

  const handleCheckAnswer = () => {
    if (!currentQ || !currentInstantiated || isSubmitted) return;

    let ansToVerify = userAnswer.trim();
    if (currentQ.type === 'multiple_choice') {
      ansToVerify = selectedOption || '';
    }

    if (!ansToVerify) return;

    const expected = currentInstantiated.expectedAnswer.trim().toLowerCase();
    const given = ansToVerify.trim().toLowerCase();

    // Flexible evaluation for numbers
    let correct = false;
    if (!isNaN(Number(given)) && !isNaN(Number(expected))) {
      correct = Math.abs(Number(given) - Number(expected)) < 0.15;
    } else {
      correct = given === expected;
    }

    setIsCorrect(correct);
    setIsSubmitted(true);

    if (correct) {
      setQuizScore(prev => prev + 1);
    }

    // Record Attempt for analytics
    const timeSpent = Math.max(5, Math.round((Date.now() - startTime) / 1000));
    const currentUser = StorageService.getCurrentUser();

    StorageService.recordAttempt({
      studentId: currentUser?.uid || 'anonymous',
      studentName: currentUser?.name || 'Estudiante',
      worldId: world.id,
      questionId: currentQ.id,
      isCorrect: correct,
      timeSpentSeconds: timeSpent,
      studentAnswer: given
    });
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < questions.length) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      setupQuestion(questions[nextIdx]);
    } else {
      // Quiz complete
      setIsQuizCompleted(true);
      const totalTime = Math.max(10, Math.round((Date.now() - startTime) / 1000));

      // Calculate XP & rewards
      const totalQ = questions.length;
      const successRatio = totalQ > 0 ? quizScore / totalQ : 1;
      const earnedXp = Math.round(100 + successRatio * 150);
      const earnedCoins = Math.round(20 + successRatio * 30);

      // Save rewards
      StorageService.addReward(earnedXp, earnedCoins, world.id, StorageService.getCurrentUser()?.uid);

      // Trigger Celebration
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });

      onRewardClaimed();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col relative">
        {/* Top Modal Navigation Header */}
        <div className="bg-slate-900 text-white p-5 border-b border-slate-800 flex items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-extrabold uppercase bg-indigo-500/20 text-indigo-300 px-2.5 py-1 rounded-full border border-indigo-500/30">
              {world.category}
            </span>
            <h2 className="text-xl font-black text-white mt-1">{world.title}</h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-800 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-6 pt-3 gap-2">
          <button
            onClick={() => setActiveTab('teoria')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl font-bold text-xs transition-all border-b-2 ${
              activeTab === 'teoria'
                ? 'bg-white border-indigo-600 text-indigo-600 shadow-sm'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>1. Teoría y Conceptos</span>
          </button>

          <button
            onClick={() => setActiveTab('geogebra')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl font-bold text-xs transition-all border-b-2 ${
              activeTab === 'geogebra'
                ? 'bg-white border-indigo-600 text-indigo-600 shadow-sm'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span>2. Laboratorio Interactivo</span>
          </button>

          <button
            onClick={() => setActiveTab('practica')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl font-bold text-xs transition-all border-b-2 ${
              activeTab === 'practica'
                ? 'bg-white border-indigo-600 text-indigo-600 shadow-sm'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Award className="w-4 h-4 text-emerald-600" />
            <span>3. Práctica y Quiz</span>
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* TAB 1: TEORÍA */}
          {activeTab === 'teoria' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-5">
                <h3 className="font-extrabold text-indigo-900 text-base mb-2">Resumen del Tema</h3>
                <p className="text-sm text-indigo-950 leading-relaxed">{world.theory.summary}</p>
              </div>

              <div>
                <h4 className="font-bold text-slate-800 text-sm mb-3">Puntos Clave a Recordar:</h4>
                <ul className="space-y-2">
                  {world.theory.keyPoints.map((point, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {world.theory.formulas && world.theory.formulas.length > 0 && (
                <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 shadow-lg">
                  <h4 className="font-extrabold text-indigo-300 text-xs uppercase tracking-wider mb-3">Fórmulas Fundamentales:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-sm">
                    {world.theory.formulas.map((form, i) => (
                      <div key={i} className="bg-slate-800/80 px-4 py-2.5 rounded-xl border border-slate-700 text-indigo-200 font-bold text-center">
                        {form}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setActiveTab('geogebra')}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-all"
                >
                  <span>Ir al Laboratorio Interactivo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: GEOGEBRA / VISUALIZADOR */}
          {activeTab === 'geogebra' && (
            <div className="animate-fadeIn">
              <GeoGebraEmbed type={world.geogebraType} title={`Explorador GeoGebra: ${world.title}`} />
              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => setActiveTab('practica')}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-lg shadow-emerald-600/20 hover:bg-emerald-500 transition-all"
                >
                  <span>Iniciar Evaluación de Práctica</span>
                  <Award className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: PRÁCTICA & QUIZ */}
          {activeTab === 'practica' && (
            <div className="animate-fadeIn">
              {!isQuizCompleted ? (
                currentQ && currentInstantiated ? (
                  <div className="space-y-6">
                    {/* Progress Header */}
                    <div className="flex items-center justify-between text-xs font-bold text-slate-600 border-b pb-3">
                      <span>Pregunta {currentIndex + 1} de {questions.length}</span>
                      <span className="text-indigo-600 uppercase font-extrabold">{currentQ.difficulty}</span>
                    </div>

                    {/* Question Card */}
                    <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                      <h3 className="font-extrabold text-slate-800 text-base mb-2">{currentQ.title}</h3>
                      <p className="text-sm text-slate-700 leading-relaxed font-medium">{currentInstantiated.statement}</p>
                    </div>

                    {/* Answer Options */}
                    {currentQ.type === 'multiple_choice' && currentQ.options ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {currentQ.options.map((opt, i) => (
                          <button
                            key={i}
                            disabled={isSubmitted}
                            onClick={() => setSelectedOption(opt)}
                            className={`p-3.5 rounded-xl border text-xs font-bold text-left transition-all ${
                              selectedOption === opt
                                ? 'bg-indigo-50 border-indigo-600 text-indigo-800 ring-2 ring-indigo-500/20'
                                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Tu Respuesta:</label>
                        <input
                          type="text"
                          disabled={isSubmitted}
                          placeholder="Ingresa tu resultado numérico..."
                          value={userAnswer}
                          onChange={e => setUserAnswer(e.target.value)}
                          className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                        />
                      </div>
                    )}

                    {/* Submit / Feedback */}
                    {!isSubmitted ? (
                      <button
                        onClick={handleCheckAnswer}
                        className="w-full py-3 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-all"
                      >
                        Comprobar Respuesta
                      </button>
                    ) : (
                      <div className="space-y-4">
                        <div className={`p-4 rounded-xl border text-xs leading-relaxed ${
                          isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-red-50 border-red-200 text-red-900'
                        }`}>
                          <div className="font-extrabold text-sm mb-1 flex items-center gap-1.5">
                            {isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <AlertCircle className="w-5 h-5 text-red-600" />}
                            <span>{isCorrect ? '¡Excelente! Respuesta Correcta (+50 XP)' : 'Respuesta Incorrecta'}</span>
                          </div>
                          <p className="mt-1">{currentQ.explanation}</p>
                        </div>

                        <button
                          onClick={handleNextQuestion}
                          className="w-full py-3 rounded-xl bg-slate-900 text-white font-bold text-xs shadow-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                        >
                          <span>Siguiente Pregunta</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                ) : null
              ) : (
                /* Quiz Complete Screen */
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 mx-auto flex items-center justify-center shadow-inner">
                    <Award className="w-10 h-10" />
                  </div>

                  <h3 className="text-2xl font-black text-slate-800">¡Mundo Completado con Éxito!</h3>
                  <p className="text-xs text-slate-600 max-w-sm mx-auto">
                    Has demostrado tus conocimientos en {world.title}. Tus resultados han sido guardados en tu perfil de estudiante.
                  </p>

                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 max-w-sm mx-auto grid grid-cols-2 gap-3 text-xs">
                    <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                      <span className="text-slate-400 font-medium">Puntuación</span>
                      <p className="font-extrabold text-lg text-indigo-600">{quizScore} / {questions.length}</p>
                    </div>
                    <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                      <span className="text-slate-400 font-medium">Recompensas</span>
                      <p className="font-extrabold text-lg text-amber-500">+150 XP</p>
                    </div>
                  </div>

                  <button
                    onClick={onClose}
                    className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow-lg hover:bg-indigo-500 transition-all"
                  >
                    Regresar al Mapa de Mundos
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
