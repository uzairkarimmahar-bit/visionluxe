import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { User, Package, MapPin, Heart, Clock, ChevronRight, LogOut, ShieldCheck } from 'lucide-react';
import { OrderService } from '../services/OrderService';
import { Order } from '../types';
import { formatPKR, cn } from '../lib/utils';

const UserDashboard: React.FC = () => {
  const { user, profile, logout, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const fetchOrders = async () => {
        setLoading(true);
        const o = await OrderService.getByUserId(user.uid);
        setOrders(o);
        setLoading(false);
      };
      fetchOrders();
    }
  }, [user]);

  if (authLoading) return null;
  if (!user) return <Navigate to="/auth" />;

  return (
    <div className="min-h-screen bg-black py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:row justify-between items-start md:items-end gap-8 mb-16">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif mb-2">My Sanctuary</h1>
            <p className="text-gold uppercase tracking-[0.4em] text-[10px]">Membership No. {user.uid.slice(-8).toUpperCase()}</p>
          </div>
          <button 
            onClick={logout}
            className="flex items-center gap-2 text-gray-500 hover:text-red-400 transition-colors uppercase tracking-widest text-[10px] border border-white/10 px-4 py-2"
          >
            <LogOut size={14} />
            Detach Session
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Profile Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="glass p-8 text-center bg-linear-to-b from-white/5 to-transparent">
              <div className="w-24 h-24 rounded-full border-2 border-gold p-1 mx-auto mb-6">
                <img 
                  src={profile?.photoURL || `https://ui-avatars.com/api/?name=${profile?.displayName}&background=D4AF37&color=000`} 
                  alt="Profile" 
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <h3 className="text-xl font-serif mb-1">{profile?.displayName || 'Luxurious Guest'}</h3>
              <p className="text-xs text-gray-500 mb-6 font-mono">{user.email}</p>
              <div className="pt-6 border-t border-white/10 flex justify-center gap-4">
                <div className="text-center">
                  <p className="text-lg font-bold text-gold">{orders.length}</p>
                  <p className="text-[10px] uppercase tracking-widest text-gray-500">Orders</p>
                </div>
                <div className="w-[1px] h-8 bg-white/10"></div>
                <div className="text-center">
                  <p className="text-lg font-bold text-gold">0</p>
                  <p className="text-[10px] uppercase tracking-widest text-gray-500">Reviews</p>
                </div>
              </div>
            </div>

            <nav className="glass overflow-hidden">
              <button className="w-full flex items-center justify-between px-6 py-4 text-xs uppercase tracking-widest bg-white/5 hover:bg-white/10 transition-colors border-l-2 border-gold text-gold font-bold">
                <div className="flex items-center gap-4">
                  <Clock size={16} />
                  <span>Order Archive</span>
                </div>
                <ChevronRight size={14} />
              </button>
              <button className="w-full flex items-center justify-between px-6 py-4 text-xs uppercase tracking-widest hover:bg-white/5 transition-colors border-l-2 border-transparent text-gray-500 hover:text-white">
                <div className="flex items-center gap-4">
                  <User size={16} />
                  <span>Curate Profile</span>
                </div>
                <ChevronRight size={14} />
              </button>
              <button className="w-full flex items-center justify-between px-6 py-4 text-xs uppercase tracking-widest hover:bg-white/5 transition-colors border-l-2 border-transparent text-gray-500 hover:text-white">
                <div className="flex items-center gap-4">
                  <MapPin size={16} />
                  <span>Addresses</span>
                </div>
                <ChevronRight size={14} />
              </button>
              <button className="w-full flex items-center justify-between px-6 py-4 text-xs uppercase tracking-widest hover:bg-white/5 transition-colors border-l-2 border-transparent text-gray-500 hover:text-white">
                <div className="flex items-center gap-4">
                  <Heart size={16} />
                  <span>Whislist</span>
                </div>
                <ChevronRight size={14} />
              </button>
            </nav>
          </div>

          {/* Main Dashboard Area */}
          <div className="lg:col-span-3 space-y-10">
            <section>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-serif uppercase tracking-widest flex items-center gap-4">
                  <Package className="text-gold" />
                  Recent Acquisitions
                </h2>
              </div>

              {loading ? (
                <div className="h-40 flex items-center justify-center">
                  <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : orders.length > 0 ? (
                <div className="space-y-6">
                  {orders.map(order => (
                    <motion.div 
                      key={order.id}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="glass p-6 hover:border-gold/30 transition-all group"
                    >
                      <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                        <div>
                          <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Status: <span className={cn(
                            "font-bold",
                            order.status === 'delivered' ? "text-green-500" : "text-gold"
                          )}>{order.status}</span></p>
                          <h4 className="text-lg font-serif">Order #{order.id.slice(-8).toUpperCase()}</h4>
                          <p className="text-[10px] text-gray-500 font-mono mt-1">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-serif text-white">{formatPKR(order.totalAmount)}</p>
                          <button className="text-[10px] uppercase tracking-widest text-gold mt-2 opacity-0 group-hover:opacity-100 transition-opacity">View Invoice</button>
                        </div>
                      </div>
                      
                      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="w-16 h-16 bg-white/5 border border-white/10 flex-shrink-0 group-hover:border-gold/20 transition-colors">
                            <img src={item.image} alt="" className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="glass p-12 text-center border-dashed">
                  <Package size={48} className="text-gray-700 mx-auto mb-6" />
                  <p className="text-gray-500 uppercase tracking-widest text-xs">No orders on record.</p>
                  <Link to="/shop" className="text-gold text-xs mt-4 inline-block border-b border-gold pb-1 tracking-widest">ENTER THE ATELIER</Link>
                </div>
              )}
            </section>

            {/* Privacy Promise */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-none relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 blur-3xl rounded-full"></div>
               <div className="relative z-10 flex flex-col md:row items-center gap-8">
                  <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                    <ShieldCheck size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-serif mb-2 tracking-wide">The Vision Luxe Privacy Vault</h3>
                    <p className="text-sm text-gray-400 max-w-xl">
                      Your data is encrypted using military-grade security. We never share your luxury preferences or acquisition history with third parties.
                    </p>
                  </div>
                  <button className="md:ml-auto text-[10px] uppercase tracking-widest border border-white/20 px-6 py-3 hover:bg-white text-black bg-white transition-all font-bold">
                    Learn More
                  </button>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
