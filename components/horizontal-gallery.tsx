"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { Reveal, TextReveal } from "@/components/motion";

type GalleryItem = {
  src: string;
  alt: string;
  label?: string;
};

type HorizontalGalleryProps = {
  images: GalleryItem[];
  title?: string;
  eyebrow?: string;
};

export function HorizontalGallery({ images, title, eyebrow }: HorizontalGalleryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);

  return (
    <section ref={sectionRef} className="horizontal-gallery">
      {(title || eyebrow) && (
        <div className="container horizontal-gallery__header">
          {eyebrow ? (
            <Reveal>
              <p className="eyebrow">{eyebrow}</p>
            </Reveal>
          ) : null}
          {title ? (
            <TextReveal className="section-title" as="h2">
              {title}
            </TextReveal>
          ) : null}
        </div>
      )}

      <div className="horizontal-gallery__viewport">
        <motion.div className="horizontal-gallery__row" style={{ x }}>
          {images.map((image, index) => (
            <motion.div
              key={image.src}
              className="horizontal-gallery__item"
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="horizontal-gallery__frame">
                <Image src={image.src} alt={image.alt} fill sizes="60vw" />
                <div className="horizontal-gallery__overlay" />
                {image.label ? <span className="horizontal-gallery__label">{image.label}</span> : null}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
