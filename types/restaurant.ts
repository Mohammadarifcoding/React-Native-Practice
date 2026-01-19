import { User } from "@/types/user";

interface Cuisine {
  id: number;
  name: string;
  slug: string;
}

interface Amenity {
  id: string;
  name: string;
  slug: string;
  icon_url: string;
}

interface OpeningHours {
  day: string;
  opens_at: string;
  closes_at: string;
  is_closed: boolean;
}

export default interface Restaurant {
  id: number;
  name: string;
  cover_image_url: string;
  slug: string;
  cuisines: Cuisine[];
  rating: number;
  opens_at: string;
  closes_at: string;
  opening_hours: OpeningHours[];
  opening_hour: OpeningHours;
  address: string;
  location_area: string;
  phone_number: string;
  distance: string;
  priceRange: string;
  description: string;
  amenities: Amenity[];
  menu_images: string[];
  google_maps_embed_url: string;
  gallery_images: string[];
}

export interface Review {
  id: string;
  user: User;
  username: User["username"];
  rating: number;
  description: string;
  created_at: string;
  updated_at: string;
}
