"use client";

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
  type Variants
} from "framer-motion";
import type { ReactNode, RefObject } from "react";
import { useRef } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 56 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.05, ease }
  }
};

export const clipReveal: Variants = {
  hidden: { clipPath: "inset(12% 12% 12% 12%)", scale: 1.08, opacity: 0.6 },
  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    scale: 1,
    opacity: 1,
    transition: { duration: 1.35, ease }
  }
};

export const scaleReveal: Variants = {
  hidden: { opacity: 0, scale: 1.18 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.5, ease }
  }
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 }
  }
};

export const wordReveal: Variants = {
  hidden: { y: "110%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.85, ease }
  }
};

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "fadeUp" | "clipReveal" | "scaleReveal";
};

export function Reveal({
  children,
  className,
  delay = 0,
  variant = "fadeUp"
}: RevealProps) {
  const variants = { fadeUp, clipReveal, scaleReveal }[variant];

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={variants}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

export function TextReveal({
  children,
  className,
  as: Tag = "div"
}: {
  children: string;
  className?: string;
  as?: "div" | "h1" | "h2" | "h3" | "p";
}) {
  const words = children.split(" ");

  return (
    <Tag className={className}>
      <motion.span
        className="word-reveal"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.45 }}
        variants={staggerContainer}
        aria-label={children}
      >
        {words.map((word, index) => (
          <span key={`${word}-${index}`} className="word-reveal__word">
            <motion.span className="word-reveal__inner" variants={wordReveal}>
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

export function StaggerReveal({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={staggerContainer}
    >
      {children}
    </motion.div>
  );
}

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.7, ease }}
    >
      {children}
    </motion.div>
  );
}

export function useParallax(strength = 12): {
  ref: RefObject<HTMLDivElement>;
  y: MotionValue<string>;
  scale: MotionValue<number>;
} {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);

  return { ref, y, scale };
}
