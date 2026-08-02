'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

// ─── TIPOS ───────────────────────────────────────────────────────────────────

interface CloudConfig {
  /** Imagem da nuvem (src público) */
  src: string;
  /** Posição Y fixa em % (0 = topo, 100 = base) */
  yPercent: number;
  /** Escala da imagem (pixel art — use múltiplos inteiros) */
  scale: number;
  /** Duração do traversal completo em segundos (menor = mais rápida) */
  durationSeconds: number;
  /**
   * Fração inicial da jornada (0.0 = saindo da esquerda, 1.0 = entrando pela esquerda).
   * Distribui as nuvens pela tela desde o primeiro frame.
   */
  initialProgress: number;
  /** Opacidade base da nuvem */
  opacity: number;
}

interface CloudLayerProps {
  /** Opacidade geral da layer (controlada pelo sistema de hora do dia) */
  layerOpacity: number;
  /** Se deve renderizar as nuvens */
  visible: boolean;
}

// ─── CONFIGURAÇÃO DAS NUVENS ──────────────────────────────────────────────────
// Cada nuvem tem posição, velocidade e delay únicos para movimento orgânico.
// As 7 imagens são usadas em posições e velocidades distintas.

const CLOUD_CONFIGS: CloudConfig[] = [
  // Nuvem grande, lenta — começa 15% da jornada (quase na borda esq)
  { src: '/assets/clouds/nuv1.png', yPercent: 4,  scale: 1.1, durationSeconds: 80, initialProgress: 0.05, opacity: 0.90 },
  // Nuvem média — começa no meio da tela
  { src: '/assets/clouds/nuv2.png', yPercent: 10, scale: 0.9, durationSeconds: 65, initialProgress: 0.45, opacity: 0.85 },
  // Nuvem pequena — começa 70% da jornada (quase saindo pela direita)
  { src: '/assets/clouds/nuv3.png', yPercent: 3,  scale: 0.8, durationSeconds: 55, initialProgress: 0.70, opacity: 0.80 },
  // Nuvem baixinha — começa 25% da jornada
  { src: '/assets/clouds/nuv4.png', yPercent: 15, scale: 0.7, durationSeconds: 70, initialProgress: 0.25, opacity: 0.75 },
  // Nuvem rápida — começa 85% (logo vai sumir e voltará pela esquerda)
  { src: '/assets/clouds/nuv5.png', yPercent: 7,  scale: 0.6, durationSeconds: 45, initialProgress: 0.85, opacity: 0.70 },
  // Nuvem média — começa 55% da jornada
  { src: '/assets/clouds/nuv6.png', yPercent: 12, scale: 0.85, durationSeconds: 60, initialProgress: 0.55, opacity: 0.80 },
  // Nuvem distante, lenta — começa 35% da jornada
  { src: '/assets/clouds/nuv7.png', yPercent: 5,  scale: 0.65, durationSeconds: 90, initialProgress: 0.35, opacity: 0.65 },
];

// ─── COMPONENTE ───────────────────────────────────────────────────────────────

/**
 * CloudLayer — Nuvens animadas por Framer Motion que passam da esquerda para
 * a direita em loop infinito, seguindo o mesmo padrão das portas deslizantes.
 *
 * Visibilidade e opacidade são controladas externamente pelo hook useTimeOfDay.
 */
export const CloudLayer: React.FC<CloudLayerProps> = ({ layerOpacity, visible }) => {
  // Não renderiza nada se invisível — economiza re-renders
  if (!visible && layerOpacity === 0) return null;

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      style={{
        opacity: layerOpacity,
        // Transição suave de opacidade entre períodos do dia
        transition: 'opacity 4s ease-in-out',
        // Posicionamento: nuvens ficam acima da linha do horizonte (top 25% da tela)
        bottom: '40%',
        top: 0,
      }}
    >
      {CLOUD_CONFIGS.map((cloud, index) => (
        <SingleCloud key={index} config={cloud} />
      ))}
    </div>
  );
};

// ─── NUVEM INDIVIDUAL ─────────────────────────────────────────────────────────

interface SingleCloudProps {
  config: CloudConfig;
}

const SingleCloud: React.FC<SingleCloudProps> = ({ config }) => {
  /**
   * Estratégia de posicionamento inicial:
   *
   * A jornada total de uma nuvem vai de -350px (fora da tela esquerda) até 110vw.
   * `initialProgress` (0.0–1.0) define em que ponto dessa jornada a nuvem começa.
   *
   * Exemplos:
   *   0.0  → começa em -350px (acaba de entrar pela esquerda)
   *   0.5  → começa no meio da tela (~50vw)
   *   1.0  → começa em 110vw (acabou de sair pela direita → logo volta)
   *
   * Isso distribui as nuvens pela tela desde o primeiro frame.
   * No loop seguinte, todas voltam para -350px e surgem da esquerda organicamente.
   */
  const OFF_LEFT = -500; // px — posição de surgimento (fora da tela esquerda, seguro para escalas maiores)
  const TRAVEL_PX = 600; // px — destino final (fora da tela direita, cobrindo o container de max-w 450px)

  // Delay inicial calculado para distribuir as nuvens de forma que entrem
  // de maneira escalonada pelo canto esquerdo, sem surgir do nada no meio.
  const initialDelay = useMemo(() => {
    return config.initialProgress * config.durationSeconds;
  }, [config.initialProgress, config.durationSeconds]);

  return (
    <motion.div
      className="absolute"
      style={{
        top: `${config.yPercent}%`,
        opacity: config.opacity,
        // Escala por CSS para preservar pixel art sem interpolação
        transform: `scale(${config.scale})`,
        transformOrigin: 'top left',
        imageRendering: 'pixelated',
      }}
      // Posição inicial: nuvem fora da tela esquerda
      initial={{ x: `${OFF_LEFT}px` }}
      // Animação: desliza até o final fora da tela direita
      animate={{ x: `${TRAVEL_PX}px` }}
      transition={{
        duration: config.durationSeconds,
        ease: 'linear',
        repeat: Infinity,
        repeatType: 'loop',
        // O delay inicial impede que todas entrem ao mesmo tempo,
        // mas só se aplica à primeira rodada (nos loops seguintes elas voltam imediatamente)
        delay: initialDelay,
      }}
    >
      <Image
        src={config.src}
        alt="Nuvem"
        width={400}
        height={200}
        priority={false}
        style={{
          imageRendering: 'pixelated',
          width: 'auto',
          height: 'auto',
        }}
        unoptimized // Mantém qualidade pixel art sem compressão do Next.js
      />
    </motion.div>
  );
};
