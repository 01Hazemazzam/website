import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Product } from '../data/products';
import { ShoppingBag } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <Link to={`/product/${product.id}`} className="block overflow-hidden bg-brand-muted aspect-[3/4] relative">
        <img 
          src={product.image} 
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col space-y-2">
          {product.isNew && (
            <span className="bg-brand-accent text-brand-black text-[10px] font-black uppercase px-2 py-1 tracking-tighter">
              New Drop
            </span>
          )}
          {product.isLimited && (
            <span className="bg-brand-white text-brand-black text-[10px] font-black uppercase px-2 py-1 tracking-tighter">
              Limited
            </span>
          )}
        </div>

        {/* Quick Add Overlay */}
        <div className="absolute inset-0 bg-brand-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="btn-primary scale-90 group-hover:scale-100 transition-transform duration-300">
            View Details
          </span>
        </div>
      </Link>

      <div className="mt-6 flex justify-between items-start">
        <div>
          <h3 className="text-sm font-black uppercase tracking-widest group-hover:text-brand-accent transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-brand-white/50 uppercase font-bold mt-1 tracking-widest">
            {product.category}
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm font-black">
            ${product.price}
          </p>
          {product.originalPrice && (
            <p className="text-[10px] text-brand-white/30 line-through font-bold">
              ${product.originalPrice}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
};
