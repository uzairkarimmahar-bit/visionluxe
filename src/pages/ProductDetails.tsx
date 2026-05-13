import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, ShieldCheck, Truck, RefreshCcw, ShoppingBag, Heart, Share2, ArrowLeft } from 'lucide-react';
import { ProductService } from '../services/ProductService';
import { Product } from '../types';
import { formatPKR, cn } from '../lib/utils';
import ProductCard from '../components/ProductCard';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'details' | 'reviews'>('description');

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      setLoading(true);
      const data = await ProductService.getById(id);
      setProduct(data);
      if (data) {
        const related = await ProductService.getByCategory(data.category);
        setRelatedProducts(related.filter(p => p.id !== data.id).slice(0, 4));
      }
      setLoading(false);
      window.scrollTo(0, 0);
    };
    fetchProduct();
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-12 h-12 border-2 border-gold border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  if (!product) return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center">
      <h2 className="text-3xl font-serif mb-4">Piece not found</h2>
      <Link to="/shop" className="text-gold border-b border-gold pb-1 uppercase tracking-widest text-xs flex items-center gap-2">
        <ArrowLeft size={14} /> Back to Boutique
      </Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-black pb-24">
      {/* Breadcrumbs */}
      <div className="px-6 md:px-12 py-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-gray-500">
          <Link to="/" className="hover:text-gold">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-gold">Shop</Link>
          <span>/</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-gold">{product.category}</Link>
          <span>/</span>
          <span className="text-white">{product.name}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Gallery */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-square bg-premium-gray overflow-hidden"
            >
              <img 
                src={product.mainImage} 
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {[product.mainImage, product.caseImage, ...(product.images || [])].map((img, idx) => (
                <div key={idx} className="aspect-square bg-premium-gray overflow-hidden cursor-pointer hover:opacity-80 transition-opacity">
                  <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <div className="mb-8 pb-8 border-b border-white/10">
              <p className="text-sm uppercase tracking-[0.3em] text-gold mb-3">{product.brand}</p>
              <h1 className="text-4xl md:text-5xl font-serif mb-4 leading-tight">{product.name}</h1>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className={cn("fill-current", i < Math.floor(product.rating) ? "text-gold" : "text-gray-600")} />
                  ))}
                </div>
                <span className="text-xs text-gray-500 uppercase tracking-widest">{product.reviewCount} customer reviews</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-3xl text-white font-medium">{formatPKR(product.price)}</span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-500 line-through">{formatPKR(product.originalPrice)}</span>
                )}
              </div>
            </div>

            {/* Description Hook */}
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Selection */}
            <div className="mb-10 space-y-8">
              <div className="flex items-center gap-8">
                <div className="flex items-center border border-white/20">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 flex items-center justify-center hover:bg-white/10 transition-colors"
                  >
                    -
                  </button>
                  <span className="w-12 h-12 flex items-center justify-center font-bold">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 flex items-center justify-center hover:bg-white/10 transition-colors"
                  >
                    +
                  </button>
                </div>
                <button className="flex-1 btn-gold py-4 uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3 active:scale-95">
                  <ShoppingBag size={18} />
                  Add to Cart
                </button>
              </div>

              <div className="flex items-center gap-6">
                <button className="flex items-center gap-2 text-[10px] uppercase tracking-widest hover:text-gold transition-colors">
                  <Heart size={16} /> Add to Wishlist
                </button>
                <button className="flex items-center gap-2 text-[10px] uppercase tracking-widest hover:text-gold transition-colors">
                  <Share2 size={16} /> Share Piece
                </button>
              </div>
            </div>

            {/* Assurance */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-white/10">
              <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3">
                <Truck size={20} className="text-gold" />
                <p className="text-[10px] uppercase tracking-widest text-white leading-tight">Express <br /> Shipping</p>
              </div>
              <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3">
                <ShieldCheck size={20} className="text-gold" />
                <p className="text-[10px] uppercase tracking-widest text-white leading-tight">Authenticity <br /> Guaranteed</p>
              </div>
              <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3">
                <RefreshCcw size={20} className="text-gold" />
                <p className="text-[10px] uppercase tracking-widest text-white leading-tight">14 Days <br /> Return</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-24">
          <div className="flex items-center justify-center border-b border-white/10 mb-10">
            {(['description', 'details', 'reviews'] as const).map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-8 py-4 text-[10px] uppercase tracking-[0.3em] font-bold transition-all relative",
                  activeTab === tab ? "text-gold" : "text-gray-500 hover:text-white"
                )}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 w-full h-[2px] bg-gold" />
                )}
              </button>
            ))}
          </div>
          
          <div className="max-w-3xl mx-auto text-sm leading-relaxed text-gray-400">
            {activeTab === 'description' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <p>Designed with meticulous attention to detail, these frames embody the essence of luxury eyewear. Crafted from premium materials each piece undergoes rigorous quality control to ensure perfection.</p>
                <p>The lenses offer 100% UV protection while providing crystal clear vision in any lighting condition. Whether you're in the city or on the coast, they provide the ultimate style statement.</p>
              </motion.div>
            )}
            {activeTab === 'details' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-2 gap-y-6 text-xs uppercase tracking-widest">
                <div className="text-gray-500">Material</div> <div className="text-white">Hard-coated Acetate</div>
                <div className="text-gray-500">Lens Type</div> <div className="text-white">Polarized Polycarbonate</div>
                <div className="text-gray-500">Frame Type</div> <div className="text-white">Full Rim</div>
                <div className="text-gray-500">Bridge Size</div> <div className="text-white">20mm</div>
                <div className="text-gray-500">Temple Length</div> <div className="text-white">145mm</div>
              </motion.div>
            )}
            {activeTab === 'reviews' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-10">
                <p className="mb-6">Customer feedback is currently being migrated.</p>
                <button className="text-gold border border-gold/30 px-6 py-2 uppercase tracking-widest text-[10px]">Write a Review</button>
              </motion.div>
            )}
          </div>
        </div>

        {/* Related */}
        {relatedProducts.length > 0 && (
          <div className="pt-24 border-t border-white/10">
            <div className="flex items-center justify-between mb-16">
              <h3 className="text-3xl font-serif">Curated Alternatives</h3>
              <Link to="/shop" className="text-xs uppercase tracking-widest text-gold border-b border-gold pb-1">Boutique</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
