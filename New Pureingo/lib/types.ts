export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  unit: string;
  description: string;
  image: string;
  images?: string[];
  inStock: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  productCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
