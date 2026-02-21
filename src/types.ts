export interface Category {
  id: number;
  name: string;
  image: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category_id: number;
  image: string;
  rating: number;
  reviews_count: number;
}

export interface CartItem extends Product {
  cart_id: number;
  quantity: number;
}
