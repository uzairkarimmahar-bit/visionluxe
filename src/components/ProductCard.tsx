import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Eye, ShoppingBag, Heart, Star } from 'lucide-react';
import { Product } from '../types';
import { formatPKR, cn } from '../lib/utils';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-premium-gray">
        {/* badges */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          {product.isNewArrival && (
            <span className="bg-white text-black text-[10px] uppercase tracking-widest px-2 py-1 font-bold">New</span>
          )}
          {product.discount && (
            <span className="bg-gold text-black text-[10px] uppercase tracking-widest px-2 py-1 font-bold">-{product.discount}%</span>
          )}
        </div>

        {/* Image */}
        <img 
          src={product.mainImage} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          <button className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-gold transition-colors">
            <ShoppingBag size={20} />
          </button>
          <Link 
            to={`/product/${product.id}`}
            className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-gold transition-colors"
          >
            <Eye size={20} />
          </Link>
          <button className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-gold transition-colors">
            <Heart size={20} />
          </button>
        </div>
      </div>

      <div className="mt-6 text-center">
        <p className="text-[10px] uppercase tracking-widest text-gold mb-1">{product.brand}</p>
        <h3 className="text-lg font-serif tracking-wide group-hover:text-gold transition-colors mb-2">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <div className="flex items-center justify-center mb-2">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              size={12} 
              className={cn("fill-current", i < Math.floor(product.rating) ? "text-gold" : "text-gray-600")} 
            />
          ))}
          <span className="text-[10px] text-gray-500 ml-2">({product.reviewCount})</span>
        </div>
        <div className="flex items-center justify-center gap-3">
          <span className="text-white font-medium">{formatPKR(product.price)}</span>
          {product.originalPrice && (
            <span className="text-gray-500 line-through text-sm">{formatPKR(product.originalPrice)}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
