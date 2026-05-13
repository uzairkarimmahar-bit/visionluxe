import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Star, ShieldCheck, Truck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductService } from '../services/ProductService';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';

const Home: React.FC = () => {
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [luxurySelection, setLuxurySelection] = useState<Product[]>([]);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);

  useEffect(() => {
    const fetchData = async () => {
      const all = await ProductService.getAll();
      if (all.length === 0) {
        await ProductService.seedData();
        const reloaded = await ProductService.getAll();
        setNewArrivals(reloaded.filter(p => !p.isLuxury).slice(0, 4));
        setLuxurySelection(reloaded.filter(p => p.isLuxury).slice(0, 4));
      } else {
        setNewArrivals(all.filter(p => p.category === 'New Arrivals' || !p.isLuxury).slice(0, 4));
        setLuxurySelection(all.filter(p => p.isLuxury).slice(0, 4));
      }
    };
    fetchData();
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y: y1 }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1511499767390-90342f53fb9a?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background"
            className="w-full h-full object-cover opacity-60 scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/20 via-black/40 to-black"></div>
        </motion.div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gold uppercase tracking-[0.5em] text-sm mb-6 font-semibold"
          >
            The New Standard of Elegance
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-8xl font-serif mb-8 leading-tight tracking-tight"
          >
            Refining Your <br />
            <span className="text-gold-gradient italic">Perspective</span>
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col md:flex-row items-center justify-center gap-6"
          >
            <Link to="/shop" className="btn-gold px-10 py-4 text-sm uppercase tracking-widest group flex items-center gap-3">
              Explore Collection
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/shop?category=Luxury Collection" className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 px-10 py-4 text-sm uppercase tracking-widest transition-all">
              Luxury Series
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 border border-white/20 rounded-full w-6 h-10 flex justify-center py-2"
        >
          <div className="w-1 h-2 bg-gold rounded-full"></div>
        </motion.div>
      </section>

      {/* Featured Section */}
      <section className="py-24 px-6 md:px-12 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-gold uppercase tracking-widest text-xs font-semibold mb-4">Curated Style</h2>
              <h3 className="text-4xl md:text-5xl font-serif">New Season Arrivals</h3>
              <p className="mt-6 text-gray-400 leading-relaxed">
                Discover the latest masterpieces from the world's most renowned eyewear ateliers. Each piece is hand-selected for its distinctive character and technical perfection.
              </p>
            </div>
            <Link to="/shop" className="text-gold uppercase tracking-[0.2em] text-sm border-b border-gold pb-2 hover:opacity-70 transition-opacity">
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {newArrivals.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Identity / Features */}
      <section className="py-20 bg-premium-black border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center group">
              <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-black transition-all duration-500">
                <ShieldCheck size={32} />
              </div>
              <h4 className="text-lg font-serif mb-3 tracking-wide">Authenticity Guaranteed</h4>
              <p className="text-xs text-gray-400 leading-relaxed max-w-xs">
                We work directly with brands and authorized distributors to ensure every piece is 100% genuine luxury.
              </p>
            </div>
            <div className="flex flex-col items-center group">
              <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-black transition-all duration-500">
                <Truck size={32} />
              </div>
              <h4 className="text-lg font-serif mb-3 tracking-wide">Premium Global Shipping</h4>
              <p className="text-xs text-gray-400 leading-relaxed max-w-xs">
                White-glove delivery across Pakistan and worldwide, ensuring your eyewear arrives in pristine condition.
              </p>
            </div>
            <div className="flex flex-col items-center group">
              <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-black transition-all duration-500">
                <Sparkles size={32} />
              </div>
              <h4 className="text-lg font-serif mb-3 tracking-wide">Exclusive Concierge</h4>
              <p className="text-xs text-gray-400 leading-relaxed max-w-xs">
                Our AI-powered stylists and personal shoppers are available 24/7 to help you find your perfect fit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Luxury Collection Banner */}
      <section className="relative h-[600px] overflow-hidden group">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=2000" 
            alt="Luxury Collection"
            className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <h2 className="text-gold uppercase tracking-[0.4em] text-sm mb-6">Exclusivity at its finest</h2>
          <h3 className="text-5xl md:text-7xl font-serif mb-8 max-w-3xl leading-tight">The Royal Atelier <br /> Collection</h3>
          <p className="text-gray-300 max-w-xl mb-10 text-sm md:text-base leading-relaxed">
            Reserved for those who settle for nothing less than extraordinary. Rare materials, limited production, and century-old craftsmanship.
          </p>
          <Link to="/shop?category=Luxury Collection" className="bg-white text-black px-12 py-4 text-xs uppercase tracking-widest font-bold hover:bg-gold transition-colors">
            Explore The Atelier
          </Link>
        </div>
      </section>

      {/* Second Product Grid */}
      <section className="py-24 px-6 md:px-12 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <h3 className="text-3xl md:text-4xl font-serif">A Legacy of Brands</h3>
            <p className="mt-4 text-gray-500">From Milan to Paris, the collection of icons.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {luxurySelection.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
