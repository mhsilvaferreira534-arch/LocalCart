
import type { AnalyzeProductReviewsOutput } from "@/ai/flows/analyze-product-reviews";

export type Seller = {
  id: string;
  name: string;
  rating: number; // 1-5
  reviewCount: number;
  avatarUrl?: string;
};

export type Product = {
  id:string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  imageUrlId: string;
  imageUrl?: string;
  category: 'Office' | 'Accessories' | 'Electronics' | 'Home' | 'Bakery' | 'Food' | 'Apparel' | 'Other';
  reviews: Review[];
  seller: Seller;
  userId?: string;
  stock: number;
  region: string;
  tags: string[];
};

export type Review = {
  id: string;
  author: string;
  rating: number; // 1-5
  text: string;
  date: string;
  avatarUrl?: string;
};

export type CartItem = {
  id: string;
  name:string;
  price: number;
  imageUrlId: string;
  imageUrl?: string;
  quantity: number;
  sellerId?: string;
};

export type Order = {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  total: number;
  buyer: {
    id: 'local-user',
    name: `User`,
    email: `user@example.com`,
  }
};

export type ProductAnalysis = AnalyzeProductReviewsOutput & {
  productName: string;
};

export type UserProfile = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  registrationDate: string;
  region?: string;
  avatarUrl?: string;
};

export type Address = {
  id?: string;
  type: 'Home' | 'Work' | 'Other';
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
};

export type Subscription = {
  id: string;
  plan: 'basic' | 'premium';
  status: 'active' | 'expired' | 'canceled';
  startDate: string;
  renewalDate: string;
  paymentMethod?: 'pix' | 'card';
};

    
