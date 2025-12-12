// src/assets/assets.js

import car1 from "./car1.png";
import car2 from "./car2.png";
import garage1 from "./GARAGE1.jpg";
import img2 from "./img2.jpg";
import carwashing from "./carwashing.webp"
import engine from "./engine.webp"
import denting from "./denting.webp"

/* =========================
   IMAGES OBJECT
========================= */
const assets = {
  car1,
  car2,
 engine,
 denting, 
  garage1,
  img2,
};

/* =========================
   DUMMY SERVICES DATA
========================= */
export const servicesData = [
  {
    id: 1,
    title: "Car Washing",
    desc: "Premium foam wash with interior cleaning.",
    image: carwashing,
  },
  {
    id: 2,
    title: "Wheel Alignment",
    desc: "Perfect wheel balance & alignment service.",
    image: car2,
  },
  {
    id: 3,
    title: "Engine Repair",
    desc: "Complete engine diagnostics & repair.",
    image: engine,
  },
    {
    id: 4,
    title: "Denting & Painting",
    desc: "Accidental dent repairing and full body paint work.",
    image: denting,
    
  },
];

/* =========================
   DUMMY GALLERY DATA
========================= */
export const galleryData = [
  garage1,
  img2,
  car1,
  car2,
denting
];

/* =========================
   DUMMY TESTIMONIALS DATA
========================= */
export const testimonials = [
  {
    id: 1,
    name: "Rahul Verma",
    review: "Best garage in the area. Very professional service.",
  },
  {
    id: 2,
    name: "Amit Singh",
    review: "My car feels brand new after their servicing!",
  },
  {
    id: 3,
    name: "Neha Gupta",
    review: "Affordable price and quick work. Highly recommended.",
  },
];

export default assets;
