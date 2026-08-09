import { LocationData, Project } from "./types";

export const projects: Project[] = [
  {
    id: "karimnagar-convention-centre",
    title: "Convention Centre & Resort",
    subtitle: "Project name to be revealed",
    location: "Karimnagar",
    year: "2023",
    description:
      "A convention centre and resort conceived as a place of gathering, pause and retreat. The project brings hospitality, landscape and collective experience into one architectural composition.",
    imageUrl:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1800&h=1200&fit=crop",
  },
  {
    id: "ritvah",
    title: "Ritvah",
    subtitle: "The Contour of Senses",
    location: "Srisailam",
    year: "2022",
    description:
      "Ritvah follows the natural contours of its setting, creating a sensory journey shaped by changing light, texture, silence and landscape.",
    imageUrl:
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1800&h=1200&fit=crop",
  },
  {
    id: "ananda-kalaa",
    title: "Ananda Kalaa",
    location: "Hyderabad",
    year: "2024",
    description:
      "Ananda Kalaa explores architecture as an expression of joy, rhythm and craft, creating spaces that feel intimate, composed and alive.",
    imageUrl:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1800&h=1200&fit=crop",
  },
  {
    id: "akasavrnda",
    title: "Akasavrnda",
    subtitle: "The House of Celestial Courtyards",
    location: "Rajahmundry",
    year: "2023",
    description:
      "A house organised around a constellation of courtyards, where sky, water, shadow and movement become part of everyday domestic life.",
    imageUrl:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800&h=1200&fit=crop",
  },
  {
    id: "balaji-poultry",
    title: "Balaji Poultry",
    location: "South Africa",
    year: "2021",
    description:
      "A functional agricultural project shaped by climate, operational clarity and responsible use of material, designed for efficiency without losing architectural character.",
    imageUrl:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1800&h=1200&fit=crop",
  },
];

export const locationImages: Record<string, LocationData> = {
  Karimnagar: {
    name: "Karimnagar",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=1600&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&h=1600&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=1600&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&h=1600&fit=crop",
    ],
  },

  Srisailam: {
    name: "Srisailam",
    images: [
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&h=1600&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=1600&fit=crop",
      "https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?w=1200&h=1600&fit=crop",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=1200&h=1600&fit=crop",
    ],
  },

  Hyderabad: {
    name: "Hyderabad",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=1600&fit=crop",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&h=1600&fit=crop",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&h=1600&fit=crop",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&h=1600&fit=crop",
    ],
  },

  Rajahmundry: {
    name: "Rajahmundry",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=1600&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&h=1600&fit=crop",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&h=1600&fit=crop",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=1200&h=1600&fit=crop",
    ],
  },

  "South Africa": {
    name: "South Africa",
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&h=1600&fit=crop",
      "https://images.unsplash.com/photo-1500076656116-558758c991c1?w=1200&h=1600&fit=crop",
      "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?w=1200&h=1600&fit=crop",
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200&h=1600&fit=crop",
    ],
  },
};
