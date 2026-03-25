import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Cart = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen pt-48 pb-24 px-6 flex flex-col items-center justify-center text-center">
        <ShoppingBag size={64} className="text-brand-white/10 mb-8" />
        <h1 className="text-4xl md:text-6xl italic mb-6">Your Identity is Empty</h1>
        <p className="text-brand-white/50 uppercase font-bold tracking-widest mb-12">Start defining yourself with our latest collection.</p>
        <Link to="/shop" className="btn-primary">
          Shop Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <h1 className="text-5xl md:text-7xl italic mb-16">Your Cart <span className="text-brand-white/30 text-2xl not-italic">({totalItems})</span></h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Items List */}
        <div className="lg:col-span-2 space-y-8">
          {cart.map((item) => (
            <motion.div 
              key={`${item.id}-${item.selectedSize}`}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex items-center space-x-6 py-6 border-b border-white/5"
            >
              <Link to={`/product/${item.id}`} className="w-24 h-32 bg-brand-muted overflow-hidden flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </Link>
              
              <div className="flex-1 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-black uppercase tracking-widest mb-1">{item.name}</h3>
                  <p className="text-[10px] text-brand-white/50 font-bold uppercase tracking-widest mb-4">Size: {item.selectedSize}</p>
                  
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center border border-white/10">
                      <button 
                        onClick={() => updateQuantity(item.id, item.selectedSize, -1)}
                        className="p-2 hover:text-brand-accent transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-xs font-black">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.selectedSize, 1)}
                        className="p-2 hover:text-brand-accent transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id, item.selectedSize)}
                      className="text-brand-white/30 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-lg font-black">${item.price * item.quantity}</p>
                  <p className="text-[10px] text-brand-white/30 font-bold uppercase tracking-widest">${item.price} each</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-brand-muted p-8 border border-white/5 sticky top-32">
            <h2 className="text-xl font-black uppercase tracking-widest mb-8">Order Summary</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-sm font-bold uppercase tracking-widest text-brand-white/50">
                <span>Subtotal</span>
                <span>${totalPrice}</span>
              </div>
              <div className="flex justify-between text-sm font-bold uppercase tracking-widest text-brand-white/50">
                <span>Shipping</span>
                <span>Calculated at next step</span>
              </div>
              <div className="pt-4 border-t border-white/10 flex justify-between text-xl font-black uppercase tracking-widest">
                <span>Total</span>
                <span className="text-brand-accent">${totalPrice}</span>
              </div>
            </div>

            <button className="w-full btn-primary flex items-center justify-center space-x-3 group">
              <span>Checkout</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            
            <div className="mt-8 space-y-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-brand-white/30 text-center">Accepted Payments</p>
              <div className="flex justify-center space-x-4 opacity-30 grayscale">
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-4" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
