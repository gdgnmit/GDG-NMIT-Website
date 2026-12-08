"use client";
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { DOMAIN_COLOR_HEX } from "@/data/domains";

const GOOGLE_DOTS = [
  { name: "Blue", color: DOMAIN_COLOR_HEX.blue },
  { name: "Red", color: DOMAIN_COLOR_HEX.red },
  { name: "Yellow", color: DOMAIN_COLOR_HEX.yellow },
  { name: "Green", color: DOMAIN_COLOR_HEX.green },
] as const;

const SIZE_CLASSES = {
  sm: { container: "gap-2", dot: "h-2.5 w-2.5" },
  md: { container: "gap-2.5", dot: "h-3.5 w-3.5" },
} as const;

interface GoogleDotsLoaderProps {
  size?: keyof typeof SIZE_CLASSES;
  className?: string;
}

/** Decorative four-colour Google dots indicator with reduced-motion support. */
export default function GoogleDotsLoader({ size = "sm", className = "" }: GoogleDotsLoaderProps) {
  const reduceMotion = useReducedMotion();
  const classes = SIZE_CLASSES[size];

  return (
    <div aria-hidden="true" className={`inline-flex items-center ${classes.container} ${className}`}>
      {GOOGLE_DOTS.map((dot, index) => (
        <motion.span
          key={dot.name}
          className={`inline-block rounded-full ${classes.dot}`}
          style={{ backgroundColor: dot.color }}
          initial={false}
          animate={
            reduceMotion
              ? { y: 0, scale: 1, opacity: 1 }
              : {
                  y: [0, -6, 0, 0],
                  scale: [1, 1.18, 1, 1],
                  opacity: [0.82, 1, 0.82, 0.82],
                }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  duration: 1.8,
                  times: [0, 0.25, 0.5, 1],
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.14,
                }
          }
        />
      ))}
    </div>
  );
}
