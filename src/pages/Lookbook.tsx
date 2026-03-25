import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Plus, X, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Look, Hotspot } from '../data/lookbook';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

export const Lookbook = () => {
  const [activeLook, setActiveLook] = useState<string | null>(null);
  const [selectedHotspot, setSelectedHotspot] = useState<{lookId: string, hotspot: Hotspot} | null>(null);
  const { addToCart } = useCart();

  const handleAddToCart = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      // For lookbook, we'll default to the first size or 'M' for simplicity in this interactive view
      const size = product.sizes[0] || 'M';
      addToCart(product, size);
      setSelectedHotspot(null);
    }
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="mb-24 text-center max-w-3xl mx-auto">
        <h1 className="text-6xl md:text-9xl font-black italic tracking-tighter leading-[0.8] mb-8">
          THE <br /> <span className="text-brand-accent">LOOKBOOK</span>
        </h1>
        <p className="text-brand-white/50 uppercase font-bold tracking-[0.3em] text-sm">
          Curated identities. Shop the aesthetic.
        </p>
      </div>

      <div className="space-y-32">
        {import('../data/lookbook').then(m => m.looks).then(looks => looks.map((look: Look, index: number) => (
          <motion.div 
            key={look.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}
          >
            {/* Interactive Image Container */}
            <div className="relative w-full lg:w-2/3 aspect-[3/4] bg-brand-muted overflow-hidden group">
              <img 
                src={look.image} 
                alt={look.title} 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              
              {/* Hotspots */}
              {look.hotspots.map((hs, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedHotspot({ lookId: look.id, hotspot: hs })}
                  style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                  className="absolute w-8 h-8 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center group/hs"
                >
                  <span className="absolute inset-0 bg-brand-accent rounded-full animate-ping opacity-75" />
                  <span className="relative w-3 h-3 bg-brand-accent rounded-full border-2 border-brand-black group-hover/hs:scale-150 transition-transform" />
                </button>
              ))}

              {/* Hotspot Detail Popup */}
              <AnimatePresence>
                {selectedHotspot?.lookId === look.id && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                    style={{ 
                      left: `${selectedHotspot.hotspot.x}%`, 
                      top: `${selectedHotspot.hotspot.y}%` 
                    }}
                    className="absolute z-20 -translate-x-1/2 mt-6 w-64 bg-brand-black border border-white/10 p-4 shadow-2xl"
                  >
                    <button 
                      onClick={() => setSelectedHotspot(null)}
                      className="absolute top-2 right-2 text-brand-white/30 hover:text-brand-white"
                    >
                      <X size={14} />
                    </button>
                    
                    {(() => {
                      const product = products.find(p => p.id === selectedHotspot.hotspot.productId);
                      if (!product) return null;
                      return (
                        <div className="space-y-4">
                          <div className="aspect-square bg-brand-muted overflow-hidden">
                            <img src={product.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                          <div>
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-brand-accent mb-1">{product.category}</h4>
                            <h3 className="text-xs font-black uppercase tracking-widest">{product.name}</h3>
                            <p className="text-sm font-black mt-1">${product.price}</p>
                          </div>
                          <div className="flex gap-2">
                            <Link 
                              to={`/product/${product.id}`}
                              className="flex-1 py-2 border border-white/10 text-[10px] font-black uppercase tracking-widest text-center hover:bg-white hover:text-brand-black transition-colors"
                            >
                              Details
                            </Link>
                            <button 
                              onClick={() => handleAddToCart(product.id)}
                              className="flex-1 py-2 bg-brand-accent text-brand-black text-[10px] font-black uppercase tracking-widest hover:bg-brand-white transition-colors"
                            >
                              Add to Cart
                            </button>
                          </div>
                        </div>
                      );
                    })()}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Look Info */}
            <div className="w-full lg:w-1/3 space-y-8">
              <div className="space-y-4">
                <span className="text-brand-accent font-black uppercase tracking-[0.4em] text-[10px]">Look {index + 1}</span>
                <h2 className="text-4xl md:text-6xl italic leading-none">{look.title}</h2>
                <p className="text-brand-white/50 text-sm leading-relaxed uppercase font-bold tracking-widest">
                  {look.theme}
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-brand-white/30">Items in this look</h4>
                <div className="space-y-2">
                  {look.hotspots.map((hs, i) => {
                    const p = products.find(prod => prod.id === hs.productId);
                    return p ? (
                      <Link 
                        key={i} 
                        to={`/product/${p.id}`}
                        className="flex items-center justify-between p-4 bg-brand-muted border border-white/5 hover:border-brand-accent transition-colors group"
                      >
                        <span className="text-xs font-black uppercase tracking-widest group-hover:text-brand-accent transition-colors">{p.name}</span>
                        <ArrowRight size={14} className="text-brand-white/20 group-hover:text-brand-accent group-hover:translate-x-1 transition-all" />
                      </Link>
                    ) : null;
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )))}
      </div>

      {/* Aspiration Section */}
      <section className="mt-48 py-32 border-t border-white/5 text-center">
        <h2 className="text-4xl md:text-7xl italic mb-12">Your Identity, <br /> Your Rules.</h2>
        <p className="text-brand-white/50 uppercase font-bold tracking-[0.2em] text-sm mb-16 max-w-2xl mx-auto">
          NARKO is more than a brand. It's a collective of individuals who refuse to be defined by others. Tag us @NARKO_IDENTITY to be featured in the next archive.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="aspect-square bg-brand-muted overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
              <img 
                src={`https://images.unsplash.com/photo-${i === 1 ? '1515886657613-9f3515b0c78f' : i === 2 ? '1539109136881-3be0616acf4b' : i === 3 ? '1529139572177-393fbf05551c' : '1483985988355-763728e1935b'}?q=80&w=1000&auto=format&fit=crop`} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
