"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { TextReveal } from "@/components/motion";

type CinematicHeroProps = {
  eyebrow: string;
  title: string;
  image: string;
  alt: string;
  linkHref?: string;
  linkLabel?: string;
  fullHeight?: boolean;
};

export function CinematicHero({
  eyebrow,
  title,
  image,
  alt,
  linkHref,
  linkLabel = "explore more",
  fullHeight = true
}: CinematicHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.28]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.55], ["0%", "28%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.55, 0.85]);

  return (
    <section
      ref={ref}
      className={`cinematic-hero ${fullHeight ? "cinematic-hero--full" : "cinematic-hero--compact"}`}
    >
      <motion.div className="cinematic-hero__media" style={{ scale: imageScale, y: imageY }}>
        <Image src={image} alt={alt} fill priority sizes="100vw" className="cinematic-hero__img" />
        <motion.div className="cinematic-hero__overlay" style={{ opacity: overlayOpacity }} />
      </motion.div>

      <motion.div className="cinematic-hero__content container" style={{ opacity: contentOpacity, y: contentY }}>
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow}
        </motion.p>
        <TextReveal className="display cinematic-hero__title" as="h1">
          {title}
        </TextReveal>
        {linkHref ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <Link href={linkHref} className="text-link cinematic-hero__link">
              {linkLabel}
            </Link>
          </motion.div>
        ) : null}
      </motion.div>

      <motion.div
        className="cinematic-hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="cinematic-hero__scroll-line" />
      </motion.div>
    </section>
  );
}
