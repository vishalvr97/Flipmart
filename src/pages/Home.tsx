import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import CategoryBar from '../components/CategoryBar';
import { motion } from 'motion/react';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  const searchQuery = searchParams.get('search');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let url = '/api/products';
        const params = new URLSearchParams();
        if (selectedCategory) params.append('category', selectedCategory.toString());
        if (searchQuery) params.append('search', searchQuery);
        
        if (params.toString()) url += `?${params.toString()}`;
        
        const res = await fetch(url);
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-gray-100 pb-12">
      <CategoryBar 
        selectedCategory={selectedCategory} 
        onSelectCategory={setSelectedCategory} 
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Banner Section */}
        {!searchQuery && !selectedCategory && (
          <div className="mb-8 rounded-sm overflow-hidden shadow-sm">
            <img 
              src="https://picsum.photos/seed/banner/1200/300" 
              alt="Sale Banner" 
              className="w-full h-[300px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        )}

        <div className="bg-white p-6 rounded-sm shadow-sm">
          <div className="flex items-center justify-between mb-6 border-bottom pb-4">
            <h2 className="text-xl font-bold text-gray-900">
              {searchQuery ? `Search results for "${searchQuery}"` : selectedCategory ? 'Category Products' : 'Top Deals for You'}
            </h2>
            <button className="bg-[#2874f0] text-white px-4 py-2 rounded-sm text-sm font-bold hover:bg-[#1260e0]">
              VIEW ALL
            </button>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="animate-pulse bg-gray-100 h-64 rounded-sm"></div>
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {products.map((product) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
