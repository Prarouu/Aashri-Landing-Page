"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Reveal, TextReveal } from "@/components/motion";

type StickyStoryProps = {
  eyebrow: string;
  title: string;
  linkHref?: string;
  linkLabel?: string;
  image: string;
  alt: string;
  reversed?: boolean;
};

export function StickyStory({
  eyebrow,
  title,
  linkHref,
  linkLabel = "explore more",
  image,
  alt,
  reversed = false
}: StickyStoryProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);

  return (
    <section ref={ref} className={`sticky-story ${reversed ? "sticky-story--reversed" : ""}`}>
      <div className="sticky-story__media">
        <motion.div className="sticky-story__media-inner" style={{ y: imageY, scale: imageScale }}>
          <Image src={image} alt={alt} fill sizes="(max-width: 960px) 100vw, 58vw" />
        </motion.div>
      </div>

      <div className="sticky-story__copy">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
        <TextReveal className="section-title sticky-story__title" as="h2">
          {title}
        </TextReveal>
        {linkHref ? (
          <Reveal delay={0.2}>
            <Link href={linkHref} className="text-link">
              {linkLabel}
            </Link>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
