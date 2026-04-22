import goa from "@/assets/dest-goa.jpg";
import manali from "@/assets/dest-manali.jpg";
import jaipur from "@/assets/dest-jaipur.jpg";
import kerala from "@/assets/dest-kerala.jpg";
import agra from "@/assets/dest-agra.jpg";
import ladakh from "@/assets/dest-ladakh.jpg";
import varanasi from "@/assets/dest-varanasi.jpg";
import udaipur from "@/assets/dest-udaipur.jpg";

export type Destination = {
  id: string;
  name: string;
  state: string;
  region: "Beach" | "Mountain" | "Heritage" | "Spiritual" | "Desert";
  image: string;
  gallery: string[];
  price: number;
  rating: number;
  reviews: number;
  duration: string;
  tagline: string;
  description: string;
  highlights: string[];
};

export const destinations: Destination[] = [
  {
    id: "goa",
    name: "Goa",
    state: "Goa",
    region: "Beach",
    image: goa,
    gallery: [goa, kerala, udaipur],
    price: 14999,
    rating: 4.8,
    reviews: 2341,
    duration: "4 Days · 3 Nights",
    tagline: "Sun-soaked shores & susegad vibes",
    description:
      "Where the Arabian Sea kisses palm-fringed sands, Goa blends Portuguese heritage with India's most beloved beaches. Wander Fontainhas' painted lanes, feast on fresh seafood, and chase sunsets at Anjuna.",
    highlights: ["Baga & Anjuna Beaches", "Old Goa Churches", "Spice Plantations", "Sunset Cruises"],
  },
  {
    id: "kerala",
    name: "Kerala Backwaters",
    state: "Kerala",
    region: "Beach",
    image: kerala,
    gallery: [kerala, goa, varanasi],
    price: 22999,
    rating: 4.9,
    reviews: 1876,
    duration: "5 Days · 4 Nights",
    tagline: "God's own country, on water",
    description:
      "Drift through emerald canals on a traditional kettuvallam houseboat. Wake to mist on the lagoon, dine on banana leaves, and let Kerala's slow rhythm restore you.",
    highlights: ["Alleppey Houseboat", "Munnar Tea Hills", "Ayurveda Spa", "Kathakali Show"],
  },
  {
    id: "manali",
    name: "Manali",
    state: "Himachal Pradesh",
    region: "Mountain",
    image: manali,
    gallery: [manali, ladakh, jaipur],
    price: 18499,
    rating: 4.7,
    reviews: 3102,
    duration: "5 Days · 4 Nights",
    tagline: "Snow, pines & Himalayan air",
    description:
      "Tucked into the Beas Valley, Manali is where adventure meets calm. Ski in Solang, cross Rohtang Pass, and warm up beside cedar fires in stone cottages.",
    highlights: ["Solang Valley", "Rohtang Pass", "Hadimba Temple", "Old Manali Cafés"],
  },
  {
    id: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    region: "Heritage",
    image: jaipur,
    gallery: [jaipur, udaipur, agra],
    price: 16999,
    rating: 4.8,
    reviews: 2780,
    duration: "4 Days · 3 Nights",
    tagline: "The pink city of kings",
    description:
      "Royal palaces, bustling bazaars and rose-hued facades. Jaipur is a living museum where elephants pass forts and street food rivals fine dining.",
    highlights: ["Amber Fort", "Hawa Mahal", "City Palace", "Johari Bazaar"],
  },
  {
    id: "agra",
    name: "Agra",
    state: "Uttar Pradesh",
    region: "Heritage",
    image: agra,
    gallery: [agra, jaipur, varanasi],
    price: 9999,
    rating: 4.9,
    reviews: 5421,
    duration: "3 Days · 2 Nights",
    tagline: "Eternal love in white marble",
    description:
      "Witness the Taj Mahal at sunrise — a love letter carved in stone. Beyond the wonder, discover Agra Fort and the abandoned city of Fatehpur Sikri.",
    highlights: ["Taj Mahal Sunrise", "Agra Fort", "Mehtab Bagh", "Fatehpur Sikri"],
  },
  {
    id: "ladakh",
    name: "Leh Ladakh",
    state: "Ladakh",
    region: "Mountain",
    image: ladakh,
    gallery: [ladakh, manali, varanasi],
    price: 32999,
    rating: 4.9,
    reviews: 1432,
    duration: "7 Days · 6 Nights",
    tagline: "The land of high passes",
    description:
      "Cobalt lakes, lunar landscapes and centuries-old monasteries perched at 3,500m. Ladakh is for travelers chasing silence and altitude.",
    highlights: ["Pangong Lake", "Nubra Valley", "Magnetic Hill", "Hemis Monastery"],
  },
  {
    id: "varanasi",
    name: "Varanasi",
    state: "Uttar Pradesh",
    region: "Spiritual",
    image: varanasi,
    gallery: [varanasi, agra, kerala],
    price: 11999,
    rating: 4.6,
    reviews: 1987,
    duration: "3 Days · 2 Nights",
    tagline: "Where time stands still on the Ganges",
    description:
      "The world's oldest living city. Watch Ganga Aarti light up the ghats, drift past temples at dawn, and feel the weight of millennia.",
    highlights: ["Dashashwamedh Ghat", "Ganga Aarti", "Sarnath", "Banaras Silk"],
  },
  {
    id: "udaipur",
    name: "Udaipur",
    state: "Rajasthan",
    region: "Heritage",
    image: udaipur,
    gallery: [udaipur, jaipur, agra],
    price: 19999,
    rating: 4.9,
    reviews: 2145,
    duration: "4 Days · 3 Nights",
    tagline: "The Venice of the East",
    description:
      "Floating palaces on shimmering lakes, marble courtyards and rooftop dinners over Lake Pichola — Udaipur is romance distilled.",
    highlights: ["City Palace", "Lake Pichola", "Jag Mandir", "Saheliyon ki Bari"],
  },
];

export const regions = ["All", "Beach", "Mountain", "Heritage", "Spiritual", "Desert"] as const;
