"use client";

import Link from "next/link";
import { CinematicHero } from "@/components/cinematic-hero";
import { EditorialTile } from "@/components/editorial-tile";
import { FullBleedPanel } from "@/components/full-bleed-panel";
import { HorizontalGallery } from "@/components/horizontal-gallery";
import { Reveal, TextReveal } from "@/components/motion";
import { StickyStory } from "@/components/sticky-story";
import { editorialTiles, galleryImages, site } from "@/lib/site-data";

export default function HomePage() {
  return (
    <>
      <CinematicHero
        eyebrow="Pure Veg Fine Dining"
        title="Shaped by flavor. Grounded in hospitality."
        image={galleryImages[0].src}
        alt={galleryImages[0].alt}
        linkHref="/gallery"
        linkLabel="explore more"
      />

      <section className="intro-strip intro-strip--minimal">
        <div className="container intro-strip__grid">
          <Reveal>
            <p className="eyebrow">Nagpur</p>
          </Reveal>
          <TextReveal className="intro-strip__title" as="h2">
            Aashri, where gathering comes naturally
          </TextReveal>
        </div>
      </section>

      <StickyStory
        eyebrow="Menu"
        title="Flavors that hold the moment"
        image={galleryImages[2].src}
        alt={galleryImages[2].alt}
        linkHref="/services"
        linkLabel="view services"
      />

      <FullBleedPanel
        eyebrow="Ambiance"
        title="Where dining moves with atmosphere"
        image={galleryImages[4].src}
        alt={galleryImages[4].alt}
        href="/gallery"
        linkLabel="explore gallery"
      />

      <StickyStory
        eyebrow="About"
        title="Hospitality that feels natural"
        image={galleryImages[7].src}
        alt={galleryImages[7].alt}
        linkHref="/about"
        reversed
      />

      <section className="editorial-section">
        <div className="editorial-grid">
          {editorialTiles.map((tile, index) => (
            <EditorialTile key={tile.href} {...tile} index={index} />
          ))}
        </div>
      </section>

      <HorizontalGallery
        eyebrow="Presence"
        title="Moments that linger"
        images={galleryImages}
      />

      <section className="contact-strip">
        <div className="container contact-strip__grid">
          <div>
            <Reveal>
              <p className="eyebrow">Contact & Location</p>
            </Reveal>
            <TextReveal className="contact-strip__title" as="h2">
              A meeting point, naturally
            </TextReveal>
            <Reveal delay={0.15}>
              <Link href="/contact" className="text-link" style={{ marginTop: "2rem", display: "inline-flex" }}>
                get in touch
              </Link>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="contact-strip__details">
              <div className="contact-detail">
                <span className="contact-detail__label">Hours</span>
                <span className="contact-detail__value">{site.hours}</span>
              </div>
              <div className="contact-detail">
                <span className="contact-detail__label">Phone</span>
                <span className="contact-detail__value">{site.phone}</span>
              </div>
              <div className="contact-detail">
                <span className="contact-detail__label">Address</span>
                <span className="contact-detail__value">{site.address}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
