"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Reveal, TextReveal, useParallax } from "@/components/motion";

type FullBleedPanelProps = {
  eyebrow: string;
  title: string;
  image: string;
  alt: string;
  href?: string;
  linkLabel?: string;
};

export function FullBleedPanel({
  eyebrow,
  title,
  image,
  alt,
  href,
  linkLabel = "explore more"
}: FullBleedPanelProps) {
  const { ref, y, scale } = useParallax(14);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  const contentY = useTransform(scrollYProgress, [0, 1], ["18%", "-8%"]);

  return (
    <section ref={sectionRef} className="full-bleed-panel">
      <div ref={ref} className="full-bleed-panel__media">
        <motion.div className="full-bleed-panel__media-inner" style={{ y, scale }}>
          <Image src={image} alt={alt} fill sizes="100vw" />
        </motion.div>
        <div className="full-bleed-panel__overlay" />
      </div>

      <motion.div className="full-bleed-panel__content container" style={{ y: contentY }}>
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
        <TextReveal className="section-title full-bleed-panel__title" as="h2">
          {title}
        </TextReveal>
        {href ? (
          <Reveal delay={0.2}>
            <Link href={href} className="text-link">
              {linkLabel}
            </Link>
          </Reveal>
        ) : null}
      </motion.div>
    </section>
  );
}
