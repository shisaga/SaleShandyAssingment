import React from 'react';
import { Link } from 'react-router-dom';
import { HeartCrack } from 'lucide-react';
import { useWishlistStore } from '../store/wishlistStore';
import ProductCard from '../components/product/ProductCard';

const Wishlist: React.FC = () => {
  const { items, clearWishlist } = useWishlistStore();

  if (items.length === 0) {
    return (
      <div className="container py-sp-20 text-center flex flex-col items-center gap-sp-4">
        <div className="w-20 h-20 bg-surface-2 rounded-full grid place-items-center text-text-3 opacity-50 mb-sp-4">
          <HeartCrack size={48} />
        </div>
        <h2 className="text-fs-2xl font-bold">Your wishlist is empty</h2>
        <p className="text-text-2 max-w-[320px]">Save items you love to your wishlist to buy them later. Discover something new today!</p>
        <Link to="/shop" className="btn btn-primary btn-lg mt-sp-4">
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-sp-8 md:py-sp-16">
      <div className="flex justify-between items-center mb-sp-10">
        <h1 className="text-fs-3xl font-display font-bold">
          My Wishlist
        </h1>
        <button 
          className="btn btn-ghost" 
          onClick={clearWishlist}
        >
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-sp-8">
        {items.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
