import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Star, ShoppingCart, Zap, Shield, RotateCcw, Truck } from 'lucide-react';
import { Product } from '../types';
import { motion } from 'motion/react';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      });
  }, [id]);

  const addToCart = async () => {
    if (!product) return;
    try {
      await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product_id: product.id, quantity: 1 }),
      });
      window.dispatchEvent(new Event('cartUpdated'));
      navigate('/cart');
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="min-h-screen bg-gray-100 p-8">Loading...</div>;
  if (!product) return <div className="min-h-screen bg-gray-100 p-8">Product not found.</div>;

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-6 rounded-sm shadow-sm flex flex-col lg:flex-row gap-8">
          {/* Left: Image & Buttons */}
          <div className="lg:w-2/5 flex flex-col gap-4">
            <div className="border border-gray-200 p-4 rounded-sm aspect-square flex items-center justify-center">
              <motion.img 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex gap-3">
              <button 
                onClick={addToCart}
                className="flex-1 bg-[#ff9f00] text-white py-4 rounded-sm font-bold text-lg flex items-center justify-center gap-2 hover:bg-[#f39700] transition-colors shadow-md"
              >
                <ShoppingCart size={20} />
                ADD TO CART
              </button>
              <button 
                className="flex-1 bg-[#fb641b] text-white py-4 rounded-sm font-bold text-lg flex items-center justify-center gap-2 hover:bg-[#f4511e] transition-colors shadow-md"
              >
                <Zap size={20} />
                BUY NOW
              </button>
            </div>
          </div>

          {/* Right: Details */}
          <div className="lg:w-3/5">
            <nav className="text-xs text-gray-500 mb-4 flex gap-2">
              <Link to="/" className="hover:text-[#2874f0]">Home</Link>
              <span>{'>'}</span>
              <span className="text-gray-700">{product.name}</span>
            </nav>

            <h1 className="text-2xl font-medium text-gray-900 mb-2">{product.name}</h1>
            
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-green-600 text-white text-sm font-bold px-2 py-0.5 rounded flex items-center gap-1">
                {product.rating} <Star size={14} fill="currentColor" />
              </div>
              <span className="text-gray-500 font-bold text-sm">{product.reviews_count} Ratings & Reviews</span>
            </div>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold">₹{product.price.toLocaleString()}</span>
              <span className="text-lg text-gray-500 line-through">₹{(product.price * 1.2).toFixed(0)}</span>
              <span className="text-lg text-green-600 font-bold">20% off</span>
            </div>

            <div className="space-y-4 mb-8">
              <h3 className="font-bold text-gray-900">Available Offers</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm">
                  <Zap size={16} className="text-green-600 flex-shrink-0 mt-0.5" />
                  <span><span className="font-bold">Bank Offer</span> 10% off on SBI Credit Card, up to ₹1,500. <span className="text-[#2874f0] font-bold">T&C</span></span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Zap size={16} className="text-green-600 flex-shrink-0 mt-0.5" />
                  <span><span className="font-bold">Special Price</span> Get extra 10% off (price inclusive of cashback/coupon) <span className="text-[#2874f0] font-bold">T&C</span></span>
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-y border-gray-100 mb-8">
              <div className="flex flex-col items-center text-center gap-2">
                <RotateCcw size={24} className="text-[#2874f0]" />
                <span className="text-xs font-medium">7 Days Replacement</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Truck size={24} className="text-[#2874f0]" />
                <span className="text-xs font-medium">Free Delivery</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Shield size={24} className="text-[#2874f0]" />
                <span className="text-xs font-medium">1 Year Warranty</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Star size={24} className="text-[#2874f0]" />
                <span className="text-xs font-medium">Top Rated</span>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold">Product Description</h3>
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
              <p className="text-gray-700 leading-relaxed">
                Experience the next level of performance and style with our {product.name}. 
                Designed for those who demand excellence, this product combines cutting-edge technology 
                with premium materials to deliver an unmatched user experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
