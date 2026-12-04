export interface ProductRespose {
  products: any;
  title: string;
  images:string[]
  description: string;
  price: number;
  id?: number;
  discountPercentage:GLfloat; 
  category: string
  thumbnail?: string;
  rating?: number;
  stock?: number;
  tags?: string[];
  brand?: string;
  sku?: string;
  weight?: number;
  dimensions?: Dimensions;
  warrantyInformation?: string;
  shippingInformation?: string;
  availabilityStatus?: string;
  reviews?: Review[];
  returnPolicy?: string;
  minimumOrderQuantity?: number;
  meta?: ProductMeta;
  total?: number;
  skip?: number;
  limit?: number;
}

export interface CategoryProduct {
  id: number;
  title: string;
  price: number;
  thumbnail: string;

  // NEW
  category?: string;
  rating?: number;
  stock?: number;
  brand?: string;
  discountPercentage?: number;
}


export interface Dimensions {
  width: number;
  height: number;
  depth: number;
}

export interface Review {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface ProductMeta {
  createdAt: string;
  updatedAt: string;
  barcode: string;
  qrCode: string;
}