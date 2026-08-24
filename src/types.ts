export interface Perfume {
  id: string;
  name: string;
  subName: string;
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  category: 'oriental' | 'floral' | 'fresh' | 'woody';
  concentration: 'Extrait de Parfum' | 'Eau de Parfum';
  sizeOptions: number[]; // e.g., [50, 100] in ml
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  description: string;
  sillage: 'Intimate' | 'Moderate' | 'Strong' | 'Heavy';
  longevity: '6-8 Hours' | '8-12 Hours' | '12+ Hours';
  badge?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  review: string;
  date: string;
  verified: boolean;
}

export interface CartItem {
  perfume: Perfume;
  selectedSize: number;
  quantity: number;
}
