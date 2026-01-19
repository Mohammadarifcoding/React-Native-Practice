import { User } from "./user";

export interface Venue {
  id: string;
  name: string;
  address_line: string;
  area: string;
  city: string;
  latitude: number | null;
  longitude: number | null;
}

export interface Organizer {
  id: string;
  display_name: string;
  display_photo_url: string;
  bio: string;
  website_url: string;
  contact_email: string;
  contact_phone: string;
  is_verified: boolean;
}

export interface CoOrganizer {
  id: string;
  display_name: string;
  avatar: string;
  bio: string;
  website_url: string;
  contact_email: string;
  contact_phone: string;
  is_verified: boolean;
}

export interface Media {
  id: string;
  type: "image" | "video" | string;
  url: string;
  alt_text: string | null;
  sort_order: number;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
}

export interface Tag {
  id: string;
  slug: string;
  name: string;
}

export interface TicketTier {
  id: string;
  name: string;
  currency: string;
  price: string;
  original_price: string;
  quantity_total: number;
  quantity_sold: number;
  quantity_available: number;
  sales_start_at: string;
  sales_end_at: string;
  is_active: boolean;
  is_sold_out: boolean;
  is_on_sale: boolean;
}

export interface EventData {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  ticket_status: 'on_sale' | 'few_left' | 'sold_out' | 'info_only';
  visibility: 'public' | 'private';
  start_at: string;
  end_at: string;
  is_online: boolean;
  venue: Venue;
  location_area: string;
  city: string;
  organizer: Organizer;
  co_organizers: CoOrganizer[];
  is_free: boolean;
  min_age: number;
  capacity_total: number;
  external_url: string | null;
  contact_email: string;
  contact_phone: string;
  cover_image_url: string;
  media: Media[];
  categories: Category[];
  tags: Tag[];
  ticket_tiers: TicketTier[];
  is_featured: boolean;
  is_new: boolean;
  cached_min_price: string;
  published_at: string;
  created_at: string;
  updated_at: string;
}

export interface Comment {
  id: string;
  user: User;
  username: string;
  event: EventData["id"];
  event_title: EventData["title"];
  content: string;
  created_at: string;
}

export interface TicketBadge {
  text: string;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface EventCard {
  slug: string;
  cover_image_url: string;
  start_at: string;
  title: string;
  location_area: string;
  ticket_status: "on_sale" | "few_left" | "sold_out" | "info_only";
  is_free: boolean;
  cached_min_price: string;
  left: number;
}
