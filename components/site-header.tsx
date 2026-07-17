"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/site-data";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const dotX = useSpring(cursorX, { stiffness: 500, damping: 40, mass: 0.4 });
  const dotY = useSpring(cursorY, { stiffness: 500, damping: 40, mass: 0.4 });
  const ringX = useSpring(cursorX, { stiffness: 180, damping: 24, mass: 0.6 });
  const ringY = useSpring(cursorY, { stiffness: 180, damping: 24, mass: 0.6 });
  const cursorScale = useSpring(hovering ? 2.2 : 1, { stiffness: 300, damping: 20 });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const move = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
    };

    const onOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      setHovering(Boolean(target.closest("a, button, .editorial-tile, .horizontal-gallery__item")));
    };

    const enable = () => document.body.classList.add("custom-cursor-enabled");
    const disable = () => document.body.classList.remove("custom-cursor-enabled");

    if (window.matchMedia("(pointer: fine)").matches) {
      enable();
      window.addEventListener("mousemove", move);
      window.addEventListener("mouseover", onOver);
    }

    return () => {
      disable();
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", onOver);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}
      >
        <div className="container site-header-inner">
          <Link href="/" className="brand-lockup">
            <span className="eyebrow">{site.shortName}</span>
          </Link>

          <nav className="desktop-nav">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link key={link.href} href={link.href} className={active ? "nav-link active" : "nav-link"}>
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <Link href="/contact" className="text-link desktop-only">
              Reserve
            </Link>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-label="Toggle navigation"
              onClick={() => setOpen((value) => !value)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        <motion.nav
          className="mobile-nav"
          initial={false}
          animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="container mobile-nav-inner">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="mobile-nav-link">
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className="text-link">
              Reserve a Table
            </Link>
          </div>
        </motion.nav>
      </motion.header>

      <motion.div
        className="custom-cursor"
        style={{ x: ringX, y: ringY, scale: cursorScale, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.div className="custom-cursor-dot" style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }} />
    </>
  );
}
