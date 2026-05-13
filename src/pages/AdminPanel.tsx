import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  BarChart3, Box, ShoppingCart, Users, Settings, 
  Plus, Search, Edit2, Trash2, Package, TrendingUp, AlertTriangle 
} from 'lucide-react';
import { ProductService } from '../services/ProductService';
import { OrderService } from '../services/OrderService';
import { Product, Order } from '../types';
import { formatPKR, cn } from '../lib/utils';

const AdminPanel: React.FC = () => {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'orders'>('dashboard');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isAdmin) {
      const fetchData = async () => {
        setLoading(true);
        const [p, o] = await Promise.all([
          ProductService.getAll(),
          OrderService.getAll()
        ]);
        setProducts(p);
        setOrders(o);
        setLoading(false);
      };
      fetchData();
    }
  }, [isAdmin]);

  if (authLoading) return null;
  if (!isAdmin) return <Navigate to="/" />;

  const stats = [
    { label: 'Total Revenue', value: formatPKR(orders.reduce((sum, o) => sum + o.totalAmount, 0)), icon: TrendingUp, color: 'text-green-500' },
    { label: 'Active Orders', value: orders.filter(o => o.status === 'pending' || o.status === 'processing').length, icon: ShoppingCart, color: 'text-gold' },
    { label: 'Inventory Items', value: products.length, icon: Box, color: 'text-blue-500' },
    { label: 'Total Customers', value: 42, icon: Users, color: 'text-purple-500' },
  ];

  return (
    <div className="min-h-screen bg-[#050505] flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-premium-black hidden md:block">
        <div className="p-8">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-gold mb-10">Command Center</h2>
          <nav className="space-y-4">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={cn(
                "w-full flex items-center gap-4 px-4 py-3 text-xs uppercase tracking-widest transition-all",
                activeTab === 'dashboard' ? "bg-gold text-black font-bold" : "text-gray-500 hover:text-white"
              )}
            >
              <BarChart3 size={18} />
              Analytics
            </button>
            <button 
              onClick={() => setActiveTab('products')}
              className={cn(
                "w-full flex items-center gap-4 px-4 py-3 text-xs uppercase tracking-widest transition-all",
                activeTab === 'products' ? "bg-gold text-black font-bold" : "text-gray-500 hover:text-white"
              )}
            >
              <Box size={18} />
              Inventory
            </button>
            <button 
              onClick={() => setActiveTab('orders')}
              className={cn(
                "w-full flex items-center gap-4 px-4 py-3 text-xs uppercase tracking-widest transition-all",
                activeTab === 'orders' ? "bg-gold text-black font-bold" : "text-gray-500 hover:text-white"
              )}
            >
              <ShoppingCart size={18} />
              Fullfillment
            </button>
            <button className="w-full flex items-center gap-4 px-4 py-3 text-xs uppercase tracking-widest text-gray-500 hover:text-white">
              <Users size={18} />
              Citizens
            </button>
            <button className="w-full flex items-center gap-4 px-4 py-3 text-xs uppercase tracking-widest text-gray-500 hover:text-white">
              <Settings size={18} />
              Systems
            </button>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 md:p-12 overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-serif mb-2 capitalize">{activeTab} Overview</h1>
            <p className="text-gray-500 text-xs uppercase tracking-widest">Vision Luxe Management Suite v1.0</p>
          </div>
          <div className="flex gap-4">
            <button className="bg-white/5 border border-white/10 p-2 hover:border-gold transition-colors">
              <Search size={20} />
            </button>
            <button className="btn-gold px-6 py-2 text-[10px] uppercase tracking-widest font-bold flex items-center gap-2">
              <Plus size={16} />
              Add Product
            </button>
          </div>
        </div>

        {activeTab === 'dashboard' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="glass p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className={cn("p-2 rounded-lg bg-white/5", stat.color)}>
                      <stat.icon size={20} />
                    </div>
                  </div>
                  <p className="text-3xl font-medium mb-1 font-serif">{stat.value}</p>
                  <p className="text-[10px] uppercase tracking-widest text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Charts Placeholder/Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="glass p-8 h-80 flex items-center justify-center border-dashed">
                <p className="text-gray-500 uppercase tracking-widest text-xs">Revenue Flow Analysis Map</p>
              </div>
              <div className="glass p-8">
                <h3 className="text-sm uppercase tracking-widest mb-6">Recent Activity</h3>
                <div className="space-y-4">
                  {orders.slice(0, 5).map(order => (
                    <div key={order.id} className="flex items-center gap-4 text-xs">
                      <div className="w-2 h-2 rounded-full bg-gold"></div>
                      <span className="text-gray-400">Order #{order.id.slice(-6)} placed by {order.shippingAddress.fullName}</span>
                      <span className="ml-auto text-gray-600">2m ago</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'products' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-white/5 text-[10px] uppercase tracking-widest text-gray-500 font-bold border-b border-white/10">
                <tr>
                  <th className="px-6 py-4">Product</th>
                  <th className="px-6 py-4">Brand</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Stock</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {products.map(product => (
                  <tr key={product.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <img src={product.mainImage} className="w-10 h-10 object-cover" alt="" />
                        <div>
                          <p className="text-sm font-medium">{product.name}</p>
                          <p className="text-[10px] text-gray-500 uppercase tracking-widest">{product.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs font-medium uppercase tracking-widest">{product.brand}</td>
                    <td className="px-6 py-4 text-sm font-medium">{formatPKR(product.price)}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className={cn("w-2 h-2 rounded-full", product.inventory > 5 ? "bg-green-500" : "bg-red-500 animate-pulse")}></div>
                        <span className="text-xs">{product.inventory}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-4">
                        <button className="text-gray-500 hover:text-gold transition-colors"><Edit2 size={16} /></button>
                        <button className="text-gray-500 hover:text-red-400 transition-colors"><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}

        {activeTab === 'orders' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            {orders.map(order => (
              <div key={order.id} className="glass p-6">
                <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                  <div>
                    <h3 className="text-lg font-serif">Order #{order.id.slice(-8).toUpperCase()}</h3>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">Transaction ID: {order.paymentId || 'TXN_SIM_2024'}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <select 
                      className="bg-black border border-white/20 text-[10px] uppercase tracking-widest px-4 py-2"
                      value={order.status}
                      onChange={(e) => OrderService.updateStatus(order.id, e.target.value as any)}
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                    <button className="bg-gold text-black text-[10px] px-6 py-2 font-bold uppercase tracking-widest">Update</button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-2">
                    <p className="text-[10px] uppercase tracking-widest text-gray-500">Customer</p>
                    <p className="text-sm font-medium">{order.shippingAddress.fullName}</p>
                    <p className="text-xs text-gray-400 font-mono">{order.shippingAddress.email}</p>
                  </div>
                  <div className="space-y-2 md:col-span-1">
                    <p className="text-[10px] uppercase tracking-widest text-gray-500">Address</p>
                    <p className="text-sm text-gray-400">{order.shippingAddress.address}, {order.shippingAddress.city}</p>
                  </div>
                  <div className="space-y-2 text-right">
                    <p className="text-[10px] uppercase tracking-widest text-gray-500">Revenue</p>
                    <p className="text-xl font-medium text-gold">{formatPKR(order.totalAmount)}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default AdminPanel;
