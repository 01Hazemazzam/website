import React from 'react';
import { motion } from 'motion/react';

export const About = () => {
  return (
    <div className="pt-32 pb-24">
      {/* Hero */}
      <section className="px-6 max-w-7xl mx-auto mb-32">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-9xl font-black italic tracking-tighter leading-[0.8] mb-12"
        >
          NARKO IS NOT <br />
          JUST CLOTHING, <br />
          <span className="text-brand-accent italic">IT'S IDENTITY.</span>
        </motion.h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <p className="text-xl text-brand-white/70 leading-relaxed">
            Founded in 2026, NARKO was born from the need to escape the generic. We believe that what you wear is the most immediate form of self-expression. Our pieces are designed for the rebels, the thinkers, and those who refuse to be categorized.
          </p>
          <div className="aspect-video bg-brand-muted overflow-hidden grayscale">
            <img 
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000&auto=format&fit=crop" 
              alt="Fashion Story" 
              className="w-full h-full object-cover opacity-50"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-brand-muted py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="space-y-6">
            <span className="text-brand-accent font-black italic text-4xl">01</span>
            <h3 className="text-2xl font-black uppercase tracking-tighter">Radical Minimalism</h3>
            <p className="text-sm text-brand-white/50 leading-relaxed uppercase font-bold tracking-widest">
              We strip away the noise to focus on silhouette, texture, and intent. Every stitch has a purpose.
            </p>
          </div>
          <div className="space-y-6">
            <span className="text-brand-accent font-black italic text-4xl">02</span>
            <h3 className="text-2xl font-black uppercase tracking-tighter">Ethical Luxury</h3>
            <p className="text-sm text-brand-white/50 leading-relaxed uppercase font-bold tracking-widest">
              Premium quality doesn't have to come at a cost to the planet. We use organic and recycled materials wherever possible.
            </p>
          </div>
          <div className="space-y-6">
            <span className="text-brand-accent font-black italic text-4xl">03</span>
            <h3 className="text-2xl font-black uppercase tracking-tighter">The Collective</h3>
            <p className="text-sm text-brand-white/50 leading-relaxed uppercase font-bold tracking-widest">
              NARKO is a global community of individuals who define their own reality. You are not a customer; you are a member.
            </p>
          </div>
        </div>
      </section>

      {/* Statement */}
      <section className="py-32 px-6 text-center max-w-4xl mx-auto">
        <p className="text-3xl md:text-5xl font-black italic leading-tight">
          "WE DON'T SELL CLOTHES. WE SELL THE COURAGE TO BE YOURSELF IN A WORLD THAT WANTS YOU TO BE SOMEONE ELSE."
        </p>
        <div className="mt-12 w-24 h-1 bg-brand-accent mx-auto" />
      </section>
    </div>
  );
};
