export type ProductCategory = "suits" | "traditional" | "casual";

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  category: ProductCategory;
  sizes: string[];
  images: string[];
  featured?: boolean;
  limitedSlots?: boolean;
}

export interface CartLine {
  id: string;
  slug: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  size: string;
}

export type OrderStatus = "processing" | "tailoring" | "quality" | "shipped" | "delivered";

export interface Order {
  id: string;
  date: string;
  total: number;
  status: OrderStatus;
  items: { name: string; qty: number }[];
}

export interface SavedMeasurements {
  chest: string;
  waist: string;
  hips: string;
  inseam: string;
  sleeve: string;
  neck: string;
  notes?: string;
}
