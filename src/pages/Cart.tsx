import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';
import { motion } from 'motion/react';

export default function Cart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCart = async () => {
    try {
      const res = await fetch('/api/cart');
      const data = await res.json();
      setItems(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (id: number, newQty: number) => {
    if (newQty < 1) return;
    try {
      await fetch(`/api/cart/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: newQty }),
      });
      fetchCart();
      window.dispatchEvent(new Event('cartUpdated'));
    } catch (err) {
      console.error(err);
    }
  };

  const removeItem = async (id: number) => {
    try {
      await fetch(`/api/cart/${id}`, { method: 'DELETE' });
      fetchCart();
      window.dispatchEvent(new Event('cartUpdated'));
    } catch (err) {
      console.error(err);
    }
  };

  const totalAmount = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalDiscount = totalAmount * 0.2; // Mock discount

  if (loading) return <div className="min-h-screen bg-gray-100 p-8">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {items.length === 0 ? (
          <div className="bg-white p-12 rounded-sm shadow-sm text-center">
            <div className="flex justify-center mb-6">
              <div className="w-48 h-48 bg-gray-50 rounded-full flex items-center justify-center">
                <ShoppingBag size={80} className="text-gray-300" />
              </div>
            </div>
            <h2 className="text-2xl font-bold mb-2">Your cart is empty!</h2>
            <p className="text-gray-500 mb-8">Add items to it now.</p>
            <Link 
              to="/" 
              className="inline-block bg-[#2874f0] text-white px-12 py-3 rounded-sm font-bold hover:bg-[#1260e0] transition-colors"
            >
              Shop Now
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white p-4 rounded-sm shadow-sm flex items-center justify-between border-b">
                <h2 className="text-lg font-bold">My Cart ({items.length})</h2>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-gray-500">Deliver to:</span>
                  <span className="font-bold">Mumbai - 400001</span>
                </div>
              </div>

              {items.map((item) => (
                <motion.div 
                  key={item.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white p-4 rounded-sm shadow-sm flex flex-col sm:flex-row gap-6 border-b"
                >
                  <div className="w-full sm:w-32 h-32 flex-shrink-0">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-medium text-gray-900 mb-1">{item.name}</h3>
                    <p className="text-sm text-gray-500 mb-4 line-clamp-1">{item.description}</p>
                    <div className="flex items-baseline gap-2 mb-6">
                      <span className="text-xl font-bold">₹{item.price.toLocaleString()}</span>
                      <span className="text-sm text-gray-500 line-through">₹{(item.price * 1.2).toFixed(0)}</span>
                      <span className="text-sm text-green-600 font-bold">20% Off</span>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="w-12 text-center font-bold border border-gray-300 py-1 rounded-sm">
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-gray-900 font-bold hover:text-red-500 flex items-center gap-1 uppercase text-sm"
                      >
                        <Trash2 size={16} />
                        Remove
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}

              <div className="bg-white p-4 rounded-sm shadow-sm flex justify-end sticky bottom-0 border-t">
                <Link 
                  to="/checkout"
                  className="bg-[#fb641b] text-white px-16 py-4 rounded-sm font-bold text-lg hover:bg-[#f4511e] transition-colors shadow-lg"
                >
                  PLACE ORDER
                </Link>
              </div>
            </div>

            {/* Price Details */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-sm shadow-sm sticky top-24">
                <div className="p-4 border-b">
                  <h2 className="text-gray-500 font-bold uppercase text-sm">Price Details</h2>
                </div>
                <div className="p-4 space-y-4">
                  <div className="flex justify-between">
                    <span>Price ({items.length} items)</span>
                    <span>₹{totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Discount</span>
                    <span className="text-green-600">- ₹{totalDiscount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Charges</span>
                    <span className="text-green-600">FREE</span>
                  </div>
                  <div className="flex justify-between pt-4 border-t border-dashed font-bold text-lg">
                    <span>Total Amount</span>
                    <span>₹{(totalAmount - totalDiscount).toLocaleString()}</span>
                  </div>
                  <div className="pt-4 border-t border-dashed">
                    <p className="text-green-600 font-bold text-sm">
                      You will save ₹{totalDiscount.toLocaleString()} on this order
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
