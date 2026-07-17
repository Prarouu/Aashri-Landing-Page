"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion";

type EditorialTileProps = {
  href: string;
  eyebrow: string;
  title: string;
  image: string;
  alt: string;
  index?: number;
};

export function EditorialTile({
  href,
  eyebrow,
  title,
  image,
  alt,
  index = 0
}: EditorialTileProps) {
  return (
    <Reveal delay={index * 0.12} variant="clipReveal">
      <Link href={href} className="editorial-tile">
        <div className="editorial-tile__media">
          <motion.div
            className="editorial-tile__image"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image src={image} alt={alt} fill sizes="(max-width: 960px) 100vw, 33vw" />
          </motion.div>
          <div className="editorial-tile__overlay" />
          <div className="editorial-tile__copy">
            <p className="eyebrow">{eyebrow}</p>
            <h3 className="editorial-tile__title">{title}</h3>
            <span className="text-link">explore more</span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
