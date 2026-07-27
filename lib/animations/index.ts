import { Variants } from 'framer-motion';

// Zoom suave da câmera ao clicar em "ENTRAR" (escala relativa à fachada)
export const cameraZoomVariants: Variants = {
  idle: {
    scale: 1,
    transition: { duration: 0 },
  },
  zoom: {
    scale: 1.35,
    transition: {
      duration: 0.9,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

// Porta interna ESQUERDA — desliza para fora pela esquerda
export const doorSlideLeftVariants: Variants = {
  closed: {
    x: '0%',
  },
  open: {
    x: '-105%',
    transition: {
      duration: 1.3,
      ease: [0.25, 0.1, 0.25, 1.0], // cubic-bezier: acelera rápido, desacelera suave (porta pesada)
      delay: 0.35,
    },
  },
};

// Porta interna DIREITA — desliza para fora pela direita
export const doorSlideRightVariants: Variants = {
  closed: {
    x: '0%',
  },
  open: {
    x: '105%',
    transition: {
      duration: 1.3,
      ease: [0.25, 0.1, 0.25, 1.0],
      delay: 0.35,
    },
  },
};

// Fade to black após a porta abrir (delay = delay_porta + duracao_deslize + pausa)
export const fadeToBlackVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: 'easeIn',
      delay: 1.8, // 0.35 delay + 1.3 deslize + 0.15 pausa após abrir
    },
  },
};

// Fade in da tela inicial ao carregar
export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

// Scene Fade In/Out Variants (transições de cena)
export const fadeVariants: Variants = {
  initial: {
    opacity: 0,
  },
  animate: {
    opacity: 1,
    transition: {
      duration: 0.5,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.5,
    },
  },
};

// Retro Dialog / Modal Popup Variants
export const dialogVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.85,
    y: 10,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      damping: 20,
      stiffness: 300,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.85,
    y: 10,
    transition: {
      duration: 0.2,
    },
  },
};

// Pulse animado do botão CTA ("TOQUE PARA ENTRAR")
export const buttonPulseVariants: Variants = {
  initial: {
    y: 0,
    filter: 'brightness(1)',
  },
  animate: {
    y: [-2, -6, -2],
    filter: ['brightness(1)', 'brightness(1.25)', 'brightness(1)'],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

// Legados mantidos por compatibilidade com DoorScene antigo
export const doorLeftVariants: Variants = {
  closed: { x: '0%' },
  open: {
    x: '-100%',
    transition: { duration: 0.8, ease: 'easeInOut' },
  },
};

export const doorRightVariants: Variants = {
  closed: { x: '0%' },
  open: {
    x: '100%',
    transition: { duration: 0.8, ease: 'easeInOut' },
  },
};

export const fadeDarkVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6 },
  },
};
