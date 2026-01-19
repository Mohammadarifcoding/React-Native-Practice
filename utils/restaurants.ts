import { restaurantTypes } from "@/data/category";

export const getDisplayTitle = (selectedCategory: string | null) => {
  if (!selectedCategory) return "All Restaurants";

  // Handle special cases
  if (selectedCategory === "nearby") return "Nearby Restaurants";

  // Find in restaurantTypes first
  const restaurantType = restaurantTypes.find(
    (t) => t.slug === selectedCategory
  );
  if (restaurantType) return restaurantType.title;
  return "Restaurants";
};
export const INITIAL_FILTERS = {
  location: "",
  cuisine: "",
  rating: 0,
  priceRange: "",
  dietaryRestrictions: "",
  sortBy: "popularity",
};

export const SPECIAL_CATEGORIES = {
  NEARBY: "nearby",
  FOR_YOU: "for-you",
  EXPLORE: "explore",
  NEW: "new",
  FEATURED: "featured",
  TOP_RATED: "top-rated",
} as const;
