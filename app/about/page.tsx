"use client";

import Image from "next/image";
import Link from "next/link";
import { CinematicHero } from "@/components/cinematic-hero";
import { FullBleedPanel } from "@/components/full-bleed-panel";
import { HorizontalGallery } from "@/components/horizontal-gallery";
import { Reveal, TextReveal } from "@/components/motion";
import { StickyStory } from "@/components/sticky-story";
import { galleryImages } from "@/lib/site-data";

export default function AboutPage() {
  return (
    <>
      <CinematicHero
        eyebrow="About"
        title="Hospitality that feels natural"
        image={galleryImages[4].src}
        alt={galleryImages[4].alt}
        fullHeight={false}
        linkHref="/contact"
      />

      <StickyStory
        eyebrow="Story"
        title="Elevated vegetarian dining in Nagpur"
        image={galleryImages[0].src}
        alt={galleryImages[0].alt}
      />

      <FullBleedPanel
        eyebrow="Philosophy"
        title="Premium without pretension"
        image={galleryImages[7].src}
        alt={galleryImages[7].alt}
      />

      <section className="section">
        <div className="container">
          <div className="image-grid">
            {[
              { image: galleryImages[1], span: "wide" as const, title: "Pure Vegetarian" },
              { image: galleryImages[6], span: "tall" as const, title: "Refined Ambiance" },
              { image: galleryImages[3], span: "half" as const, title: "Celebration Ready" },
              { image: galleryImages[5], span: "half" as const, title: "Warm Hospitality" }
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08} variant="clipReveal">
                <div className={`image-grid__item image-grid__item--${item.span}`}>
                  <Image src={item.image.src} alt={item.image.alt} fill sizes="50vw" />
                  <div className="image-grid__overlay" />
                  <div className="image-grid__label">
                    <h3>{item.title}</h3>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <HorizontalGallery images={galleryImages.slice(2, 8)} />

      <section className="contact-strip">
        <div className="container contact-strip__grid">
          <TextReveal className="contact-strip__title" as="h2">
            Discover Aashri in person
          </TextReveal>
          <Reveal delay={0.1}>
            <Link href="/contact" className="text-link">
              get in touch
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
