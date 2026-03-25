import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Youtube, ArrowUpRight } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-muted pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
        {/* Brand */}
        <div className="space-y-6">
          <Link to="/" className="text-3xl font-black tracking-tighter italic">
            NARKO
          </Link>
          <p className="text-brand-white/50 text-sm leading-relaxed max-w-xs">
            Defining identity through minimalist luxury and streetwear rebellion. 
            Join the movement.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-accent hover:text-brand-black hover:border-brand-accent transition-all">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-accent hover:text-brand-black hover:border-brand-accent transition-all">
              <Twitter size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-accent hover:text-brand-black hover:border-brand-accent transition-all">
              <Youtube size={18} />
            </a>
          </div>
        </div>

        {/* Shop */}
        <div>
          <h4 className="text-xs font-black uppercase tracking-[0.3em] text-brand-accent mb-8">Collections</h4>
          <ul className="space-y-4">
            <li><Link to="/lookbook" className="text-sm font-bold uppercase tracking-widest hover:text-brand-accent transition-colors">Lookbook</Link></li>
            <li><Link to="/shop?cat=hoodies" className="text-sm font-bold uppercase tracking-widest hover:text-brand-accent transition-colors">Hoodies</Link></li>
            <li><Link to="/shop?cat=t-shirts" className="text-sm font-bold uppercase tracking-widest hover:text-brand-accent transition-colors">T-Shirts</Link></li>
            <li><Link to="/shop?cat=pants" className="text-sm font-bold uppercase tracking-widest hover:text-brand-accent transition-colors">Pants</Link></li>
            <li><Link to="/shop?cat=accessories" className="text-sm font-bold uppercase tracking-widest hover:text-brand-accent transition-colors">Accessories</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-xs font-black uppercase tracking-[0.3em] text-brand-accent mb-8">Support</h4>
          <ul className="space-y-4">
            <li><Link to="/contact" className="text-sm font-bold uppercase tracking-widest hover:text-brand-accent transition-colors">Contact Us</Link></li>
            <li><a href="#" className="text-sm font-bold uppercase tracking-widest hover:text-brand-accent transition-colors">Shipping Info</a></li>
            <li><a href="#" className="text-sm font-bold uppercase tracking-widest hover:text-brand-accent transition-colors">Returns & Exchanges</a></li>
            <li><a href="#" className="text-sm font-bold uppercase tracking-widest hover:text-brand-accent transition-colors">Size Guide</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-xs font-black uppercase tracking-[0.3em] text-brand-accent mb-8">Newsletter</h4>
          <p className="text-sm text-brand-white/50 mb-6">Join the inner circle for early access to drops.</p>
          <form className="relative">
            <input 
              type="email" 
              placeholder="EMAIL ADDRESS" 
              className="w-full bg-transparent border-b border-white/20 py-3 text-sm font-bold focus:outline-none focus:border-brand-accent transition-colors uppercase tracking-widest"
            />
            <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 text-brand-accent hover:translate-x-1 transition-transform">
              <ArrowUpRight size={20} />
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-white/30">
        <p>© 2026 NARKO IDENTITY. ALL RIGHTS RESERVED.</p>
        <div className="flex space-x-8">
          <a href="#" className="hover:text-brand-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-brand-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};
