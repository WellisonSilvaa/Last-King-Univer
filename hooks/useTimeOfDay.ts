import { useState, useEffect } from 'react';

// ─── TIPOS ───────────────────────────────────────────────────────────────────

export type TimeKey =
  | 'midnight'       // 00-01h — Meia-noite profunda
  | 'deep_night'     // 02-03h — Madrugada escura
  | 'pre_dawn'       // 04-05h — Pré-amanhecer
  | 'dawn'           // 06-07h — Amanhecer
  | 'morning'        // 08-09h — Manhã clara
  | 'late_morning'   // 10-11h — Manhã avançada
  | 'noon'           // 12-13h — Meio-dia pleno
  | 'afternoon'      // 14-15h — Tarde clara
  | 'late_afternoon' // 16-17h — Tarde avançada
  | 'sunset'         // 18-19h — Pôr do sol
  | 'evening'        // 20-21h — Noite inicial
  | 'night';         // 22-23h — Noite avançada

export interface TimeOfDayData {
  /** Hora atual (0–23) */
  hour: number;
  /** Chave semântica do período */
  timeKey: TimeKey;
  /** Caminho do background de céu para este horário */
  backgroundSrc: string;
  /** Cor CSS do overlay de iluminação (rgba) */
  overlayColor: string;
  /** Opacidade do overlay (0.0 – 1.0) */
  overlayOpacity: number;
  /**
   * Brilho direto da fachada (CSS filter: brightness).
   * 1.0 = brilho normal (dia), 0.28 = muito escuro (madrugada).
   * Aplicado no container da câmera que envolve fachada + portas.
   */
  facadeBrightness: number;
  /**
   * Intensidade do blur atmosférico em px.
   * Aplicado via backdrop-filter no overlay da StreetScene.
   * Simula névoa/haze noturno sobre toda a fachada.
   * Dia claro = 0px, noite profunda = 5px.
   */
  backdropBlur: number;
  /** Rótulo legível do período */
  ambientLabel: string;
  /** Se as nuvens devem ser visíveis */
  showClouds: boolean;
  /** Opacidade das nuvens (0.0 – 1.0) */
  cloudOpacity: number;
}

// ─── MAPA DE HORÁRIOS ────────────────────────────────────────────────────────

/**
 * Cada entrada mapeia um range de horas para dados visuais precisos.
 *
 * overlayColor   → tint aditivo de cor sobre o background
 * overlayOpacity → intensidade do tint (0 = sem efeito, 1 = opaco)
 * backdropBlur   → blur de névoa atmosférica em px (0 = ar limpo, 5 = névoa densa)
 */
const TIME_MAP: Record<TimeKey, Omit<TimeOfDayData, 'hour' | 'timeKey'>> = {
  midnight: {
    backgroundSrc: '/assets/sky/00h.png',
    overlayColor: 'rgba(0, 0, 30, 1)',
    overlayOpacity: 0.55,
    facadeBrightness: 0.30,  // Muito escuro — meia-noite profunda
    backdropBlur: 5,
    ambientLabel: 'Meia-noite',
    showClouds: false,
    cloudOpacity: 0,
  },
  deep_night: {
    backgroundSrc: '/assets/sky/02h.png',
    overlayColor: 'rgba(0, 0, 20, 1)',
    overlayOpacity: 0.60,
    facadeBrightness: 0.28,  // Máximo escuro — madrugada
    backdropBlur: 5,
    ambientLabel: 'Madrugada',
    showClouds: false,
    cloudOpacity: 0,
  },
  pre_dawn: {
    backgroundSrc: '/assets/sky/04h.png',
    overlayColor: 'rgba(10, 5, 40, 1)',
    overlayOpacity: 0.45,
    facadeBrightness: 0.38,  // Pré-amanhecer — muito escuro ainda
    backdropBlur: 4,
    ambientLabel: 'Pré-amanhecer',
    showClouds: false,
    cloudOpacity: 0,
  },
  dawn: {
    backgroundSrc: '/assets/sky/06h.png',
    overlayColor: 'rgba(255, 120, 60, 1)',
    overlayOpacity: 0.18,
    facadeBrightness: 0.62,  // Amanhecer — luz laranja fraca
    backdropBlur: 2,
    ambientLabel: 'Amanhecer',
    showClouds: true,
    cloudOpacity: 0.5,
  },
  morning: {
    backgroundSrc: '/assets/sky/08h.png',
    overlayColor: 'rgba(255, 220, 150, 1)',
    overlayOpacity: 0.10,
    facadeBrightness: 0.85,  // Manhã — quase normal
    backdropBlur: 1,
    ambientLabel: 'Manhã',
    showClouds: true,
    cloudOpacity: 0.85,
  },
  late_morning: {
    backgroundSrc: '/assets/sky/10h.png',
    overlayColor: 'rgba(255, 240, 200, 1)',
    overlayOpacity: 0.05,
    facadeBrightness: 0.96,  // Manhã avançada — luz plena
    backdropBlur: 0,
    ambientLabel: 'Manhã avançada',
    showClouds: true,
    cloudOpacity: 1.0,
  },
  noon: {
    backgroundSrc: '/assets/sky/12h.png',
    overlayColor: 'rgba(255, 255, 240, 1)',
    overlayOpacity: 0.0,
    facadeBrightness: 1.0,   // Meio-dia — máximo brilho
    backdropBlur: 0,
    ambientLabel: 'Meio-dia',
    showClouds: true,
    cloudOpacity: 1.0,
  },
  afternoon: {
    backgroundSrc: '/assets/sky/14h.png',
    overlayColor: 'rgba(255, 220, 100, 1)',
    overlayOpacity: 0.08,
    facadeBrightness: 1.0,   // Tarde — ainda pleno sol
    backdropBlur: 0,
    ambientLabel: 'Tarde',
    showClouds: true,
    cloudOpacity: 1.0,
  },
  late_afternoon: {
    backgroundSrc: '/assets/sky/16h.png',
    overlayColor: 'rgba(255, 160, 60, 1)',
    overlayOpacity: 0.20,
    facadeBrightness: 0.88,  // Tarde avançada — sol baixo, dourado
    backdropBlur: 0,
    ambientLabel: 'Tarde avançada',
    showClouds: true,
    cloudOpacity: 0.9,
  },
  sunset: {
    backgroundSrc: '/assets/sky/18h.png',
    overlayColor: 'rgba(255, 80, 20, 1)',
    overlayOpacity: 0.28,
    facadeBrightness: 0.68,  // Pôr do sol — luz vermelha fraca
    backdropBlur: 2,
    ambientLabel: 'Pôr do sol',
    showClouds: true,
    cloudOpacity: 0.6,
  },
  evening: {
    backgroundSrc: '/assets/sky/20h.png',
    overlayColor: 'rgba(20, 10, 60, 1)',
    overlayOpacity: 0.42,
    facadeBrightness: 0.38,  // Noite inicial — escuro rápido
    backdropBlur: 4,
    ambientLabel: 'Noite',
    showClouds: false,
    cloudOpacity: 0,
  },
  night: {
    backgroundSrc: '/assets/sky/22h.png',
    overlayColor: 'rgba(0, 0, 40, 1)',
    overlayOpacity: 0.52,
    facadeBrightness: 0.30,  // Noite avançada — muito escuro
    backdropBlur: 5,
    ambientLabel: 'Noite avançada',
    showClouds: false,
    cloudOpacity: 0,
  },
};

// ─── LÓGICA DE MAPEAMENTO ────────────────────────────────────────────────────

function getTimeKey(hour: number): TimeKey {
  if (hour >= 0 && hour < 2)   return 'midnight';
  if (hour >= 2 && hour < 4)   return 'deep_night';
  if (hour >= 4 && hour < 6)   return 'pre_dawn';
  if (hour >= 6 && hour < 8)   return 'dawn';
  if (hour >= 8 && hour < 10)  return 'morning';
  if (hour >= 10 && hour < 12) return 'late_morning';
  if (hour >= 12 && hour < 14) return 'noon';
  if (hour >= 14 && hour < 16) return 'afternoon';
  if (hour >= 16 && hour < 18) return 'late_afternoon';
  if (hour >= 18 && hour < 20) return 'sunset';
  if (hour >= 20 && hour < 22) return 'evening';
  return 'night';
}

function buildTimeData(hour: number): TimeOfDayData {
  const timeKey = getTimeKey(hour);
  return { hour, timeKey, ...TIME_MAP[timeKey] };
}

// ─── HOOK ────────────────────────────────────────────────────────────────────

/**
 * Retorna dados visuais completos baseados na hora real do sistema.
 * Atualiza automaticamente a cada minuto.
 *
 * @param overrideHour — Forçar uma hora específica (útil para testes/debug)
 *
 * Exemplos de uso para testar diferentes horários:
 *   useTimeOfDay(2)  → madrugada escura com blur máximo
 *   useTimeOfDay(6)  → amanhecer laranjado
 *   useTimeOfDay(12) → meio-dia sem overlay
 *   useTimeOfDay(18) → pôr do sol vermelho
 */
export function useTimeOfDay(overrideHour?: number): TimeOfDayData {
  const [data, setData] = useState<TimeOfDayData>(() => {
    const hour = overrideHour ?? new Date().getHours();
    return buildTimeData(hour);
  });

  useEffect(() => {
    if (overrideHour !== undefined) {
      setData(buildTimeData(overrideHour));
      return;
    }

    const update = () => {
      const hour = new Date().getHours();
      setData(buildTimeData(hour));
    };

    // Atualiza imediatamente e depois a cada minuto
    update();
    const interval = setInterval(update, 60_000);
    return () => clearInterval(interval);
  }, [overrideHour]);

  return data;
}
