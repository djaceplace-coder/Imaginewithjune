export const transitions = {
  default: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }, // easeOutExpo
  slow: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
  fast: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  spring: { type: "spring", stiffness: 100, damping: 20 },
  bouncy: { type: "spring", stiffness: 200, damping: 15 },
  smooth: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

export const variants = {
  staggerContainer: {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      },
    },
  },
  staggerFast: {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05 } }
  },
  fadeInUp: {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: transitions.default },
  },
  fadeInUpSmall: {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: transitions.smooth },
  },
  fadeInScale: {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1, transition: transitions.default },
  },
  reveal: {
    hidden: { clipPath: "inset(100% 0 0 0)" },
    show: { clipPath: "inset(0 0 0 0)", transition: transitions.slow },
  },
  slideInRight: {
    hidden: { opacity: 0, x: -30 },
    show: { opacity: 1, x: 0, transition: transitions.default },
  },
  hoverCard: {
    initial: { scale: 1, y: 0 },
    hover: { scale: 1.02, y: -5, transition: transitions.spring }
  }
};
