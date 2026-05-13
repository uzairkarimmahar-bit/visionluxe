import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPKR } from '../lib/utils';

const Cart: React.FC = () => {
  const { items, removeFromCart, updateQuantity, totalAmount } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center bg-black">
        <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center text-gray-600 mb-8">
          <ShoppingBag size={48} />
        </div>
        <h2 className="text-3xl font-serif mb-4 uppercase tracking-widest">Your collection is empty</h2>
        <p className="text-gray-500 mb-10 max-w-sm">It looks like you haven't added any luxury pieces to your cart yet.</p>
        <Link to="/shop" className="btn-gold px-12 py-4 text-xs uppercase tracking-widest font-bold">
          Start Discovering
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif mb-12 uppercase tracking-wide">Your Selections</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Items List */}
          <div className="lg:col-span-2 space-y-8">
            {items.map((item) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row items-center gap-8 p-6 bg-white/5 border border-white/10"
              >
                <div className="w-32 h-32 flex-shrink-0 bg-premium-gray overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>

                <div className="flex-1 text-center md:text-left">
                  <p className="text-[10px] uppercase tracking-widest text-gold mb-1">{item.brand}</p>
                  <h3 className="text-xl font-serif mb-2 tracking-wide">{item.name}</h3>
                  <p className="text-gray-400 font-medium mb-4">{formatPKR(item.price)}</p>
                  
                  <div className="flex items-center justify-center md:justify-start gap-6 pt-4 border-t border-white/5">
                    <div className="flex items-center border border-white/20">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-white/10 transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 h-8 flex items-center justify-center text-sm font-bold">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-white/10 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-500 hover:text-red-400 transition-colors flex items-center gap-2"
                    >
                      <Trash2 size={16} />
                      <span className="text-[10px] uppercase tracking-widest">Remove</span>
                    </button>
                  </div>
                </div>

                <div className="text-right hidden md:block">
                  <p className="text-sm uppercase tracking-widest text-gray-500 mb-1">Subtotal</p>
                  <p className="text-xl font-medium">{formatPKR(item.price * item.quantity)}</p>
                </div>
              </motion.div>
            ))}

            <Link to="/shop" className="inline-flex items-center gap-2 text-gold uppercase tracking-widest text-xs border-b border-gold pb-1 mt-8">
              <ArrowLeft size={14} />
              Continue Shopping
            </Link>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="glass p-8 space-y-8 sticky top-32">
              <h3 className="text-xl font-serif uppercase tracking-widest border-b border-white/10 pb-4">Order Summary</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Subtotal</span>
                  <span>{formatPKR(totalAmount)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Shipping</span>
                  <span className="text-gold uppercase tracking-widest text-[10px]">Complimentary</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Tax</span>
                  <span>{formatPKR(totalAmount * 0.1)}</span>
                </div>
                <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                  <span className="text-lg uppercase tracking-widest">Total</span>
                  <span className="text-3xl font-medium text-gold font-serif">{formatPKR(totalAmount * 1.1)}</span>
                </div>
              </div>

              <button 
                onClick={() => navigate('/checkout')}
                className="w-full btn-gold py-5 uppercase tracking-[0.3em] text-xs font-bold flex items-center justify-center gap-3"
              >
                Secure Checkout
                <ArrowRight size={18} />
              </button>

              <div className="flex items-center justify-center gap-4 text-gray-500">
                <ShieldCheck size={18} />
                <span className="text-[10px] uppercase tracking-widest">Secure encrypted transactions</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
