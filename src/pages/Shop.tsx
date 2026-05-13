import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, X, SlidersHorizontal, Search } from 'lucide-react';
import { ProductService } from '../services/ProductService';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import { cn } from '../lib/utils';

const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const activeCategory = searchParams.get('category') || 'All';
  const activeBrand = searchParams.get('brand') || 'All';

  const categories = ["All", "Men", "Women", "Unisex", "Luxury Collection", "New Arrivals"];
  const brands = ["All", "Ray-Ban", "Gucci", "Prada", "Dior", "Versace", "Armani", "Oakley", "Cartier", "Tom Ford"];

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const all = await ProductService.getAll();
      setProducts(all);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let filtered = [...products];

    if (activeCategory !== 'All') {
      filtered = filtered.filter(p => p.category === activeCategory);
    }
    if (activeBrand !== 'All') {
      filtered = filtered.filter(p => p.brand === activeBrand);
    }
    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [products, activeCategory, activeBrand, searchQuery]);

  const handleCategoryChange = (cat: string) => {
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  const handleBrandChange = (brand: string) => {
    if (brand === 'All') {
      searchParams.delete('brand');
    } else {
      searchParams.set('brand', brand);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="min-h-screen bg-black pt-10">
      {/* Header */}
      <div className="px-6 md:px-12 mb-12">
        <div className="max-w-7xl mx-auto flex flex-col md:row items-center justify-between gap-8 border-b border-white/10 pb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif mb-2 uppercase tracking-wide">The Boutique</h1>
            <p className="text-gray-500 text-sm">Showing {filteredProducts.length} unique pieces</p>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="text" 
                placeholder="Search brands or styles..."
                className="w-full bg-white/5 border border-white/10 pl-10 pr-4 py-2 text-sm focus:border-gold transition-colors"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button 
              onClick={() => setShowFilters(true)}
              className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 text-sm uppercase tracking-widest hover:border-gold transition-colors"
            >
              <Filter size={16} />
              Filters
            </button>
          </div>
        </div>
      </div>

      <div className="px-6 md:px-12 pb-24">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="h-64 flex flex-col items-center justify-center space-y-4">
              <div className="w-12 h-12 border-2 border-gold border-t-transparent rounded-full animate-spin"></div>
              <p className="text-gold animate-pulse uppercase tracking-[0.3em] text-[10px]">Curating products...</p>
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="h-96 flex flex-col items-center justify-center text-center">
              <h3 className="text-2xl font-serif mb-4">No pieces found</h3>
              <p className="text-gray-400 mb-8 max-w-sm">We couldn't find any eyewear matching your current selection. Try broadening your criteria.</p>
              <button 
                onClick={() => setSearchParams({})}
                className="text-gold border-b border-gold pb-1 uppercase tracking-widest text-xs"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Filter Sidebar Overlay */}
      <AnimatePresence>
        {showFilters && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFilters(false)}
              className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-premium-black z-[60] p-8 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-12 border-b border-white/10 pb-6">
                <div className="flex items-center gap-3">
                  <SlidersHorizontal size={20} className="text-gold" />
                  <h2 className="text-2xl font-serif uppercase tracking-widest">Filter By</h2>
                </div>
                <button onClick={() => setShowFilters(false)} className="p-2 hover:text-gold transition-colors">
                  <X size={24} />
                </button>
              </div>

              {/* Category Filter */}
              <div className="mb-12">
                <h3 className="text-xs uppercase tracking-widest text-gray-500 mb-6 font-semibold">Category</h3>
                <div className="flex flex-wrap gap-3">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => handleCategoryChange(cat)}
                      className={cn(
                        "px-4 py-2 text-xs uppercase tracking-widest transition-all duration-300",
                        activeCategory === cat 
                          ? "bg-gold text-black font-bold" 
                          : "bg-white/5 border border-white/10 text-gray-400 hover:border-white/30"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Brand Filter */}
              <div className="mb-12">
                <h3 className="text-xs uppercase tracking-widest text-gray-500 mb-6 font-semibold">Luxury Brands</h3>
                <div className="grid grid-cols-2 gap-3">
                  {brands.map(brand => (
                    <button
                      key={brand}
                      onClick={() => handleBrandChange(brand)}
                      className={cn(
                        "flex items-center justify-center p-3 text-xs uppercase tracking-widest transition-all duration-300 border",
                        activeBrand === brand 
                          ? "border-gold text-gold bg-gold/5 font-bold" 
                          : "border-white/10 bg-white/5 text-gray-400 hover:border-white/30"
                      )}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-white/10">
                <button 
                  onClick={() => setShowFilters(false)}
                  className="w-full btn-gold py-4 uppercase tracking-[0.2em] text-xs"
                >
                  Apply Filters
                </button>
                <button 
                  onClick={() => {
                    setSearchParams({});
                    setShowFilters(false);
                  }}
                  className="w-full mt-4 py-4 text-xs uppercase tracking-widest text-gray-500 hover:text-white transition-colors"
                >
                  Reset all
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Shop;
