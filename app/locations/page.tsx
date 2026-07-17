"use client";

import Image from "next/image";
import Link from "next/link";
import { CinematicHero } from "@/components/cinematic-hero";
import { Reveal, TextReveal } from "@/components/motion";
import { galleryImages, site } from "@/lib/site-data";

export default function LocationsPage() {
  return (
    <>
      <CinematicHero
        eyebrow="Visit Us"
        title="A meeting point in Takli Seem"
        image={galleryImages[9].src}
        alt={galleryImages[9].alt}
        fullHeight={false}
        linkHref="/contact"
        linkLabel="get directions"
      />

      <section className="section">
        <div className="container">
          <Reveal variant="clipReveal">
            <div className="location-hero-image">
              <Image src={galleryImages[0].src} alt="Aashri Restaurant ambiance" fill sizes="100vw" />
              <div className="image-grid__overlay" />
              <div className="image-grid__label">
                <p className="eyebrow">Address</p>
                <h3>{site.address}</h3>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="contact-strip">
        <div className="container contact-strip__grid">
          <TextReveal className="contact-strip__title" as="h2">
            Plan your visit
          </TextReveal>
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
                <span className="contact-detail__label">Email</span>
                <span className="contact-detail__value">{site.email}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="contact-strip" style={{ paddingTop: 0 }}>
        <div className="container" style={{ textAlign: "center" }}>
          <Reveal>
            <Link href="/contact" className="text-link">
              contact aashri
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
