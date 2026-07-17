"use client";

import Image from "next/image";
import { CinematicHero } from "@/components/cinematic-hero";
import { Reveal, TextReveal } from "@/components/motion";
import { galleryImages, site } from "@/lib/site-data";

export default function ContactPage() {
  return (
    <>
      <CinematicHero
        eyebrow="Contact"
        title="Reserve, inquire, or plan your visit"
        image={galleryImages[1].src}
        alt={galleryImages[1].alt}
        fullHeight={false}
      />

      <section className="form-panel">
        <div className="container contact-layout">
          <Reveal>
            <form className="form-grid">
              <p className="eyebrow">Inquiry</p>
              <TextReveal className="section-title contact-form-title" as="h2">
                Send us your request
              </TextReveal>
              <input type="text" name="name" placeholder="Full Name" aria-label="Full Name" />
              <input type="tel" name="phone" placeholder="Phone Number" aria-label="Phone Number" />
              <input type="email" name="email" placeholder="Email Address" aria-label="Email Address" />
              <textarea name="message" placeholder="Reservation or event details" aria-label="Message" />
              <button type="submit" className="button button-primary contact-submit">
                Submit Inquiry
              </button>
            </form>
          </Reveal>

          <Reveal delay={0.12} variant="clipReveal">
            <div className="contact-side-image">
              <Image src={galleryImages[6].src} alt={galleryImages[6].alt} fill sizes="50vw" />
              <div className="image-grid__overlay" />
              <div className="contact-side-meta">
                <div className="contact-detail" style={{ border: "none", padding: 0 }}>
                  <span className="contact-detail__label">Phone</span>
                  <span className="contact-detail__value">{site.phone}</span>
                </div>
                <div className="contact-detail" style={{ border: "none", padding: 0 }}>
                  <span className="contact-detail__label">Email</span>
                  <span className="contact-detail__value">{site.email}</span>
                </div>
                <div className="contact-detail" style={{ border: "none", padding: 0 }}>
                  <span className="contact-detail__label">Hours</span>
                  <span className="contact-detail__value">{site.hours}</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
