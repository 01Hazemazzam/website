import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, X, ChevronDown } from 'lucide-react';
import { products, Product } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  const currentCategory = searchParams.get('cat') || 'all';
  const currentSort = searchParams.get('sort') || 'newest';

  const categories = ['all', 'hoodies', 't-shirts', 'pants', 'accessories'];
  const sortOptions = [
    { label: 'Newest First', value: 'newest' },
    { label: 'Price: Low to High', value: 'price-low' },
    { label: 'Price: High to Low', value: 'price-high' },
  ];

  const filteredProducts = useMemo(() => {
    let result = [...products];
    
    if (currentCategory !== 'all') {
      result = result.filter(p => p.category === currentCategory);
    }

    switch (currentSort) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      default:
        // Newest logic (mocked by ID)
        result.sort((a, b) => parseInt(b.id) - parseInt(a.id));
    }

    return result;
  }, [currentCategory, currentSort]);

  const updateFilter = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === 'all' || !value) {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    setSearchParams(newParams);
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-16">
        <h1 className="text-6xl md:text-8xl italic mb-4">The Shop</h1>
        <p className="text-brand-white/50 uppercase font-bold tracking-widest text-sm">Explore the full NARKO collection.</p>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 space-y-4 md:space-y-0 border-b border-white/10 pb-8">
        <div className="flex items-center space-x-4 overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => updateFilter('cat', cat)}
              className={`text-xs font-black uppercase tracking-[0.2em] px-4 py-2 border transition-all ${
                currentCategory === cat 
                  ? 'bg-brand-accent text-brand-black border-brand-accent' 
                  : 'border-white/10 text-brand-white/50 hover:border-white/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-6">
          <div className="relative group">
            <button className="flex items-center space-x-2 text-xs font-black uppercase tracking-[0.2em] text-brand-white/70 hover:text-brand-white transition-colors">
              <span>Sort By: {sortOptions.find(o => o.value === currentSort)?.label}</span>
              <ChevronDown size={14} />
            </button>
            <div className="absolute right-0 mt-2 w-48 bg-brand-muted border border-white/10 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20">
              {sortOptions.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => updateFilter('sort', opt.value)}
                  className="w-full text-left px-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-brand-accent hover:text-brand-black transition-colors"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </AnimatePresence>
      </div>

      {filteredProducts.length === 0 && (
        <div className="py-24 text-center">
          <p className="text-brand-white/30 uppercase font-black tracking-widest">No products found in this category.</p>
        </div>
      )}
    </div>
  );
};
