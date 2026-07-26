import type { Cinema } from "@/types";

export const cinemas: Cinema[] = [
  {
    slug: "acacia",
    displayName: "Acacia Mall",
    shortLabel: "Acacia",
    address: "Acacia Mall, Kisementi, Kampala",
    managerPhone: "+256 786 224 908",
    features: ["Central Kampala", "Premium mall access", "Group bookings", "Digital ticket ready"],
    formats: ["2D", "3D", "Dolby Atmos", "VIP"],
    image: "/assets/locations/branch-acacia.jpg",
  },
  {
    slug: "arena",
    displayName: "Arena Mall",
    shortLabel: "Arena",
    address: "Arena Mall, Nsambya, Kampala",
    managerPhone: "Contact branch support",
    features: ["Destination cinema", "Family groups", "Modern screens", "Private hire"],
    formats: ["2D", "3D", "IMAX", "Dolby Atmos", "Dolby Vision", "VIP"],
    image: "/assets/locations/branch-arena.jpg",
  },
  {
    slug: "metroplex",
    displayName: "Metroplex Mall",
    shortLabel: "Metroplex",
    address: "Metroplex Mall, Naalya, Kampala",
    managerPhone: "Contact branch support",
    features: ["Naalya access", "Community screenings", "Large screen sessions", "Weekend family shows"],
    formats: ["2D", "3D", "IMAX", "Dolby Atmos"],
    image: null,
  },
];

export function getCinemaBySlug(slug: string) {
  return cinemas.find((cinema) => cinema.slug === slug);
}
