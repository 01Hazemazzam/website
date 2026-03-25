import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

export const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        {/* Info */}
        <div>
          <h1 className="text-6xl md:text-8xl italic mb-12 leading-none">Connect <br /> With Us</h1>
          <p className="text-brand-white/50 uppercase font-bold tracking-widest text-sm mb-16 max-w-md">
            Have a question about a drop or your order? Our team is available 24/7 to verify your identity.
          </p>

          <div className="space-y-12">
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-brand-muted flex items-center justify-center text-brand-accent">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest mb-2">Email</h4>
                <p className="text-sm font-bold text-brand-white/70">IDENTITY@NARKO.COM</p>
              </div>
            </div>
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-brand-muted flex items-center justify-center text-brand-accent">
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest mb-2">Flagship</h4>
                <p className="text-sm font-bold text-brand-white/70">VOID DISTRICT, TOKYO, JP</p>
              </div>
            </div>
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-brand-muted flex items-center justify-center text-brand-accent">
                <Phone size={20} />
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest mb-2">Support</h4>
                <p className="text-sm font-bold text-brand-white/70">+81 (0) 3-1234-5678</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-brand-muted p-8 md:p-12 border border-white/5">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-brand-white/30">Your Name</label>
              <input 
                required
                type="text" 
                className="w-full bg-transparent border-b border-white/10 py-4 text-sm font-bold focus:outline-none focus:border-brand-accent transition-colors uppercase tracking-widest"
                placeholder="NAME"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-brand-white/30">Email Address</label>
              <input 
                required
                type="email" 
                className="w-full bg-transparent border-b border-white/10 py-4 text-sm font-bold focus:outline-none focus:border-brand-accent transition-colors uppercase tracking-widest"
                placeholder="EMAIL"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-brand-white/30">Message</label>
              <textarea 
                required
                rows={4}
                className="w-full bg-transparent border-b border-white/10 py-4 text-sm font-bold focus:outline-none focus:border-brand-accent transition-colors uppercase tracking-widest resize-none"
                placeholder="HOW CAN WE HELP?"
              />
            </div>
            
            <button 
              type="submit" 
              className={`w-full py-5 font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center space-x-3 ${
                isSubmitted ? 'bg-brand-accent text-brand-black' : 'bg-brand-white text-brand-black hover:bg-brand-accent'
              }`}
            >
              <Send size={18} />
              <span>{isSubmitted ? 'Message Sent' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
