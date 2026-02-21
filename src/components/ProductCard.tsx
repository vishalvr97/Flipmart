import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product_id: product.id, quantity: 1 }),
      });
      window.dispatchEvent(new Event('cartUpdated'));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Link 
      to={`/product/${product.id}`}
      className="bg-white p-4 rounded-sm border border-transparent hover:border-gray-200 hover:shadow-lg transition-all group flex flex-col h-full"
    >
      <div className="aspect-square mb-4 overflow-hidden bg-gray-50 flex items-center justify-center">
        <img 
          src={product.image} 
          alt={product.name}
          className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-300"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="flex-1">
        <h3 className="text-sm font-medium text-gray-900 line-clamp-2 mb-1 group-hover:text-[#2874f0]">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mb-2">
          <div className="bg-green-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
            {product.rating} <Star size={10} fill="currentColor" />
          </div>
          <span className="text-xs text-gray-500 font-medium">({product.reviews_count})</span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold">₹{product.price.toLocaleString()}</span>
          <span className="text-xs text-gray-500 line-through">₹{(product.price * 1.2).toFixed(0)}</span>
          <span className="text-xs text-green-600 font-bold">20% off</span>
        </div>
      </div>
      <button 
        onClick={addToCart}
        className="mt-4 w-full bg-[#fb641b] text-white py-2 rounded-sm font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#f4511e] transition-colors"
      >
        <ShoppingCart size={16} />
        ADD TO CART
      </button>
    </Link>
  );
}
