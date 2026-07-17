"use client";

import Image from "next/image";
import Link from "next/link";
import { CinematicHero } from "@/components/cinematic-hero";
import { FullBleedPanel } from "@/components/full-bleed-panel";
import { HorizontalGallery } from "@/components/horizontal-gallery";
import { Reveal, TextReveal } from "@/components/motion";
import { StickyStory } from "@/components/sticky-story";
import { banquetOccasions, galleryImages } from "@/lib/site-data";

export default function BanquetPage() {
  return (
    <>
      <CinematicHero
        eyebrow="Banquet & Events"
        title="Ways to gather beyond the table"
        image={galleryImages[3].src}
        alt={galleryImages[3].alt}
        fullHeight={false}
        linkHref="/contact"
        linkLabel="inquire now"
      />

      <StickyStory
        eyebrow="Venue"
        title="A banquet space for milestone moments"
        image={galleryImages[5].src}
        alt={galleryImages[5].alt}
        reversed
      />

      <section className="section">
        <div className="container">
          <div className="image-grid">
            {banquetOccasions.map((occasion, index) => (
              <Reveal key={occasion.title} delay={index * 0.08} variant="clipReveal">
                <div className="image-grid__item image-grid__item--third">
                  <Image src={occasion.image} alt={occasion.alt} fill sizes="33vw" />
                  <div className="image-grid__overlay" />
                  <div className="image-grid__label">
                    <h3>{occasion.title}</h3>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FullBleedPanel
        eyebrow="Events"
        title="Designed for social, family, and corporate gatherings"
        image={galleryImages[3].src}
        alt={galleryImages[3].alt}
      />

      <HorizontalGallery images={galleryImages.slice(3, 9)} />

      <section className="contact-strip">
        <div className="container contact-strip__grid">
          <TextReveal className="contact-strip__title" as="h2">
            Begin planning your banquet
          </TextReveal>
          <Reveal delay={0.1}>
            <Link href="/contact" className="text-link">
              inquire now
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
