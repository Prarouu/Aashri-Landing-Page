"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CinematicHero } from "@/components/cinematic-hero";
import { HorizontalGallery } from "@/components/horizontal-gallery";
import { Reveal } from "@/components/motion";
import { galleryImages } from "@/lib/site-data";

export default function GalleryPage() {
  return (
    <>
      <CinematicHero
        eyebrow="Gallery"
        title="Where atmosphere is built through presence"
        image={galleryImages[4].src}
        alt={galleryImages[4].alt}
        fullHeight={false}
      />

      <section className="gallery-masonry">
        {galleryImages.map((image, index) => {
          const spans = ["wide", "tall", "half", "half", "third", "third", "third", "wide", "tall", "half"] as const;
          const span = spans[index % spans.length];

          return (
            <Reveal key={image.src} delay={index * 0.04} variant="clipReveal">
              <motion.div
                className={`image-grid__item image-grid__item--${span} gallery-masonry__item`}
                whileHover={{ scale: 0.985 }}
                transition={{ duration: 0.55 }}
              >
                <Image src={image.src} alt={image.alt} fill sizes="50vw" />
                <div className="image-grid__overlay" />
                <div className="image-grid__label">
                  <p className="eyebrow">{image.label}</p>
                </div>
              </motion.div>
            </Reveal>
          );
        })}
      </section>

      <HorizontalGallery images={galleryImages} />
    </>
  );
}
