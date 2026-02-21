import { useState, useEffect } from 'react';
import { Category } from '../types';

interface CategoryBarProps {
  onSelectCategory: (id: number | null) => void;
  selectedCategory: number | null;
}

export default function CategoryBar({ onSelectCategory, selectedCategory }: CategoryBarProps) {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    fetch('/api/categories')
      .then(res => res.json())
      .then(setCategories);
  }, []);

  return (
    <div className="bg-white shadow-sm mb-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4 overflow-x-auto no-scrollbar gap-8">
          <button
            onClick={() => onSelectCategory(null)}
            className={`flex flex-col items-center gap-2 min-w-[80px] group transition-all ${
              selectedCategory === null ? 'text-[#2874f0]' : 'text-gray-700'
            }`}
          >
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden border-2 border-transparent group-hover:border-[#2874f0]">
              <span className="text-xs font-bold">ALL</span>
            </div>
            <span className="text-sm font-semibold">All Products</span>
          </button>
          
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`flex flex-col items-center gap-2 min-w-[80px] group transition-all ${
                selectedCategory === category.id ? 'text-[#2874f0]' : 'text-gray-700'
              }`}
            >
              <div className="w-16 h-16 rounded-full bg-gray-100 overflow-hidden border-2 border-transparent group-hover:border-[#2874f0]">
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-sm font-semibold whitespace-nowrap">{category.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
