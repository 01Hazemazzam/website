import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Shield, Zap, Globe } from 'lucide-react';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export const Home = () => {
  const featuredProducts = products.filter(p => p.isNew || p.isLimited).slice(0, 4);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center px-6">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2000&auto=format&fit=crop" 
            alt="Hero Fashion"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-60 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-brand-black/50" />
        </div>

        <div className="relative z-10 text-center max-w-4xl">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-brand-accent font-black uppercase tracking-[0.5em] text-xs mb-6"
          >
            Spring Summer 2026
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-6xl md:text-9xl font-black italic tracking-tighter mb-8 leading-[0.8]"
          >
            DEFINE YOUR <br />
            <span className="text-brand-accent">IDENTITY</span>
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <Link to="/shop" className="btn-primary w-full sm:w-auto">
              Shop Collection
            </Link>
            <Link to="/about" className="btn-outline w-full sm:w-auto">
              Our Story
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-brand-accent to-transparent" />
        </motion.div>
      </section>

      {/* Featured Products */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-6 md:space-y-0">
          <div>
            <h2 className="text-4xl md:text-6xl italic leading-none mb-4">Featured <br /> Drops</h2>
            <p className="text-brand-white/50 uppercase font-bold tracking-widest text-xs">Limited quantities. Infinite identity.</p>
          </div>
          <Link to="/shop" className="group flex items-center space-x-2 text-sm font-black uppercase tracking-widest hover:text-brand-accent transition-colors">
            <span>View All Products</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Brand Statement */}
      <section className="bg-brand-muted py-32 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 text-[20rem] font-black italic text-white/[0.02] leading-none select-none -translate-y-1/4 translate-x-1/4">
          NARKO
        </div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-5xl md:text-7xl italic leading-none">Not Just <br /> Clothing.</h2>
            <p className="text-lg text-brand-white/70 leading-relaxed max-w-lg">
              NARKO is a manifestation of the rebellious spirit. We don't follow trends; we create armor for the modern identity. Every piece is a statement of existence in a world of noise.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div className="space-y-2">
                <Zap className="text-brand-accent" size={24} />
                <h4 className="font-black uppercase text-sm tracking-widest">Premium Quality</h4>
                <p className="text-xs text-brand-white/40 uppercase font-bold">Hand-selected fabrics.</p>
              </div>
              <div className="space-y-2">
                <Shield className="text-brand-accent" size={24} />
                <h4 className="font-black uppercase text-sm tracking-widest">Limited Drops</h4>
                <p className="text-xs text-brand-white/40 uppercase font-bold">Exclusivity guaranteed.</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square"
          >
            <img 
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000&auto=format&fit=crop" 
              alt="Brand Vibe"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover grayscale"
            />
            <div className="absolute -bottom-8 -left-8 bg-brand-accent p-8 hidden md:block">
              <p className="text-brand-black font-black italic text-2xl leading-tight">
                ESTABLISHED <br /> 2026
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Lookbook Teaser */}
      <section className="py-32 px-6 bg-brand-black border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2 relative aspect-[4/5] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
            <img 
              src="https://images.unsplash.com/photo-1529139572177-393fbf05551c?q=80&w=1000&auto=format&fit=crop" 
              alt="Lookbook Teaser" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-black/20" />
          </div>
          <div className="w-full md:w-1/2 space-y-8">
            <span className="text-brand-accent font-black uppercase tracking-[0.4em] text-[10px]">Interactive Experience</span>
            <h2 className="text-5xl md:text-7xl italic leading-none">Shop The <br /> Archive</h2>
            <p className="text-lg text-brand-white/70 leading-relaxed">
              Explore our curated looks and shop the full aesthetic directly from our editorial archive. Define your identity through our vision.
            </p>
            <Link to="/lookbook" className="btn-outline inline-flex items-center space-x-3 group">
              <span>Enter Lookbook</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="py-32 px-6 text-center max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-6xl italic mb-8">Join the Identity</h2>
        <p className="text-brand-white/50 uppercase font-bold tracking-[0.2em] text-sm mb-12">
          Subscribe for early access to limited drops and exclusive content.
        </p>
        <form className="flex flex-col sm:flex-row gap-4">
          <input 
            type="email" 
            placeholder="ENTER YOUR EMAIL" 
            className="flex-1 bg-brand-muted border border-white/10 px-6 py-4 text-sm font-bold focus:outline-none focus:border-brand-accent transition-colors uppercase tracking-widest"
          />
          <button type="submit" className="btn-primary">
            Own the Look
          </button>
        </form>
      </section>
    </div>
  );
};
