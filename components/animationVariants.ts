export const easeEditorial = [0.16, 1, 0.3, 1] as const;

export const maskRevealVariants = {
  hidden: { y: "115%", opacity: 0 },
  visible: (delay: number = 0) => ({
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.9,
      ease: easeEditorial,
      delay,
    },
  }),
};

export const fadeUpVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: easeEditorial,
      delay,
    },
  }),
};

export const portraitVariants = {
  hidden: { opacity: 0, scale: 0.93, y: 35 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 1.05,
      ease: easeEditorial,
      delay: 0.25,
    },
  },
};

export const staggerContainer = (stagger: number = 0.08, delayChildren: number = 0) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});

export const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: easeEditorial,
    },
  },
};
