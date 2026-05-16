import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Truck, RefreshCw } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import { products, categories } from '../data/products';

const Home: React.FC = () => {
  const featuredProducts = products.filter(p => p.isBestseller).slice(0, 4);
  const newArrivals = products.filter(p => p.isNew).slice(0, 4);

  const features = [
    { icon: <Zap size={24} />, title: 'Lightning Fast', desc: 'Same-day dispatch on orders before 2PM' },
    { icon: <Shield size={24} />, title: 'Secure Payment', desc: '256-bit encryption for all transactions' },
    { icon: <Truck size={24} />, title: 'Free Delivery', desc: 'On all orders over $75' },
    { icon: <RefreshCw size={24} />, title: '30-Day Returns', desc: 'No questions asked return policy' },
  ];

  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden pt-sp-12 pb-sp-20 md:pt-sp-20 md:pb-sp-32">
        <div className="container relative z-10 flex flex-col lg:flex-row items-center gap-sp-12 lg:gap-sp-20">
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="badge badge-new mb-sp-6 animate-fade-in">New Collection 2026</div>
            <h1 className="text-fs-3xl md:text-fs-5xl font-display font-extrabold leading-tight mb-sp-6 animate-fade-in delay-1">
              Elevate Your <span className="gradient-text">Lifestyle</span>
            </h1>
            <p className="text-text-2 text-fs-lg max-w-[540px] mb-sp-10 animate-fade-in delay-2">
              Discover curated premium products designed for the modern individual. Quality, style, and innovation in every detail.
            </p>
            <div className="flex flex-col sm:flex-row gap-sp-4 animate-fade-in delay-3">
              <Link to="/shop" className="btn btn-primary btn-lg">
                Shop Now <ArrowRight size={18} />
              </Link>
              <Link to="/shop?category=Clothing" className="btn btn-secondary btn-lg">
                View Lookbook
              </Link>
            </div>
          </div>
          
          <div className="flex-1 relative animate-fade-in delay-4">
            <div className="relative z-10 rounded-r-xl overflow-hidden shadow-2xl border border-border">
              <img 
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80" 
                alt="Fashion model" 
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-accent/20 blur-[100px] rounded-full z-0" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-accent-2/20 blur-[100px] rounded-full z-0" />
          </div>
        </div>
      </section>

      <section className="bg-bg-2 py-sp-12 border-y border-border">
        <div className="container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-sp-8">
          {features.map((f, i) => (
            <div key={i} className="flex flex-col items-center text-center p-sp-6 rounded-r-lg bg-surface/50 border border-border hover:border-accent transition-colors group">
              <div className="w-12 h-12 bg-surface rounded-r-md grid place-items-center text-accent mb-sp-4 group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <h3 className="text-fs-base font-bold text-text mb-sp-2">{f.title}</h3>
              <p className="text-text-2 text-fs-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-sp-20">
        <div className="container">
          <div className="flex justify-between items-end mb-sp-10">
            <h2 className="text-fs-3xl font-display font-bold">Shop by Category</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-sp-6">
            {categories.slice(1).map(cat => (
              <Link 
                key={cat.id} 
                to={`/shop?category=${cat.id}`} 
                className="flex flex-col items-center gap-sp-4 p-sp-6 rounded-r-xl bg-surface border border-border hover:border-accent hover:-translate-y-2 hover:shadow-lg transition-all text-center group"
              >
                <span className="text-fs-3xl group-hover:scale-110 transition-transform duration-300">{cat.icon}</span>
                <span className="text-fs-sm font-semibold text-text-2 group-hover:text-text">{cat.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-sp-20 bg-bg-3/30">
        <div className="container">
          <div className="flex justify-between items-end mb-sp-10">
            <h2 className="text-fs-3xl font-display font-bold">Bestsellers</h2>
            <Link to="/shop" className="flex items-center gap-sp-2 text-fs-sm font-semibold text-accent hover:text-accent-2 transition-colors">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-sp-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-sp-20">
        <div className="container">
          <div className="relative bg-surface border border-border rounded-r-xl overflow-hidden flex flex-col md:flex-row items-center">
            <div className="flex-1 p-sp-10 md:p-sp-16 z-10">
              <h2 className="text-fs-3xl font-display font-bold mb-sp-4">Premium Sound. Zero Distractions.</h2>
              <p className="text-text-2 text-fs-lg mb-sp-8 max-w-[400px]">
                Experience the new SoundSphere Pro ANC with industry-leading noise cancellation.
              </p>
              <Link to="/product/p009" className="btn btn-primary">
                Explore SoundSphere
              </Link>
            </div>
            <div className="flex-1 w-full h-[300px] md:h-full overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80" 
                alt="Headphones" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
              />
            </div>
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-bg to-transparent pointer-events-none hidden md:block" />
          </div>
        </div>
      </section>

      <section className="py-sp-20">
        <div className="container">
          <div className="flex justify-between items-end mb-sp-10">
            <h2 className="text-fs-3xl font-display font-bold">New Arrivals</h2>
            <Link to="/shop?sort=newest" className="flex items-center gap-sp-2 text-fs-sm font-semibold text-accent hover:text-accent-2 transition-colors">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-sp-8">
            {newArrivals.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
