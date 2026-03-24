export interface CardDesign {
  id: string;
  name: string;
  slug: string;
  description: string;
  theme: Theme;
  religion: Religion;
  cardType: CardType;
  basePrice: number;
  images: {
    front: string;
    back: string;
    thumbnail: string;
  };
  colors: string[];
  tags: string[];
  isNew: boolean;
  isPopular: boolean;
  freeDemoAvailable: boolean;
  rating: number;
  reviewCount: number;
}

export type Theme =
  | "Traditional Hindu"
  | "Muslim"
  | "Sikh"
  | "Christian"
  | "Modern Minimal"
  | "Floral"
  | "Royal"
  | "Destination";

export type Religion =
  | "Hindu"
  | "Muslim"
  | "Sikh"
  | "Christian"
  | "Interfaith"
  | "All";

export type CardType =
  | "Digital + Printed"
  | "Only Printed"
  | "Premium Handmade";

export interface CartItem {
  design: CardDesign;
  quantity: number;
  customization: CardCustomization;
}

export interface CardCustomization {
  groomName: string;
  brideName: string;
  weddingDate: string;
  venue: string;
  groomParents: string;
  brideParents: string;
  additionalText: string;
}

export interface DemoRequest {
  designId: string;
  groomName: string;
  brideName: string;
  weddingDate: string;
  venue: string;
  groomParents: string;
  brideParents: string;
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface PriceBreakdown {
  basePrice: number;
  quantity: number;
  subtotal: number;
  shipping: number;
  total: number;
}

export type SortOption = "price-asc" | "price-desc" | "popular" | "newest";

export interface FilterState {
  priceRange: [number, number];
  cardTypes: CardType[];
  themes: Theme[];
  religions: Religion[];
  quantity: number | null;
}
