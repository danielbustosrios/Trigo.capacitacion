import * as XLSX from 'xlsx';
import { StorageService } from './storage';
import { WORLDS_DATA } from '../data/worldsData';

export function exportGroupAnalyticsToExcel() {
  const students = StorageService.getAllStudents();
  const attempts = StorageService.getAttemptsLog();

  // Sheet 1: General Student Summary
  const studentData = students.map(s => {
    const stats = StorageService.getStudentStats(s.uid);
    const studentAttempts = attempts.filter(a => a.studentId === s.uid);
    const correctCount = studentAttempts.filter(a => a.isCorrect).length;
    const totalAttempts = studentAttempts.length;
    const accuracy = totalAttempts > 0 ? ((correctCount / totalAttempts) * 100).toFixed(1) + '%' : '0%';
    const totalMinutes = Math.round(stats.totalTimeSeconds / 60);

    return {
      'ID Estudiante': s.uid,
      'Nombre Completo': s.name,
      'Correo Electrónico': s.email,
      'Grado': s.grade || '10°A',
      'Nivel': stats.level,
      'XP Acumulado': stats.xp,
      'Monedas': stats.coins,
      'Racha (Días)': stats.streak,
      'Mundos Desbloqueados': stats.unlockedWorlds.length,
      'Mundos Completados': stats.completedWorlds.length,
      'Insignias Ganadas': stats.badges.length,
      'Tiempo Total (Min)': totalMinutes,
      'Total Intentos Preguntas': totalAttempts,
      'Aciertos': correctCount,
      'Errores': totalAttempts - correctCount,
      'Porcentaje Acierto': accuracy
    };
  });

  // Sheet 2: Detailed Questions Log
  const attemptsData = attempts.map(a => {
    const world = WORLDS_DATA.find(w => w.id === a.worldId);
    return {
      'ID Intento': a.id,
      'Fecha y Hora': new Date(a.timestamp).toLocaleString('es-CO'),
      'Estudiante': a.studentName,
      'Mundo ID': a.worldId,
      'Mundo Nombre': world ? world.title : `Mundo ${a.worldId}`,
      'ID Pregunta': a.questionId,
      'Respuesta Estudiante': a.studentAnswer,
      'Resultado': a.isCorrect ? 'CORRECTO' : 'INCORRECTO',
      'Tiempo Empleado (Seg)': a.timeSpentSeconds
    };
  });

  // Sheet 3: World Completion Statistics
  const worldSummary = WORLDS_DATA.map(w => {
    const worldAttempts = attempts.filter(a => a.worldId === w.id);
    const correct = worldAttempts.filter(a => a.isCorrect).length;
    const total = worldAttempts.length;

    return {
      'Mundo ID': w.id,
      'Título del Mundo': w.title,
      'Categoría': w.category.toUpperCase(),
      'Total Intentos': total,
      'Aciertos': correct,
      'Errores': total - correct,
      'Tasa de Éxito': total > 0 ? ((correct / total) * 100).toFixed(1) + '%' : 'N/A'
    };
  });

  // Create workbook
  const workbook = XLSX.utils.book_new();

  const sheet1 = XLSX.utils.json_to_sheet(studentData);
  const sheet2 = XLSX.utils.json_to_sheet(attemptsData);
  const sheet3 = XLSX.utils.json_to_sheet(worldSummary);

  XLSX.utils.book_append_sheet(workbook, sheet1, 'Resumen Estudiantes');
  XLSX.utils.book_append_sheet(workbook, sheet2, 'Historial Respuestas');
  XLSX.utils.book_append_sheet(workbook, sheet3, 'Estadísticas por Mundo');

  // Trigger download
  const dateStr = new Date().toISOString().split('T')[0];
  XLSX.writeFile(workbook, `Reporte_Trigonometria_Grado10_${dateStr}.xlsx`);
}
