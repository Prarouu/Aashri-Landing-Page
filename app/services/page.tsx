"use client";

import Image from "next/image";
import Link from "next/link";
import { CinematicHero } from "@/components/cinematic-hero";
import { FullBleedPanel } from "@/components/full-bleed-panel";
import { Reveal, TextReveal } from "@/components/motion";
import { galleryImages, services } from "@/lib/site-data";

export default function ServicesPage() {
  return (
    <>
      <CinematicHero
        eyebrow="Services"
        title="Dining, events, and hospitality"
        image={galleryImages[1].src}
        alt={galleryImages[1].alt}
        fullHeight={false}
        linkHref="/contact"
        linkLabel="reserve a table"
      />

      <section className="service-image-grid">
        {services.map((service, index) => (
          <Reveal key={service.title} delay={index * 0.08} variant="clipReveal">
            <div className="service-image-card">
              <Image src={service.image} alt={service.alt} fill sizes="50vw" />
              <div className="service-image-card__overlay" />
              <h3 className="service-image-card__title">{service.title}</h3>
            </div>
          </Reveal>
        ))}
      </section>

      <FullBleedPanel
        eyebrow="Experience"
        title="Atmosphere with intention"
        image={galleryImages[6].src}
        alt={galleryImages[6].alt}
        href="/banquet"
        linkLabel="explore banquet"
      />

      <section className="contact-strip">
        <div className="container contact-strip__grid">
          <TextReveal className="contact-strip__title" as="h2">
            Plan your dining experience
          </TextReveal>
          <Reveal delay={0.1}>
            <Link href="/contact" className="text-link">
              contact us
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
