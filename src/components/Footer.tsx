import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-premium-black border-t border-white/10 pt-20 pb-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="space-y-6">
            <h3 className="text-2xl font-serif tracking-widest text-gold-gradient font-bold uppercase">Vision Luxe</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Experience the pinnacle of eyewear luxury. We curate the world's most prestigious brands to bring you unparalleled style and protection.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:border-gold hover:text-gold transition-all duration-300">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:border-gold hover:text-gold transition-all duration-300">
                <Facebook size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:border-gold hover:text-gold transition-all duration-300">
                <Twitter size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-sm uppercase tracking-widest text-white font-semibold">Discovery</h4>
            <ul className="space-y-3">
              <li><Link to="/shop" className="text-sm text-gray-400 hover:text-gold transition-colors">Shop All</Link></li>
              <li><Link to="/shop?category=New Arrivals" className="text-sm text-gray-400 hover:text-gold transition-colors">New Arrivals</Link></li>
              <li><Link to="/shop?category=Luxury Collection" className="text-sm text-gray-400 hover:text-gold transition-colors">Luxury Exclusive</Link></li>
              <li><Link to="/about" className="text-sm text-gray-400 hover:text-gold transition-colors">Our Story</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-6">
            <h4 className="text-sm uppercase tracking-widest text-white font-semibold">Support</h4>
            <ul className="space-y-3">
              <li><Link to="/contact" className="text-sm text-gray-400 hover:text-gold transition-colors">Order Tracking</Link></li>
              <li><Link to="/contact" className="text-sm text-gray-400 hover:text-gold transition-colors">Returns & Exchanges</Link></li>
              <li><Link to="/contact" className="text-sm text-gray-400 hover:text-gold transition-colors">Shipping Info</Link></li>
              <li><Link to="/contact" className="text-sm text-gray-400 hover:text-gold transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-sm uppercase tracking-widest text-white font-semibold">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 text-sm text-gray-400">
                <Mail size={18} className="text-gold mt-1" />
                <span>hussaindayo481@gmail.com</span>
              </div>
              <div className="flex items-start space-x-3 text-sm text-gray-400">
                <Phone size={18} className="text-gold mt-1" />
                <span>03360220996</span>
              </div>
              <div className="flex items-start space-x-3 text-sm text-gray-400">
                <MapPin size={18} className="text-gold mt-1" />
                <span>Karachi, Pakistan</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:row justify-between items-center text-xs text-gray-500 space-y-4 md:space-y-0">
          <p>© 2024 Vision Luxe. All Rights Reserved.</p>
          <div className="flex space-x-8">
            <p>Developed By: <span className="text-gold">Hussain Dayo</span></p>
            <Link to="/about" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link to="/about" className="hover:text-gold transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
