import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Globe, MessageCircle, Camera, Video, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-bg-2 border-t border-border pt-sp-16 pb-sp-8">
      <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-sp-12">
        <div className="flex flex-col gap-sp-6">
          <Link to="/" className="flex items-center gap-sp-2 group">
            <div className="w-[34px] h-[34px] bg-gradient-to-br from-accent to-accent-2 rounded-r-md grid place-items-center text-white shadow-lg shadow-accent-glow">
              <Zap size={16} />
            </div>
            <span className="text-fs-lg font-extrabold tracking-tight text-text">ShopVerse</span>
          </Link>
          <p className="text-text-2 text-fs-sm max-w-[280px]">
            Curated products for modern living. Quality you can trust, style you'll love.
          </p>
          <div className="flex gap-sp-3">
            {[
              { label: 'Globe', icon: <Globe size={18} /> },
              { label: 'Twitter', icon: <MessageCircle size={18} /> },
              { label: 'Instagram', icon: <Camera size={18} /> },
              { label: 'YouTube', icon: <Video size={18} /> }
            ].map(social => (
              <a 
                key={social.label}
                href="#" 
                aria-label={social.label} 
                className="w-9 h-9 grid place-items-center rounded-r-md bg-surface border border-border-2 text-text-3 hover:text-accent hover:border-accent hover:-translate-y-1 transition-all"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-fs-base font-bold text-text mb-sp-6">Shop</h4>
          <ul className="flex flex-col gap-sp-3">
            {['All Products', 'Clothing', 'Electronics', 'Accessories', 'New Arrivals'].map(link => (
              <li key={link}>
                <Link to="/shop" className="text-text-2 text-fs-sm hover:text-accent transition-colors">
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-fs-base font-bold text-text mb-sp-6">Support</h4>
          <ul className="flex flex-col gap-sp-3">
            {['Shipping Policy', 'Returns & Refunds', 'Contact Us', 'FAQs', 'Privacy Policy'].map(link => (
              <li key={link}>
                <a href="#" className="text-text-2 text-fs-sm hover:text-accent transition-colors">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-fs-base font-bold text-text mb-sp-6">Stay Updated</h4>
          <p className="text-text-2 text-fs-sm mb-sp-4">
            Subscribe to get special offers and first look at new collections.
          </p>
          <form className="flex flex-col gap-sp-3" onSubmit={e => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="input w-full"
            />
            <button type="submit" className="btn btn-primary w-full">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="container mt-sp-16 pt-sp-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-sp-4">
        <p className="text-text-3 text-fs-xs">
          &copy; {new Date().getFullYear()} ShopVerse. All rights reserved.
        </p>
        <p className="text-text-3 text-fs-xs flex items-center gap-sp-1">
          Made with <Heart size={12} className="text-error fill-error" /> for a premium experience.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
