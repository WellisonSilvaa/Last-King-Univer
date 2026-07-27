'use client';

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useGameStore } from '@/hooks/useGameStore';
import { useTimeOfDay } from '@/hooks/useTimeOfDay';
import { CloudLayer } from '@/game/entities/CloudLayer';
import {
  cameraZoomVariants,
  fadeToBlackVariants,
  buttonPulseVariants,
} from '@/lib/animations';
import { audioManager } from '@/lib/audio';

// ─── CONTROLES DE ANIMAÇÃO ───────────────────────────────────────────────────

/** Velocidade do deslize das portas internas em segundos */
const DOOR_SPEED = 9.0;

/** Delay em segundos antes de as portas começarem a abrir */
const DOOR_DELAY = 0.90;

/** Tempo total da cena em ms antes de avançar para o interior */
const SCENE_TRANSITION_DELAY = DOOR_DELAY * 1000 + 950;

// ─────────────────────────────────────────────────────────────────────────────

export const StreetScene: React.FC = () => {
  const { setScene, isSoundOn, toggleSound } = useGameStore();
  const [phase, setPhase] = useState<'idle' | 'entering'>('idle');

  // ── Sistema de hora do dia ──────────────────────────────────────────────
  // Lê a hora real do sistema e retorna dados de iluminação calibrados.
  // Para testes, passe um número: useTimeOfDay(14) para ver a tarde.
  const timeData = useTimeOfDay();

  const handleEnterClick = useCallback(() => {
    if (phase === 'entering') return;

    // Desbloquear contexto Web Audio API
    audioManager.initOnUserGesture();
    if (!isSoundOn) {
      audioManager.setMuted(false);
      toggleSound();
    }
    audioManager.playDoor();

    setPhase('entering');

    setTimeout(() => {
      setScene('INTERIOR');
    }, SCENE_TRANSITION_DELAY);
  }, [phase, isSoundOn, toggleSound, setScene]);

  const isEntering = phase === 'entering';

  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
      {/*
       * ─── SISTEMA DE LAYERS DA CENA DE RUA ───
       *
       * z-0   → Sky background (imagem de fundo por hora do dia)
       * z-1   → CloudLayer (nuvens animadas — visível apenas de dia)
       * z-2   → Overlay de iluminação (tint de cor por hora — div semi-transparente)
       * z-10  → fachada-sem-porta.png (interior exposto quando as portas abrem)
       * z-0*  → portas internas (dentro do motion.div de câmera — deslizam)
       * z-40  → portas-externas.png (frame fixo — sempre na frente)
       * z-50  → fade to black (transição para o interior)
       * z-60  → UI (botão entrar — fora do zoom)
       *
       * *O motion.div de câmera envolve as portas e a fachada,
       *  fazendo o zoom. Sky e CloudLayer ficam fora dele (não fazem zoom).
       */}

      {/* ── Layer 0: Sky Background (hora do dia) ── */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: 0,
          // Transição suave de fundo ao mudar de período (cross-fade via opacity)
          transition: 'opacity 3s ease-in-out',
        }}
      >
        <Image
          src={timeData.backgroundSrc}
          alt={`Céu — ${timeData.ambientLabel}`}
          fill
          priority
          className="object-cover"
          style={{ imageRendering: 'pixelated' }}
        />
      </div>

      {/* ── Layer 1: Nuvens Animadas (visíveis apenas durante o dia) ── */}
      <div className="absolute inset-0" style={{ zIndex: 1 }}>
        <CloudLayer
          layerOpacity={timeData.cloudOpacity}
          visible={timeData.showClouds}
        />
      </div>

      {/* ── Layer 2: Overlay de Iluminação (tint + blur atmosférico por hora) ── */}
      {/*
       * Dois efeitos combinados:
       *   1. backgroundColor → tint de cor (azul noturno, laranja pôr do sol, etc.)
       *   2. backdropFilter → blur de névoa atmosférica sobre toda a fachada
       *
       * À noite: blur 5px + overlay escuro = névoa densa realista
       * Meio-dia: blur 0px + overlay 0% = claridade total sem filtro
       * Todos os valores transitam suavemente em 4 segundos.
       */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 2,
          backgroundColor: timeData.overlayColor,
          opacity: timeData.overlayOpacity,
          backdropFilter: `blur(${timeData.backdropBlur}px)`,
          WebkitBackdropFilter: `blur(${timeData.backdropBlur}px)`, // Safari
          transition: [
            'opacity 4s ease-in-out',
            'background-color 4s ease-in-out',
            'backdrop-filter 4s ease-in-out',
          ].join(', '),
          mixBlendMode: 'multiply',
        }}
      />


      {/* ── Camera Zoom Container (envolve a fachada e as portas) ── */}
      {/*
       * filter: brightness() aplicado aqui escurece TODA a fachada (imagens + portas).
       * É o único ponto correto para isso pois a fachada fica em z-10 (acima do overlay z-2).
       * Madrugada = 0.28 (muito escuro), Meio-dia = 1.0 (brilho pleno).
       */}
      <motion.div
        className="relative w-full h-full"
        variants={cameraZoomVariants}
        initial="idle"
        animate={isEntering ? 'zoom' : 'idle'}
        style={{
          transformOrigin: '50% 58%',
          zIndex: 10,
          filter: `brightness(${timeData.facadeBrightness})`,
          transition: 'filter 4s ease-in-out',
        }}
      >
        {/* ── Layer 10: Fachada Sem Portas (interior exposto) ── */}
        <div className="absolute inset-0" style={{ zIndex: 10 }}>
          <Image
            src="/assets/facade/fachada-sem-porta.png"
            alt="Fachada sem portas"
            fill
            priority
            className="object-contain"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>

        {/*
         * ── z-0: Portas Internas Deslizantes ──
         *
         * Ficam abaixo de tudo no container de câmera. Ao deslizar,
         * somem atrás da fachada e das portas externas.
         */}
        <div className="absolute inset-0" style={{ zIndex: 0 }}>
          {/* Porta Interna Esquerda */}
          <motion.div
            className="absolute inset-0"
            initial={{ x: '0%' }}
            animate={isEntering ? { x: '-105%' } : { x: '0%' }}
            transition={{
              duration: DOOR_SPEED,
              delay: DOOR_DELAY,
              ease: [0.25, 0.1, 0.25, 1.0],
            }}
          >
            <Image
              src="/assets/facade/porta-interna-esquerda.png"
              alt="Porta interna esquerda"
              fill
              priority
              className="object-contain"
              style={{ imageRendering: 'pixelated' }}
            />
          </motion.div>

          {/* Porta Interna Direita */}
          <motion.div
            className="absolute inset-0"
            initial={{ x: '0%' }}
            animate={isEntering ? { x: '105%' } : { x: '0%' }}
            transition={{
              duration: DOOR_SPEED,
              delay: DOOR_DELAY,
              ease: [0.25, 0.1, 0.25, 1.0],
            }}
          >
            <Image
              src="/assets/facade/porta-interna-direita.png"
              alt="Porta interna direita"
              fill
              priority
              className="object-contain"
              style={{ imageRendering: 'pixelated' }}
            />
          </motion.div>
        </div>

        {/* ── Layer 40: Portas Externas Fixas (sempre na frente) ── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ zIndex: 40, transform: 'translateY(0)' }}
        >
          <Image
            src="/assets/facade/portas-externas2.png"
            alt="Portas externas fixas"
            fill
            priority
            className="object-contain"
            style={{
              imageRendering: 'pixelated',
              objectPosition: '50% 50%',
            }}
          />
        </div>

        {/* ── Layer 50: Fade to Black (transição para o interior) ── */}
        <motion.div
          className="absolute inset-0 bg-black pointer-events-none"
          style={{ zIndex: 50 }}
          variants={fadeToBlackVariants}
          initial="hidden"
          animate={isEntering ? 'visible' : 'hidden'}
        />
      </motion.div>

      {/* ── UI Layer: Indicador de período + Botão ENTRAR ── */}
      {/*
       * Fica fora do motion.div de câmera para não sofrer zoom.
       * Mostra o período do dia em pixel art acima do botão.
       */}
      <AnimatePresence>
        {!isEntering && (
          <motion.div
            className="absolute bottom-[8vh] flex flex-col items-center gap-3 pointer-events-auto"
            style={{ zIndex: 60 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8, transition: { duration: 0.2 } }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {/* Indicador do período do dia */}
            <motion.p
              className="text-[7px] tracking-[0.20em] uppercase"
              style={{
                fontFamily: "'Press Start 2P', monospace",
                color: getAmbientTextColor(timeData.hour),
                opacity: 0.75,
              }}
            >
              ☀ {timeData.ambientLabel}
            </motion.p>

            {/* Texto de instrução pixel */}
            <motion.p
              className="text-[9px] text-[#C9A84C] tracking-[0.25em] uppercase opacity-70"
              style={{ fontFamily: "'Press Start 2P', monospace" }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              ▼ toque para entrar ▼
            </motion.p>

            {/* Botão principal com pulse */}
            <motion.button
              id="btn-entrar"
              onClick={handleEnterClick}
              className="relative px-8 py-4 text-[11px] tracking-[0.2em] uppercase text-black font-bold"
              style={{ fontFamily: "'Press Start 2P', monospace" }}
              variants={buttonPulseVariants}
              initial="initial"
              animate="animate"
              whileTap={{ scale: 0.94 }}
            >
              {/* Fundo dourado com bordas pixel */}
              <span
                className="absolute inset-0"
                style={{
                  background: '#C9A84C',
                  boxShadow: `
                    inset -3px -3px 0 #7A5F1A,
                    inset 3px 3px 0 #F0D882,
                    0 0 20px rgba(201,168,76,0.55),
                    4px 4px 0 #000
                  `,
                }}
              />
              <span className="relative z-10">ENTRAR</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ─── HELPER: Cor do texto do período ─────────────────────────────────────────

/**
 * Retorna a cor do texto do indicador de período baseada na hora.
 * À noite usa tom azul prateado; de dia usa dourado quente.
 */
function getAmbientTextColor(hour: number): string {
  if (hour >= 6 && hour < 18) {
    return '#F0D882'; // Dourado dia
  }
  if (hour >= 18 && hour < 20) {
    return '#FF9A5C'; // Laranja pôr do sol
  }
  return '#8899CC'; // Azul prateado noite
}
