import { Question } from '../types';

export const INITIAL_QUESTION_BANK: Question[] = [
  // World 0
  {
    id: 'q0_1',
    worldId: 0,
    title: 'Jerarquía de Operaciones',
    statement: 'Resuelve la expresión: 8 + 2 × (12 - 4) ÷ 4',
    type: 'multiple_choice',
    options: ['12', '10', '16', '14'],
    correctAnswer: '12',
    explanation: 'Primero los paréntesis: (12 - 4) = 8. Luego multiplicación y división de izquierda a derecha: 2 × 8 = 16, 16 ÷ 4 = 4. Finalmente la suma: 8 + 4 = 12.',
    difficulty: 'facil'
  },
  {
    id: 'q0_2',
    worldId: 0,
    title: 'Suma de Ángulos de un Triángulo',
    statement: 'En un triángulo, dos de sus ángulos miden {a}° y {b}°. ¿Cuánto mide el tercer ángulo?',
    type: 'parameterized',
    correctAnswer: '180 - a - b',
    explanation: 'La suma de los ángulos internos de todo triángulo en la geometría euclidiana es siempre 180°. Por lo tanto, el ángulo faltante es 180° - a - b.',
    difficulty: 'facil',
    paramsSchema: [
      { varName: 'a', min: 30, max: 80, step: 5 },
      { varName: 'b', min: 40, max: 70, step: 5 }
    ],
    formulaTemplate: 'En un triángulo, dos de sus ángulos miden {a}° y {b}°. ¿Cuánto mide el tercer ángulo?'
  },

  // World 1
  {
    id: 'q1_1',
    worldId: 1,
    title: 'Identificación de Números Irracionales',
    statement: '¿Cuál de los siguientes números es un número IRRACIONAL (\u211d - \u211a)?',
    type: 'multiple_choice',
    options: ['\u03c0', '0.75', '5/3', '-4'],
    correctAnswer: '\u03c0',
    explanation: '\u03c0 es un número irracional porque tiene infinitos decimales no periódicos y no puede expresarse como el cociente de dos enteros.',
    difficulty: 'facil'
  },

  // World 2
  {
    id: 'q2_1',
    worldId: 2,
    title: 'Simplificación y Razones Proporcionales',
    statement: 'Si la razón entre dos catetos es {a}/{b}, ¿cuál de las siguientes opciones representa una razón equivalente?',
    type: 'parameterized',
    correctAnswer: '(a * 2) + "/" + (b * 2)',
    explanation: 'Una razón equivalente se obtiene multiplicando el numerador y el denominador por la misma constante k > 0.',
    difficulty: 'facil',
    paramsSchema: [
      { varName: 'a', min: 2, max: 9, step: 1 },
      { varName: 'b', min: 3, max: 11, step: 1 }
    ],
    formulaTemplate: 'Si la razón entre dos catetos es {a}/{b}, ¿cuál es el valor de multiplicar ambos términos por 2?'
  },

  // World 4
  {
    id: 'q4_1',
    worldId: 4,
    title: 'Ángulos Complementarios',
    statement: 'Si un ángulo mide {a}°, ¿cuál es su ángulo COMPLEMENTARIO?',
    type: 'parameterized',
    correctAnswer: '90 - a',
    explanation: 'Dos ángulos son complementarios cuando su suma es exactamente 90°. El complemento de a° es (90 - a)°.',
    difficulty: 'facil',
    paramsSchema: [
      { varName: 'a', min: 10, max: 80, step: 5 }
    ],
    formulaTemplate: 'Si un ángulo mide {a}°, ¿cuál es su ángulo COMPLEMENTARIO?'
  },

  // World 5
  {
    id: 'q5_1',
    worldId: 5,
    title: 'Conversión de Grados a Radianes',
    statement: 'Convierte 180° a radianes.',
    type: 'multiple_choice',
    options: ['\u03c0 rad', '2\u03c0 rad', '\u03c0/2 rad', '\u03c0/4 rad'],
    correctAnswer: '\u03c0 rad',
    explanation: 'La equivalencia fundamental es 180° = \u03c0 radianes.',
    difficulty: 'facil'
  },
  {
    id: 'q5_2',
    worldId: 5,
    title: 'Conversión Parametrizada',
    statement: 'Convierte {deg}° a radianes simplificados en términos de \u03c0.',
    type: 'parameterized',
    correctAnswer: 'deg / 180 + " \u03c0 rad"',
    explanation: 'Para pasar de grados sexagesimales a radianes, multiplica por \u03c0/180°.',
    difficulty: 'medio',
    paramsSchema: [
      { varName: 'deg', min: 30, max: 360, step: 30 }
    ],
    formulaTemplate: 'Convierte {deg}° a radianes en fracción decimal respecto a \u03c0.'
  },

  // World 6
  {
    id: 'q6_1',
    worldId: 6,
    title: 'Teorema de Pitágoras Parametrizado',
    statement: 'En un triángulo rectángulo, los catetos miden a = {a} y b = {b}. ¿Cuánto mide la hipotenusa c?',
    type: 'parameterized',
    correctAnswer: 'Math.sqrt(a*a + b*b).toFixed(2)',
    explanation: 'Por el Teorema de Pitágoras: c\u00b2 = a\u00b2 + b\u00b2 \u21d2 c = \u221a(a\u00b2 + b\u00b2).',
    difficulty: 'medio',
    paramsSchema: [
      { varName: 'a', min: 3, max: 12, step: 1 },
      { varName: 'b', min: 4, max: 16, step: 1 }
    ],
    formulaTemplate: 'En un triángulo rectángulo, los catetos miden a = {a} y b = {b}. ¿Cuánto mide la hipotenusa c?'
  },

  // World 7
  {
    id: 'q7_1',
    worldId: 7,
    title: 'Definición de Razón Seno',
    statement: '¿Cómo se define la razón trigonométrica SENO de un ángulo \u03b8 en un triángulo rectángulo?',
    type: 'multiple_choice',
    options: [
      'Cateto Opuesto / Hipotenusa',
      'Cateto Adyacente / Hipotenusa',
      'Cateto Opuesto / Cateto Adyacente',
      'Hipotenusa / Cateto Opuesto'
    ],
    correctAnswer: 'Cateto Opuesto / Hipotenusa',
    explanation: 'Por definición en el triángulo rectángulo, sin(\u03b8) = Cateto Opuesto / Hipotenusa.',
    difficulty: 'facil'
  },

  // World 10
  {
    id: 'q10_1',
    worldId: 10,
    title: 'Problema de Altura de Edificio',
    statement: 'Un observador está parado a {d} metros de la base de una torre. El ángulo de elevación a la cima es de 45°. ¿Cuál es la altura de la torre?',
    type: 'parameterized',
    correctAnswer: 'd',
    explanation: 'Como tan(45°) = 1, la Altura / Distancia = 1, por lo que la altura es exactamente igual a la distancia d = {d} metros.',
    difficulty: 'facil',
    paramsSchema: [
      { varName: 'd', min: 10, max: 100, step: 5 }
    ],
    formulaTemplate: 'Un observador está parado a {d} metros de la base de una torre. El ángulo de elevación a la cima es de 45°. ¿Cuál es la altura de la torre?'
  },

  // World 11
  {
    id: 'q11_1',
    worldId: 11,
    title: 'Coordenadas en la Circunferencia Unitaria',
    statement: 'En el círculo unitario x\u00b2 + y\u00b2 = 1, la coordenada (x, y) para un ángulo \u03b8 corresponde a:',
    type: 'multiple_choice',
    options: ['(cos \u03b8, sin \u03b8)', '(sin \u03b8, cos \u03b8)', '(tan \u03b8, 1)', '(1, sin \u03b8)'],
    correctAnswer: '(cos \u03b8, sin \u03b8)',
    explanation: 'En el círculo de radio 1, la proyección sobre el eje horizontal es x = cos \u03b8 y sobre el eje vertical es y = sin \u03b8.',
    difficulty: 'medio'
  },

  // World 13
  {
    id: 'q13_1',
    worldId: 13,
    title: 'Cálculo de Amplitud',
    statement: '¿Cuál es la amplitud A de la función y = {a} sin(x) + {d}?',
    type: 'parameterized',
    correctAnswer: 'a',
    explanation: 'En la función y = A sin(x) + D, el coeficiente A representa la amplitud (la distancia máxima al eje medio).',
    difficulty: 'facil',
    paramsSchema: [
      { varName: 'a', min: 2, max: 8, step: 1 },
      { varName: 'd', min: -5, max: 5, step: 1 }
    ],
    formulaTemplate: '¿Cuál es la amplitud A de la función y = {a} sin(x) + {d}?'
  },

  // World 14
  {
    id: 'q14_1',
    worldId: 14,
    title: 'Cálculo del Período',
    statement: '¿Cuál es el período T de la función y = sin(2x)?',
    type: 'multiple_choice',
    options: ['\u03c0', '2\u03c0', '\u03c0/2', '4\u03c0'],
    correctAnswer: '\u03c0',
    explanation: 'El período T = 2\u03c0 / B. En este caso B = 2, por lo que T = 2\u03c0 / 2 = \u03c0.',
    difficulty: 'medio'
  },

  // World 16
  {
    id: 'q16_1',
    worldId: 16,
    title: 'Saber 11°: Aplicación de la Identidad Fundamental',
    statement: 'Si un estudiante sabe que sin(\u03b8) = 3/5 y que \u03b8 pertenece al primer cuadrante, ¿cuál es el valor de cos(\u03b8)?',
    type: 'multiple_choice',
    options: ['4/5', '3/4', '5/4', '1/5'],
    correctAnswer: '4/5',
    explanation: 'Por la identidad fundamental sin\u00b2(\u03b8) + cos\u00b2(\u03b8) = 1: (3/5)\u00b2 + cos\u00b2(\u03b8) = 1 \u21d2 9/25 + cos\u00b2(\u03b8) = 1 \u21d2 cos\u00b2(\u03b8) = 16/25 \u21d2 cos(\u03b8) = 4/5.',
    difficulty: 'dificil'
  }
];

// Utility function to generate concrete question parameters
export function instantiateQuestion(question: Question): { statement: string; expectedAnswer: string; paramsUsed?: Record<string, number> } {
  if (question.type !== 'parameterized' || !question.paramsSchema || !question.paramsSchema.length) {
    return { statement: question.statement, expectedAnswer: String(question.correctAnswer) };
  }

  const params: Record<string, number> = {};
  question.paramsSchema.forEach(p => {
    const steps = Math.floor((p.max - p.min) / p.step);
    const randStep = Math.floor(Math.random() * (steps + 1));
    params[p.varName] = p.min + randStep * p.step;
  });

  let statement = question.formulaTemplate || question.statement;
  Object.keys(params).forEach(key => {
    statement = statement.replace(new RegExp(`\\{${key}\\}`, 'g'), String(params[key]));
  });

  // Calculate answer
  let expectedAnswer = String(question.correctAnswer);
  try {
    // Safely evaluate simple mathematical expressions using params context
    const varNames = Object.keys(params);
    const varVals = Object.values(params);
    const fn = new Function(...varNames, `return ${question.correctAnswer};`);
    const evaluated = fn(...varVals);
    expectedAnswer = String(evaluated);
  } catch (e) {
    // Fallback if String or formula
    expectedAnswer = String(question.correctAnswer);
  }

  return { statement, expectedAnswer, paramsUsed: params };
}
