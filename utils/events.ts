import { Filters } from "@/components/EventFilterModal";
import { categories, eventTypes } from "@/data/category";

export const getDisplayTitle = (selectedCategory: string | null) => {
  if (!selectedCategory) return "All Events";
  if (selectedCategory === "nearby") return "Nearby Events";
  const eventType = eventTypes.find((t) => t.slug === selectedCategory);
  if (eventType) return eventType.title;

  const category = categories.find((c) => c.slug === selectedCategory);
  return `${category?.name} Events` || "Events";
};

export const INITIAL_FILTERS: Filters = {
  location: "",
  dateStart: "",
  dateEnd: "",
  minPrice: 0,
  maxPrice: 5000,
  showSoldOut: false,
  showFree: false,
  sortBy: "popularity",
};

export const SPECIAL_CATEGORIES = {
  NEARBY: "nearby",
  FOR_YOU: "for-you",
  EXPLORE: "explore",
  NEW: "new",
  FEATURED: "featured",
} as const;
