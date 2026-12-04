export interface ProductDetailType {
  brand: string;
  title: string;
  rating: number;
  description: string;
  category: string;
  discountPercentage?: number;
  stock: number;
  images: string[];
  thumbnail?: string;
  price: number;
}
