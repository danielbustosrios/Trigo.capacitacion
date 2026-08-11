import { WorldDefinition } from '../types';

export const WORLDS_DATA: WorldDefinition[] = [
  {
    id: 0,
    title: 'Mundo 0: Diagnóstico',
    subtitle: 'Evaluación de saberes previos',
    category: 'fundamentos',
    description: 'Ponte a prueba con este test inicial para medir tus habilidades básicas en matemáticas y razonamiento espacial.',
    theory: {
      summary: 'El diagnóstico inicial evalúa competencias clave como la aritmética básica, proporción, identificación de triángulos y lógica intuitiva.',
      keyPoints: [
        'Jerarquía de operaciones matemáticas (PEMDAS)',
        'Concepto elemental de proporción e igualdad',
        'Propiedades fundamentales de los triángulos (Suma de ángulos = 180°)'
      ],
      formulas: ['A + B + C = 180°', 'a/b = c/d \u21d2 a \u22c5 d = b \u22c5 c']
    },
    geogebraType: 'triangle_solver',
    minXpToUnlock: 0,
    iconName: 'ClipboardCheck'
  },
  {
    id: 1,
    title: 'Mundo 1: Números Naturales y Reales',
    subtitle: 'Estructura y propiedades numéricas',
    category: 'fundamentos',
    description: 'Comprende el conjunto de los números reales, sus propiedades de orden, densidad y ubicación en la recta numérica.',
    theory: {
      summary: 'Los números reales (\u211d) agrupan a los números racionales e irracionales. En trigonometría utilizaremos constantes irracionales fundamentales como \u03c0 \u2248 3.14159 y \u221a2 \u2248 1.414.',
      keyPoints: [
        'Clasificación: \u2115 \u2282 \u2124 \u2282 \u211a \u2282 \u211d',
        'Propiedad distributiva y ley de signos',
        'Ubicación exacta de irracionales en la recta numérica'
      ],
      formulas: ['\u211d = \u211a \u222a \u1d4a', '\u03c0 = C / d']
    },
    geogebraType: 'general',
    minXpToUnlock: 50,
    iconName: 'Binary'
  },
  {
    id: 2,
    title: 'Mundo 2: Fracciones y Razones',
    subtitle: 'Comparación cuantitativa',
    category: 'fundamentos',
    description: 'Domina las fracciones equivalentes, simplificación, razones geométrica e infinitas proporciones aplicadas a triángulos semejantes.',
    theory: {
      summary: 'Una razón es el cociente entre dos cantidades. En trigonometría, las razones expresan la relación proporcional constante entre los lados de triángulos semejantes.',
      keyPoints: [
        'Fracciones irreducibles y simplificación',
        'Teorema de Thales y semejanza de triángulos',
        'Razones inversas (a/b y b/a)'
      ],
      formulas: ['Raz\u00f3n = a / b', 'Semejanza: a/A = b/B = c/C']
    },
    geogebraType: 'triangle_solver',
    minXpToUnlock: 120,
    iconName: 'Percent'
  },
  {
    id: 3,
    title: 'Mundo 3: Operaciones Básicas y Álgebra',
    subtitle: 'Despeje de variables y productos notables',
    category: 'fundamentos',
    description: 'Afianza el despeje de ecuaciones lineales, cuadráticas y el manejo de expresiones algebraicas para fórmulas trigonométricas.',
    theory: {
      summary: 'El álgebra es el lenguaje de la trigonometría. Saber despejar un lado o un ángulo en ecuaciones como x = a \u22c5 sin(\u03b8) es indispensable.',
      keyPoints: [
        'Despeje de variables desconocidas',
        'Diferencia de cuadrados: a\u00b2 - b\u00b2 = (a - b)(a + b)',
        'Ecuación cuadrática: x = (-b \u00b1 \u221a(b\u00b2 - 4ac)) / 2a'
      ],
      formulas: ['(a + b)\u00b2 = a\u00b2 + 2ab + b\u00b2', 'x = a \u22c5 b / c']
    },
    geogebraType: 'general',
    minXpToUnlock: 200,
    iconName: 'Calculator'
  },
  {
    id: 4,
    title: 'Mundo 4: Ángulos y Clasificación',
    subtitle: 'Geometría del giro y posición',
    category: 'trigonometria',
    description: 'Explora los ángulos, su medición en posición normal, clasificación (agudo, recto, obtuso, llano) y ángulos coterminales.',
    theory: {
      summary: 'Un ángulo se genera por la rotación de un rayo alrededor de su vértice desde un lado inicial hasta un lado terminal.',
      keyPoints: [
        'Ángulo Agudo (< 90°), Recto (= 90°), Obtuso (> 90° y < 180°), Llano (= 180°)',
        'Ángulos Complementarios (suma = 90°) y Suplementarios (suma = 180°)',
        'Posición normal en el plano cartesiano'
      ],
      formulas: ['\u03b1 + \u03b2 = 90\u00b0 (Complementarios)', '\u03b1 + \u03b2 = 180\u00b0 (Suplementarios)']
    },
    geogebraType: 'unit_circle',
    minXpToUnlock: 300,
    iconName: 'Compass'
  },
  {
    id: 5,
    title: 'Mundo 5: Grados y Radianes',
    subtitle: 'Sistemas de medida angular',
    category: 'trigonometria',
    description: 'Aprende a convertir con precisión entre grados sexagesimales y radianes utilizando factores de conversión basados en \u03c0.',
    theory: {
      summary: 'Un radían es la medida de un ángulo central que subtiende un arco de longitud igual al radio de la circunferencia. Una vuelta completa equivale a 360° o 2\u03c0 rad.',
      keyPoints: [
        'Relación fundamental: 180° \u2261 \u03c0 radianes',
        'De grados a radianes: multiplicar por (\u03c0 / 180°)',
        'De radianes a grados: multiplicar por (180° / \u03c0)'
      ],
      formulas: ['rad = deg \u22c5 (\u03c0 / 180\u00b0)', 'deg = rad \u22c5 (180\u00b0 / \u03c0)']
    },
    geogebraType: 'unit_circle',
    minXpToUnlock: 420,
    iconName: 'RotateCw'
  },
  {
    id: 6,
    title: 'Mundo 6: Triángulos Rectángulos',
    subtitle: 'Teorema de Pitágoras e hipotenusa',
    category: 'trigonometria',
    description: 'Descubre las relaciones entre catetos e hipotenusa en triángulos con un ángulo recto de 90°.',
    theory: {
      summary: 'En todo triángulo rectángulo, el cuadrado de la hipotenusa es igual a la suma de los cuadrados de los catetos.',
      keyPoints: [
        'Identificación de Cateto Opuesto, Cateto Adyacente e Hipotenusa',
        'Ternas pitagóricas populares: (3, 4, 5), (5, 12, 13), (8, 15, 17)',
        'Cálculo de lados faltantes'
      ],
      formulas: ['c\u00b2 = a\u00b2 + b\u00b2', 'c = \u221a(a\u00b2 + b\u00b2)', 'a = \u221a(c\u00b2 - b\u00b2)']
    },
    geogebraType: 'triangle_solver',
    minXpToUnlock: 550,
    iconName: 'Triangle'
  },
  {
    id: 7,
    title: 'Mundo 7: Razón Trigonométrica Seno',
    subtitle: 'Relación Cateto Opuesto / Hipotenusa',
    category: 'trigonometria',
    description: 'Domina la primera razón trigonométrica fundamental y su variación según el ángulo de referencia.',
    theory: {
      summary: 'El seno de un ángulo agudo \u03b8 en un triángulo rectángulo es la razón entre la longitud del cateto opuesto a \u03b8 y la longitud de la hipotenusa.',
      keyPoints: [
        'sin(\u03b8) = Cateto Opuesto / Hipotenusa',
        'El valor del seno en un triángulo rectángulo siempre está entre 0 y 1',
        'Valores notables: sin(30°) = 1/2, sin(45°) = \u221a2/2, sin(60°) = \u221a3/2'
      ],
      formulas: ['sin(\u03b8) = Opuesto / Hipotenusa', 'Opuesto = Hipotenusa \u22c5 sin(\u03b8)']
    },
    geogebraType: 'triangle_solver',
    minXpToUnlock: 700,
    iconName: 'Activity'
  },
  {
    id: 8,
    title: 'Mundo 8: Razón Trigonométrica Coseno',
    subtitle: 'Relación Cateto Adyacente / Hipotenusa',
    category: 'trigonometria',
    description: 'Comprende el coseno como proyección horizontal y su comportamiento complementario con el seno.',
    theory: {
      summary: 'El coseno de un ángulo agudo \u03b8 es la razón entre el cateto adyacente y la hipotenusa. Cumple la cofunción: cos(\u03b8) = sin(90° - \u03b8).',
      keyPoints: [
        'cos(\u03b8) = Cateto Adyacente / Hipotenusa',
        'Proyección horizontal del vector posición',
        'Valores notables: cos(30°) = \u221a3/2, cos(45°) = \u221a2/2, cos(60°) = 1/2'
      ],
      formulas: ['cos(\u03b8) = Adyacente / Hipotenusa', 'Adyacente = Hipotenusa \u22c5 cos(\u03b8)']
    },
    geogebraType: 'triangle_solver',
    minXpToUnlock: 850,
    iconName: 'Maximize2'
  },
  {
    id: 9,
    title: 'Mundo 9: Razón Trigonométrica Tangente',
    subtitle: 'Relación Cateto Opuesto / Cateto Adyacente',
    category: 'trigonometria',
    description: 'Estudia la tangente como inclinación o pendiente de una recta respecto a la horizontal.',
    theory: {
      summary: 'La tangente es el cociente entre el cateto opuesto y el adyacente, equivalente a tan(\u03b8) = sin(\u03b8)/cos(\u03b8). Representa la pendiente m.',
      keyPoints: [
        'tan(\u03b8) = Cateto Opuesto / Cateto Adyacente',
        'Pendiente m de una recta: m = tan(\u03b8)',
        'Valores notables: tan(30°) = \u221a3/3, tan(45°) = 1, tan(60°) = \u221a3'
      ],
      formulas: ['tan(\u03b8) = Opuesto / Adyacente', 'tan(\u03b8) = sin(\u03b8) / cos(\u03b8)']
    },
    geogebraType: 'triangle_solver',
    minXpToUnlock: 1000,
    iconName: 'TrendingUp'
  },
  {
    id: 10,
    title: 'Mundo 10: Aplicaciones Prácticas',
    subtitle: 'Ángulos de elevación y depresión',
    category: 'trigonometria',
    description: 'Resuelve problemas reales de ingeniería, física y arquitectura midiendo alturas inaccesibles y distancias lejanas.',
    theory: {
      summary: 'El ángulo de elevación es la inclinación de la línea de visión por encima de la horizontal. El de depresión se mide hacia abajo.',
      keyPoints: [
        'Ángulo de elevación = Ángulo de visión hacia arriba desde la horizontal',
        'Ángulo de depresión = Ángulo hacia abajo desde la línea horizontal',
        'Modelación de sombreado de edificios, faros y navegaciones marítimas'
      ],
      formulas: ['Altura = Distancia \u22c5 tan(\u03b8)', 'Distancia = Altura / tan(\u03b8)']
    },
    geogebraType: 'triangle_solver',
    minXpToUnlock: 1200,
    iconName: 'Building'
  },
  {
    id: 11,
    title: 'Mundo 11: Circunferencia Unitaria',
    subtitle: 'Coordenadas (cos \u03b8, sin \u03b8) en el círculo de radio 1',
    category: 'funciones',
    description: 'Explora el círculo unitario x\u00b2 + y\u00b2 = 1, la interpretación geométrica de los 4 cuadrantes y los signos de las funciones.',
    theory: {
      summary: 'En el círculo trigonométrico centrado en el origen con radio r = 1, todo punto P(\u03b8) sobre la circunferencia tiene coordenadas P(x, y) = (cos \u03b8, sin \u03b8).',
      keyPoints: [
        'Identidad Pitagórica Fundamental: sin\u00b2(\u03b8) + cos\u00b2(\u03b8) = 1',
        'Signos por cuadrante: I (Todos +), II (Sin +), III (Tan +), IV (Cos +) ["TODOS Sienten Tantas Carias"]',
        'Puntos cuadrantales: 0°, 90°, 180°, 270°, 360°'
      ],
      formulas: ['x\u00b2 + y\u00b2 = 1', 'cos\u00b2(\u03b8) + sin\u00b2(\u03b8) = 1', 'P(\u03b8) = (cos \u03b8, sin \u03b8)']
    },
    geogebraType: 'unit_circle',
    minXpToUnlock: 1450,
    iconName: 'Circle'
  },
  {
    id: 12,
    title: 'Mundo 12: Gráficas de Funciones Trigonométricas',
    subtitle: 'Comportamiento de sin(x), cos(x) y tan(x)',
    category: 'funciones',
    description: 'Visualiza las ondas senoidales y cosenoidales, reconociendo dominio, rango, ceros y asíntotas.',
    theory: {
      summary: 'Las funciones trigonométricas son periódicas. La función y = sin(x) oscila suavemente entre -1 y 1 con un período natural de 2\u03c0.',
      keyPoints: [
        'Dominio de sin(x) y cos(x): \u211d. Rango: [-1, 1]',
        'Periodicidad: f(x + 2\u03c0) = f(x)',
        'Asíntotas verticales en tan(x) para x = \u03c0/2 + k\u03c0'
      ],
      formulas: ['f(x) = sin(x)', 'f(x) = cos(x)', 'f(x) = tan(x)']
    },
    geogebraType: 'function_grapher',
    minXpToUnlock: 1700,
    iconName: 'Waves'
  },
  {
    id: 13,
    title: 'Mundo 13: Amplitud y Desplazamiento Vertical',
    subtitle: 'Modificación de y = A \u22c5 sin(x) + D',
    category: 'funciones',
    description: 'Analiza cómo el parámetro A amplifica o comprime la altura de la onda y cómo D desplaza el eje central.',
    theory: {
      summary: 'En y = A sin(x) + D, |A| determina la amplitud (distancia del eje a la cresta) y D es la traslación vertical del eje de simetría.',
      keyPoints: [
        'Amplitud = |A| = (Máximo - Mínimo) / 2',
        'Rango modificado: [D - |A|, D + |A|]',
        'Reflexión sobre el eje x cuando A < 0'
      ],
      formulas: ['Amplitud = |A|', 'Eje medio: y = D', 'Valor Máx = D + |A|, Mín = D - |A|']
    },
    geogebraType: 'function_grapher',
    minXpToUnlock: 2000,
    iconName: 'Sliders'
  },
  {
    id: 14,
    title: 'Mundo 14: Período y Frecuencia',
    subtitle: 'Compresión y expansión horizontal y = sin(B \u22c5 x)',
    category: 'funciones',
    description: 'Comprende el efecto del coeficiente B en la velocidad de la oscilación y la duración de un ciclo completo.',
    theory: {
      summary: 'El parámetro B modifica la frecuencia angular. El nuevo período T es la longitud de un ciclo completo: T = 2\u03c0 / |B|.',
      keyPoints: [
        'Período T = 2\u03c0 / B para seno y coseno',
        'Frecuencia f = 1 / T = B / (2\u03c0)',
        'Si B > 1 la onda se comprime; si 0 < B < 1 la onda se expande'
      ],
      formulas: ['T = 2\u03c0 / |B|', 'f = |B| / 2\u03c0']
    },
    geogebraType: 'function_grapher',
    minXpToUnlock: 2350,
    iconName: 'Zap'
  },
  {
    id: 15,
    title: 'Mundo 15: Transformaciones Combinadas',
    subtitle: 'Modelo general y = A \u22c5 sin(B\u22c5x - C) + D',
    category: 'funciones',
    description: 'Sintetiza todas las transformaciones: amplitud, período, desfasaje horizontal (ángulo de fase C/B) y desplazamiento vertical.',
    theory: {
      summary: 'El modelo completo f(x) = A sin(B(x - C/B)) + D combina escalamientos y traslaciones bidimensionales ampliamente aplicadas en sonido, electricidad y marea.',
      keyPoints: [
        'Desfasaje u horizontal shift = C / B (a la derecha si C/B > 0)',
        'Extremos locales y puntos de inflexión',
        'Modelación de ondas sonoras y corrientes alternas'
      ],
      formulas: ['y = A \u22c5 sin(B \u22c5 x - C) + D', 'Desfase = C / B', 'Per\u00edodo T = 2\u03c0 / B']
    },
    geogebraType: 'function_grapher',
    minXpToUnlock: 2750,
    iconName: 'Sparkles'
  },
  {
    id: 16,
    title: 'Mundo 16: Evaluación Tipo Saber 11°',
    subtitle: 'Simulacro acumulativo oficial',
    category: 'evaluacion',
    description: 'Pon a prueba todo tu dominio matemático en un simulacro interactivo cronometrado con preguntas estandarizadas del ICFES Saber 11°.',
    theory: {
      summary: 'La prueba Saber 11° de matemáticas mide 3 competencias: Interpretación y Representación, Formulación y Ejecución, Argumentación.',
      keyPoints: [
        'Análisis de gráficas, tablas y diagramas reales',
        'Modelación de situaciones problema',
        'Justificación lógica de respuestas'
      ],
      formulas: ['Seno, Coseno, Tangente, Pit\u00e1goras, C\u00edrculo Unitario y Transformaciones']
    },
    geogebraType: 'general',
    minXpToUnlock: 3200,
    iconName: 'Award'
  }
];
