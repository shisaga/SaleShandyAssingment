import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart } from 'lucide-react';
import type { Product } from '../../types';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { useUIStore } from '../../store/uiStore';
import { formatCurrency } from '../../utils/format';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const addItem = useCartStore(s => s.addItem);
  const { toggleItem, isWishlisted } = useWishlistStore();
  const { addToast } = useUIStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    addToast('success', `${product.name} added to cart`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product);
    const added = isWishlisted(product.id);
    addToast(added ? 'info' : 'success', added ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const wishlisted = isWishlisted(product.id);

  return (
    <Link 
      to={`/product/${product.id}`} 
      className="group flex flex-col bg-surface border border-border rounded-r-lg overflow-hidden transition-all hover:border-border-2 hover:shadow-card hover:-translate-y-1 animate-fade-in"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-bg-3">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        <div className="absolute top-sp-3 left-sp-3 flex flex-col gap-sp-2">
          {product.isNew && <span className="badge badge-new">New</span>}
          {product.discount && <span className="badge badge-sale">-{product.discount}%</span>}
          {product.isBestseller && <span className="badge badge-hot">Hot</span>}
        </div>

        <div className="absolute top-sp-3 right-sp-3 flex flex-col gap-sp-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
          <button
            onClick={handleWishlist}
            className={`w-10 h-10 rounded-full grid place-items-center backdrop-blur-md shadow-md transition-all hover:scale-110 ${wishlisted ? 'bg-error text-white' : 'bg-bg/40 text-text hover:bg-bg/60'}`}
            aria-label="Add to wishlist"
          >
            <Heart size={18} fill={wishlisted ? 'currentColor' : 'none'} />
          </button>
          <button
            onClick={handleAddToCart}
            className="w-10 h-10 rounded-full bg-bg/40 backdrop-blur-md text-text shadow-md grid place-items-center transition-all hover:scale-110 hover:bg-bg/60"
            aria-label="Add to cart"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>

      <div className="p-sp-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-sp-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-text-3">{product.brand}</span>
          <span className="text-fs-xs text-warning flex items-center gap-1">★ {product.rating}</span>
        </div>
        <h3 className="text-fs-sm font-bold text-text group-hover:text-accent transition-colors mb-sp-3 line-clamp-2">
          {product.name}
        </h3>
        <div className="mt-auto flex items-baseline gap-sp-2">
          <span className="text-fs-base font-extrabold text-text">
            {formatCurrency(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-fs-xs text-text-3 line-through font-medium">
              {formatCurrency(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
