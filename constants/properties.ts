// constants/properties.ts
import { PropertyProps } from "@/interfaces";

export const properties: PropertyProps[] = [
  {
    id: 1,
    name: "Modern Apartment in Dubai",
    address: {
      state: "Dubai",
      city: "Dubai",
      country: "UAE",
    },
    rating: 4.5,
    category: ["apartment", "modern", "city"],
    price: 250000,
    offers: {
      bed: "2 Beds",
      shower: "2 Showers",
      occupants: "4 Guests",
    },
    image: "/images/property1.jpg",
    description: "A beautiful modern apartment with city views.",
    discount: "10%",
  },
  {
    id: 2,
    name: "Cozy House in New York",
    address: {
      state: "New York",
      city: "New York City",
      country: "USA",
    },
    rating: 4.2,
    category: ["house", "cozy", "family"],
    price: 400000,
    offers: {
      bed: "3 Beds",
      shower: "2 Showers",
      occupants: "5 Guests",
    },
    image: "/images/property2.jpg",
    description: "A cozy house with a garden, perfect for families.",
    discount: "5%",
  },
  {
    id: 3,
    name: "Luxury Villa in Spain",
    address: {
      state: "Costa del Sol",
      city: "Malaga",
      country: "Spain",
    },
    rating: 4.9,
    category: ["villa", "luxury", "beach"],
    price: 750000,
    offers: {
      bed: "4 Beds",
      shower: "3 Showers",
      occupants: "8 Guests",
    },
    image: "/images/property3.jpg",
    description: "A luxury villa with private pool and ocean view.",
    discount: "15%",
  },
  {
    id: 4,
    name: "Mansion in Bali",
    address: {
      state: "Bali",
      city: "Ubud",
      country: "Indonesia",
    },
    rating: 5.0,
    category: ["mansion", "luxury", "tropical"],
    price: 1200000,
    offers: {
      bed: "5 Beds",
      shower: "5 Showers",
      occupants: "10 Guests",
    },
    image: "/images/property4.jpg",
    description: "A grand mansion surrounded by tropical gardens.",
    discount: "20%",
  },
];
