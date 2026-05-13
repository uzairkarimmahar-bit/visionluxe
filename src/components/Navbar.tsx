import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, User, Menu, X, Search, Heart, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { cn } from '../lib/utils';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, profile, logout, isAdmin } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: '/shop' },
    { name: 'New Arrivals', href: '/shop?category=New Arrivals' },
    { name: 'Luxury Collection', href: '/shop?category=Luxury Collection' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500 py-4 px-6 md:px-12",
      isScrolled ? "bg-black/80 backdrop-blur-lg border-b border-white/10" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Logo */}
        <Link to="/" className="text-2xl md:text-3xl font-serif tracking-widest text-gold-gradient font-bold uppercase">
          Vision Luxe
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.href}
              className="text-sm uppercase tracking-widest text-gray-300 hover:text-gold transition-colors duration-300"
            >
              {link.name}
            </Link>
          ))}
          {isAdmin && (
            <Link 
              to="/admin"
              className="text-xs uppercase tracking-widest bg-gold/10 text-gold border border-gold/20 px-3 py-1 rounded-full animate-pulse"
            >
              Admin
            </Link>
          )}
        </div>

        {/* Desktop Actions */}
        <div className="flex items-center space-x-6">
          <button className="hidden md:block text-gray-300 hover:text-gold transition-colors">
            <Search size={22} />
          </button>
          <Link to="/cart" className="relative group text-gray-300 hover:text-gold transition-colors">
            <ShoppingCart size={22} />
            {items.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {items.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            )}
          </Link>
          {user ? (
            <div className="relative group">
              <button className="flex items-center space-x-2 text-gray-300 hover:text-gold transition-colors">
                <User size={22} />
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-premium-black border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                <div className="p-4 border-b border-white/10">
                  <p className="text-xs text-gray-400">Signed in as</p>
                  <p className="text-sm font-medium truncate">{profile?.displayName || user.email}</p>
                </div>
                <Link to="/dashboard" className="block px-4 py-2 text-sm hover:bg-white/5 transition-colors">My Profile</Link>
                <button onClick={logout} className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-white/5 transition-colors flex items-center space-x-2">
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          ) : (
            <Link to="/auth" className="text-gray-300 hover:text-gold transition-colors">
              <User size={22} />
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="fixed inset-0 top-[72px] bg-black z-40 md:hidden flex flex-col p-8 space-y-6"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.href}
                className="text-2xl font-serif tracking-widest text-white hover:text-gold transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            {isAdmin && (
              <Link 
                to="/admin"
                className="text-xl font-serif tracking-widest text-gold"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Admin Panel
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
