"use client";
import React from "react";
import { motion } from "motion/react";
import { easeEditorial } from "./animationVariants";

type Direction = "up" | "down" | "left" | "right" | "none";

interface MotionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: Direction;
  duration?: number;
  threshold?: number;
}

export default function MotionReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 0.75,
  threshold = 0.12,
}: MotionRevealProps) {
  const getInitialPosition = () => {
    switch (direction) {
      case "up":
        return { opacity: 0, y: 28 };
      case "down":
        return { opacity: 0, y: -28 };
      case "left":
        return { opacity: 0, x: -28 };
      case "right":
        return { opacity: 0, x: 28 };
      case "none":
        return { opacity: 0 };
    }
  };

  return (
    <motion.div
      initial={getInitialPosition()}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: threshold }}
      transition={{
        duration,
        ease: easeEditorial,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
