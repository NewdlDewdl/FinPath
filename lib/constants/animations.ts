/**
 * Centralized Framer Motion animation configurations
 * Provides consistent, accessible animation across the app
 */
import { type Variants, type Transition } from 'framer-motion';

/**
 * Spring physics configurations for different interaction types
 * Based on natural motion principles and Material Design 3
 */
export const SPRING_CONFIGS = {
  /** Gentle, smooth animations for general UI transitions */
  gentle: {
    type: 'spring' as const,
    stiffness: 300,
    damping: 30,
  },

  /** Bouncy, playful animations for celebrations and rewards */
  bouncy: {
    type: 'spring' as const,
    stiffness: 500,
    damping: 25,
  },

  /** Quick, snappy animations for micro-interactions */
  snappy: {
    type: 'spring' as const,
    stiffness: 400,
    damping: 35,
  },

  /** Smooth, no-bounce animation for overlays */
  smooth: {
    type: 'spring' as const,
    stiffness: 300,
    damping: 40,
  },

  /** Instant animation (for reduced motion or immediate feedback) */
  instant: {
    type: 'tween' as const,
    duration: 0.15,
    ease: 'easeOut' as const,
  },
} satisfies Record<string, Transition>;

/**
 * Common animation variants for consistent motion design
 */
export const ANIMATION_VARIANTS = {
  /** Fade in/out animations */
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  } satisfies Variants,

  /** Slide up from bottom (for modals, toasts) */
  slideUp: {
    initial: { y: 20, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: 20, opacity: 0 },
  } satisfies Variants,

  /** Slide down from top (for dropdowns, notifications) */
  slideDown: {
    initial: { y: -20, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: -20, opacity: 0 },
  } satisfies Variants,

  /** Scale up (for cards, important elements) */
  scale: {
    initial: { scale: 0.95, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.95, opacity: 0 },
  } satisfies Variants,

  /** Stagger children (for lists, grids) */
  staggerContainer: {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  } satisfies Variants,

  /** Individual stagger item */
  staggerItem: {
    initial: { y: 10, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  } satisfies Variants,

  /** Card hover effect (subtle lift) */
  cardHover: {
    initial: { scale: 1, y: 0 },
    hover: { scale: 1.02, y: -2 },
    tap: { scale: 0.98 },
  } satisfies Variants,

  /** Pulse effect (for attention-grabbing elements) */
  pulse: {
    initial: { scale: 1 },
    animate: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  } satisfies Variants,

  /** Check mark animation (for task completion) */
  checkmark: {
    initial: { pathLength: 0, opacity: 0 },
    animate: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { type: 'spring', duration: 0.5, bounce: 0 },
        opacity: { duration: 0.1 },
      },
    },
  } satisfies Variants,
};

/**
 * Duration constants for consistent timing
 */
export const ANIMATION_DURATIONS = {
  /** Instant feedback (micro-interactions) */
  fast: 0.15,

  /** Normal transitions */
  normal: 0.3,

  /** Slower, more deliberate animations */
  slow: 0.5,

  /** Page transitions */
  page: 0.4,
} as const;

/**
 * Easing functions for different motion types
 */
export const EASING = {
  easeOut: [0.16, 1, 0.3, 1],
  easeIn: [0.7, 0, 0.84, 0],
  easeInOut: [0.76, 0, 0.24, 1],
  spring: [0.34, 1.56, 0.64, 1],
} as const;

/**
 * Accessibility: Check if user prefers reduced motion
 * Should be checked before applying animations
 */
export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Get appropriate transition based on user's motion preference
 */
export const getTransition = (
  standard: Transition,
  reduced?: Transition
): Transition => {
  return prefersReducedMotion() ? (reduced || SPRING_CONFIGS.instant) : standard;
};
