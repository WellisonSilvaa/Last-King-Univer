import { Variants } from 'framer-motion';

// Camera Zoom animation: Façade -> Door zoom
export const cameraZoomVariants: Variants = {
  initial: {
    scale: 1.0,
    transformOrigin: '50% 60%',
  },
  zoom: {
    scale: 1.85,
    transition: {
      duration: 1.2,
      ease: [0.4, 0.0, 0.2, 1], // Custom cubic-bezier for smooth retro camera pan
    },
  },
};

// Door sliding animations (Left & Right halves)
export const doorLeftVariants: Variants = {
  closed: {
    x: '0%',
  },
  open: {
    x: '-100%',
    transition: {
      duration: 0.8,
      ease: 'easeInOut',
    },
  },
};

export const doorRightVariants: Variants = {
  closed: {
    x: '0%',
  },
  open: {
    x: '100%',
    transition: {
      duration: 0.8,
      ease: 'easeInOut',
    },
  },
};

// Scene Fade In/Out Variants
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

// Dark overlay fade for door transition
export const fadeDarkVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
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

// Continuous pulse animation for CTA buttons ("TOQUE PARA ENTRAR")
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
