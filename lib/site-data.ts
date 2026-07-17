export const site = {
  name: "Aashri Restaurant & Banquet",
  shortName: "Aashri",
  phone: "+91 88888 55555",
  email: "hello@aashrirestaurant.com",
  address: "Takli Seem, Nagpur, Maharashtra 440013",
  hours: "11:30 AM - 11:00 PM",
  tagline: "Pure vegetarian fine dining with banquet hospitality in Nagpur."
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/banquet", label: "Banquet" },
  { href: "/locations", label: "Locations" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" }
];

export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=80",
    alt: "Elegant restaurant interior with warm lighting",
    label: "Interiors"
  },
  {
    src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1800&q=80",
    alt: "Refined table setting for restaurant guests",
    label: "Dining"
  },
  {
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1800&q=80",
    alt: "Signature vegetarian dish plated elegantly",
    label: "Cuisine"
  },
  {
    src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1800&q=80",
    alt: "Banquet event space prepared for celebration",
    label: "Banquet"
  },
  {
    src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1800&q=80",
    alt: "Restaurant ambiance with premium decor",
    label: "Ambiance"
  },
  {
    src: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1800&q=80",
    alt: "Guests enjoying a celebratory dining experience",
    label: "Celebrations"
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1800&q=80",
    alt: "Fine dining table with curated vegetarian courses",
    label: "Fine Dining"
  },
  {
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1800&q=80",
    alt: "Open kitchen and culinary atmosphere",
    label: "Kitchen"
  },
  {
    src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1800&q=80",
    alt: "Artfully plated vegetarian cuisine",
    label: "Plating"
  },
  {
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1800&q=80",
    alt: "Warm restaurant lounge seating",
    label: "Lounge"
  }
];

export const editorialTiles = [
  {
    href: "/banquet",
    eyebrow: "Events",
    title: "Ways to gather beyond the table",
    image: galleryImages[3].src,
    alt: galleryImages[3].alt
  },
  {
    href: "/gallery",
    eyebrow: "Gallery",
    title: "Atmosphere built through presence",
    image: galleryImages[4].src,
    alt: galleryImages[4].alt
  },
  {
    href: "/services",
    eyebrow: "Dining",
    title: "A tide that moves through the plate",
    image: galleryImages[2].src,
    alt: galleryImages[2].alt
  }
];

export const services = [
  { title: "Restaurant Dining", image: galleryImages[0].src, alt: galleryImages[0].alt },
  { title: "Banquet Celebrations", image: galleryImages[3].src, alt: galleryImages[3].alt },
  { title: "Corporate Hosting", image: galleryImages[5].src, alt: galleryImages[5].alt },
  { title: "Group Reservations", image: galleryImages[6].src, alt: galleryImages[6].alt }
];

export const banquetOccasions = [
  { title: "Family", image: galleryImages[5].src, alt: galleryImages[5].alt },
  { title: "Social", image: galleryImages[3].src, alt: galleryImages[3].alt },
  { title: "Corporate", image: galleryImages[0].src, alt: galleryImages[0].alt }
];
