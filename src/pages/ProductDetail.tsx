import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, ShoppingBag, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = products.find(p => p.id === id);
  
  const [selectedSize, setSelectedSize] = useState('');
  const [activeImage, setActiveImage] = useState(0);
  const [isAdding, setIsAdding] = useState(false);

  if (!product) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-xl font-black italic">PRODUCT NOT FOUND</p>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    setIsAdding(true);
    addToCart(product, selectedSize);
    setTimeout(() => setIsAdding(false), 1000);
  };

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-xs font-black uppercase tracking-widest text-brand-white/50 hover:text-brand-accent transition-colors mb-12"
      >
        <ChevronLeft size={16} />
        <span>Back to Collection</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        {/* Gallery */}
        <div className="space-y-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="aspect-[3/4] bg-brand-muted overflow-hidden relative"
          >
            <img 
              src={product.image} 
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {product.isLimited && (
              <span className="absolute top-6 left-6 bg-brand-white text-brand-black text-xs font-black uppercase px-4 py-2 tracking-tighter">
                Limited Edition
              </span>
            )}
          </motion.div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((_, i) => (
              <div key={i} className="aspect-square bg-brand-muted opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
                <img src={product.image} className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="mb-12">
            <p className="text-brand-accent font-black uppercase tracking-[0.3em] text-[10px] mb-4">
              {product.category}
            </p>
            <h1 className="text-4xl md:text-6xl italic leading-none mb-6">{product.name}</h1>
            <div className="flex items-end space-x-4">
              <span className="text-3xl font-black">${product.price}</span>
              {product.originalPrice && (
                <span className="text-xl text-brand-white/30 line-through font-bold mb-1">${product.originalPrice}</span>
              )}
            </div>
          </div>

          <div className="space-y-12">
            {/* Size Selector */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-xs font-black uppercase tracking-widest">Select Size</h4>
                <button className="text-[10px] font-bold uppercase tracking-widest text-brand-white/50 hover:text-brand-white underline underline-offset-4">Size Guide</button>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 text-xs font-black uppercase transition-all border ${
                      selectedSize === size 
                        ? 'bg-brand-white text-brand-black border-brand-white' 
                        : 'border-white/10 text-brand-white/50 hover:border-white/30'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4">
              <button 
                onClick={handleAddToCart}
                disabled={isAdding}
                className={`w-full py-5 font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center space-x-3 ${
                  isAdding ? 'bg-brand-accent text-brand-black' : 'bg-brand-white text-brand-black hover:bg-brand-accent'
                }`}
              >
                <ShoppingBag size={20} />
                <span>{isAdding ? 'Added to Identity' : 'Own the Look'}</span>
              </button>
              <p className="text-center text-[10px] font-black uppercase tracking-widest text-brand-white/30">
                Identity verified. Secure checkout.
              </p>
            </div>

            {/* Details */}
            <div className="space-y-6 pt-12 border-t border-white/10">
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest mb-4">Description</h4>
                <p className="text-sm text-brand-white/60 leading-relaxed">{product.description}</p>
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest mb-4">Material & Care</h4>
                <ul className="grid grid-cols-2 gap-y-2">
                  {product.details.map((detail, i) => (
                    <li key={i} className="text-[10px] font-bold uppercase tracking-widest text-brand-white/40 flex items-center space-x-2">
                      <div className="w-1 h-1 bg-brand-accent rounded-full" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="flex flex-col items-center text-center space-y-2">
                <Truck size={20} className="text-brand-white/30" />
                <span className="text-[8px] font-black uppercase tracking-widest text-brand-white/50">Global Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2">
                <RefreshCcw size={20} className="text-brand-white/30" />
                <span className="text-[8px] font-black uppercase tracking-widest text-brand-white/50">30-Day Returns</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2">
                <ShieldCheck size={20} className="text-brand-white/30" />
                <span className="text-[8px] font-black uppercase tracking-widest text-brand-white/50">Secure Payment</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      {relatedProducts.length > 0 && (
        <div className="mt-32">
          <h2 className="text-3xl italic mb-12">Complete The Look</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
