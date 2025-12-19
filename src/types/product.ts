export interface Brand {
  id: string;
  name: string;
  logoLight: string;
  logoDark: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  salePrice?: number;
  images: string[];
  description: string;
  category: string;
  featured: boolean;
  inStock: boolean;
  brand: Brand;
}
