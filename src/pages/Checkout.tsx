import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, Truck, CreditCard, ChevronRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatPKR, cn } from '../lib/utils';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../services/firebase';

const Checkout: React.FC = () => {
  const { items, totalAmount, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  // Form State
  const [address, setAddress] = useState({
    fullName: '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
  });

  if (items.length === 0 && !isCompleted) return <Navigate to="/shop" />;

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    try {
      // Simulate real processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const orderData = {
        userId: user?.uid || 'guest',
        items: items,
        totalAmount: totalAmount * 1.1,
        status: 'pending',
        shippingAddress: address,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      await addDoc(collection(db, 'orders'), orderData);
      await clearCart();
      setIsCompleted(true);
    } catch (error) {
      console.error("Order Error:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full glass p-12 text-center"
        >
          <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center text-gold mx-auto mb-8 animate-bounce">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-3xl font-serif mb-4 uppercase tracking-widest">Order Confirmed</h2>
          <p className="text-gray-400 mb-10 leading-relaxed text-sm">
            Thank you for your purchase. Your luxury eyewear is being prepared for shipment. You will receive an email confirmation shortly.
          </p>
          <div className="space-y-4">
            <button 
              onClick={() => navigate('/dashboard')}
              className="w-full btn-gold py-4 uppercase tracking-widest text-xs font-bold"
            >
              Track Order
            </button>
            <button 
              onClick={() => navigate('/')}
              className="w-full py-4 text-xs uppercase tracking-widest text-gray-500 hover:text-white transition-colors"
            >
              Back to Home
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 flex items-center gap-4">
          <button onClick={() => navigate('/cart')} className="text-gray-500 hover:text-gold transition-colors">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-4xl md:text-5xl font-serif uppercase tracking-wide">Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-12">
            {/* Step Indicators */}
            <div className="flex items-center gap-4 mb-12">
              <div className={cn("flex items-center gap-2 text-xs uppercase tracking-widest", step >= 1 ? "text-gold" : "text-gray-600")}>
                <span className={cn("w-6 h-6 rounded-full border flex items-center justify-center", step >= 1 ? "border-gold" : "border-gray-800")}>1</span>
                Shipping
              </div>
              <div className="w-8 h-[1px] bg-gray-800"></div>
              <div className={cn("flex items-center gap-2 text-xs uppercase tracking-widest", step >= 2 ? "text-gold" : "text-gray-600")}>
                <span className={cn("w-6 h-6 rounded-full border flex items-center justify-center", step >= 2 ? "border-gold" : "border-gray-800")}>2</span>
                Payment
              </div>
            </div>

            {step === 1 ? (
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                <h3 className="text-xl font-serif uppercase tracking-widest border-b border-white/10 pb-4">Shipping Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Full Name</label>
                    <input 
                      type="text" 
                      className="input-luxury w-full p-4 text-sm"
                      value={address.fullName}
                      onChange={(e) => setAddress({...address, fullName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Email Address</label>
                    <input 
                      type="email" 
                      className="input-luxury w-full p-4 text-sm"
                      value={address.email}
                      onChange={(e) => setAddress({...address, email: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Phone Number</label>
                    <input 
                      type="text" 
                      className="input-luxury w-full p-4 text-sm"
                      value={address.phone}
                      onChange={(e) => setAddress({...address, phone: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">City</label>
                    <input 
                      type="text" 
                      className="input-luxury w-full p-4 text-sm"
                      value={address.city}
                      onChange={(e) => setAddress({...address, city: e.target.value})}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Complete Address</label>
                    <input 
                      type="text" 
                      className="input-luxury w-full p-4 text-sm"
                      value={address.address}
                      onChange={(e) => setAddress({...address, address: e.target.value})}
                    />
                  </div>
                </div>
                <button 
                  onClick={() => setStep(2)}
                  className="btn-gold px-12 py-4 uppercase tracking-[0.2em] text-xs font-bold"
                >
                  Continue to Payment
                </button>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                <h3 className="text-xl font-serif uppercase tracking-widest border-b border-white/10 pb-4">Payment Method</h3>
                <div className="space-y-4">
                  <div className="glass p-6 border-gold/50 bg-gold/5 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <CreditCard className="text-gold" size={24} />
                      <div>
                        <p className="text-sm uppercase tracking-widest font-bold">Credit / Debit Card</p>
                        <p className="text-[10px] text-gray-500 mt-1">Visa, Mastercard, Amex</p>
                      </div>
                    </div>
                    <div className="w-5 h-5 rounded-full border-4 border-gold"></div>
                  </div>
                  <div className="glass p-6 flex items-center justify-between opacity-50 cursor-not-allowed">
                    <div className="flex items-center gap-4">
                      <Truck className="text-gray-400" size={24} />
                      <div>
                        <p className="text-sm uppercase tracking-widest font-bold">Cash on Delivery</p>
                        <p className="text-[10px] text-gray-500 mt-1">Available for orders below 50,000 PKR</p>
                      </div>
                    </div>
                    <div className="w-5 h-5 rounded-full border border-gray-700"></div>
                  </div>
                </div>

                <div className="space-y-4 pt-8">
                   <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Card Number</label>
                    <input type="text" placeholder="XXXX XXXX XXXX XXXX" className="input-luxury w-full p-4 text-sm" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Expiry Date</label>
                      <input type="text" placeholder="MM / YY" className="input-luxury w-full p-4 text-sm" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">CVV</label>
                      <input type="text" placeholder="XXX" className="input-luxury w-full p-4 text-sm" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setStep(1)}
                    className="py-4 px-8 border border-white/20 text-xs uppercase tracking-widest hover:bg-white/5 transition-colors"
                  >
                    Back
                  </button>
                  <button 
                    onClick={handlePlaceOrder}
                    disabled={isProcessing}
                    className="flex-1 btn-gold py-4 uppercase tracking-[0.2em] text-xs font-bold disabled:opacity-50 flex items-center justify-center gap-3"
                  >
                    {isProcessing ? 'Processing Transaction...' : 'Complete Payment'}
                    {!isProcessing && <ChevronRight size={18} />}
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="glass p-8 space-y-8 sticky top-32">
              <h3 className="text-xl font-serif uppercase tracking-widest border-b border-white/10 pb-4">Order Summary</h3>
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {items.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 bg-premium-gray flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] uppercase tracking-widest text-gold">{item.brand}</p>
                      <p className="text-xs text-white truncate max-w-[150px]">{item.name}</p>
                      <p className="text-[10px] text-gray-500 mt-1">{item.quantity} x {formatPKR(item.price)}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="space-y-4 pt-4 border-t border-white/10">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500 uppercase tracking-widest">Subtotal</span>
                  <span>{formatPKR(totalAmount)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500 uppercase tracking-widest">Insurance & Tax</span>
                  <span>{formatPKR(totalAmount * 0.1)}</span>
                </div>
                <div className="flex justify-between items-end pt-4">
                  <span className="text-sm uppercase tracking-widest font-bold">Total</span>
                  <span className="text-2xl font-serif text-gold">{formatPKR(totalAmount * 1.1)}</span>
                </div>
              </div>

              <div className="pt-6 flex flex-col gap-4">
                <div className="flex items-center gap-3 text-[10px] text-gray-400">
                  <ShieldCheck size={16} className="text-gold" />
                  <span>SLL SECURE PAYMENT</span>
                </div>
                <div className="flex items-center gap-3 text-[10px] text-gray-400">
                  <Truck size={16} className="text-gold" />
                  <span>PREMIUM CONCIERGE SHIPPING</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
