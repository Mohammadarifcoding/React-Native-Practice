import { Bike, Globe, Music, Sparkles, Tags } from "lucide-react-native";

export const categories = [
  { id: 1, name: "Music", icon: Music, slug: "concert" },
  // { id: 2, name: "Food", icon: Utensils, slug: "" },
  // { id: 3, name: "Corporate", icon: Building2, slug: "" },
  { id: 5, name: "Tech", icon: Globe, slug: "exhibition" },
  // { id: 6, name: "Photography", icon: Camera, slug: "" },
  { id: 7, name: "Sports", icon: Bike, slug: "sports" },
  // { id: 8, name: "Gaming Tournaments", icon: Gamepad2, slug: "" },
  // { id: 9, name: "Fitness Workshops", icon: Dumbbell, slug: "" },
  // { id: 10, name: "Book Fairs", icon: BookOpen, slug: "" },
  // { id: 11, name: "Comedy & Stand-up", icon: Mic2, slug: "" },
  // { id: 12, name: "Parties & Celebrations", icon: PartyPopper, slug: "" },
];

export const eventTypes = [
  {
    id: 1,
    name: "Featured",
    slug: "featured",
    icon: Tags,
    title: "Featured Events",
  },
  { id: 2, name: "New", slug: "new", icon: Sparkles, title: "New Events" },

  {
    id: 4,
    name: "Explore",
    slug: "explore",
    icon: Globe,
    title: "All Events",
  },
];

export const restaurantTypes = [
  {
    id: 1,
    name: "Featured",
    slug: "featured",
    icon: Tags,
    title: "Featured Restaurants",
  },
  { id: 2, name: "New", slug: "new", icon: Sparkles, title: "New Restaurants" },

  {
    id: 4,
    name: "Explore",
    slug: "explore",
    icon: Globe,
    title: "All Restaurants",
  },
];
