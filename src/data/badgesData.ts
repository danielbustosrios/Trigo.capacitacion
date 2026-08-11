import { BadgeDefinition } from '../types';

export const BADGES_DATA: BadgeDefinition[] = [
  {
    id: 'b_diagnostic',
    title: 'Paso Inicial',
    description: 'Completaste la prueba de diagnóstico del Mundo 0.',
    icon: 'Compass',
    category: 'mundo'
  },
  {
    id: 'b_streak_3',
    title: 'Fuego Consistente',
    description: 'Mantuviste una racha de estudio activa por 3 días consecutivos.',
    icon: 'Flame',
    category: 'racha'
  },
  {
    id: 'b_streak_7',
    title: 'Llama Imparable',
    description: '¡Racha de 7 días consecutivos! La constancia es tu superpoder.',
    icon: 'Zap',
    category: 'racha'
  },
  {
    id: 'b_trig_pioneer',
    title: 'Explorador de Triángulos',
    description: 'Completaste con éxito los mundos de Grados, Radianes y Pitágoras.',
    icon: 'Triangle',
    category: 'mundo'
  },
  {
    id: 'b_unit_circle',
    title: 'Guardián del Círculo Unitario',
    description: 'Dominaste las coordenadas (cos \u03b8, sin \u03b8) en el círculo trigonométrico.',
    icon: 'Circle',
    category: 'mundo'
  },
  {
    id: 'b_wave_master',
    title: 'Sintonizador de Ondas',
    description: 'Comprendiste las transformaciones de amplitud, período y desfasaje.',
    icon: 'Waves',
    category: 'mundo'
  },
  {
    id: 'b_game_champion',
    title: 'Mente Brillante',
    description: 'Superaste desafíos en los juegos de pensamiento lógico matemático.',
    icon: 'Brain',
    category: 'juego'
  },
  {
    id: 'b_saber_hero',
    title: 'Leyenda Saber 11°',
    description: 'Obtuviste una puntuación sobresaliente en la evaluación final del Mundo 16.',
    icon: 'Award',
    category: 'excelencia'
  }
];
