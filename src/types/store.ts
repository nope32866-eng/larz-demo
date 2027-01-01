export type CategorySlug =
  | "kurtis"
  | "lehengas"
  | "sarees"
  | "salwar-suits"
  | "gowns"
  | "t-shirts"
  | "tops-tunics"
  | "palazzos-bottoms"
  | "dupattas-accessories";

export interface Category {
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  image: string;
  isPlaceholder?: boolean;
}

export interface ProductColour {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  categorySlug: CategorySlug;
  price: number;
  originalPrice: number;
  discount: number;
  sizes: string[];
  colours: ProductColour[];
  fabric: string;
  description: string;
  careInstructions: string;
  stockStatus: "In Stock" | "Low Stock" | "Out of Stock";
  rating: number;
  reviewCount: number;
  isNew: boolean;
  isBestSeller: boolean;
  images: string[];
  isPlaceholderImage?: boolean;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  originalPrice: number;
  size: string;
  colour: string;
  quantity: number;
}

export interface Address {
  fullName: string;
  phone: string;
  email: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
}

export type DeliveryOption = "standard" | "express";
export type PaymentMethod = "upi" | "card" | "cod";

export type OrderStatus =
  | "Order Placed"
  | "Confirmed"
  | "Packed"
  | "Shipped"
  | "Out for Delivery"
  | "Delivered";

export interface Order {
  id: string;
  createdAt: string;
  userEmail: string;
  items: CartItem[];
  address: Address;
  deliveryOption: DeliveryOption;
  paymentMethod: PaymentMethod;
  subtotal: number;
  discountAmount: number;
  couponCode?: string;
  shippingFee: number;
  total: number;
  status: OrderStatus;
  estimatedDelivery: string;
}

export interface DemoUser {
  name: string;
  email: string;
  phone?: string;
}
