import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart, Truck, Shield, RotateCcw, ChevronRight, Check } from 'lucide-react';
import { getProductById, getRelatedProducts, reviews } from '../data/products';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { useUIStore } from '../store/uiStore';
import { formatCurrency } from '../utils/format';
import StarRating from '../components/ui/StarRating';
import ProductCard from '../components/product/ProductCard';

const productTabs = ['details', 'features', 'reviews'] as const;

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const product = getProductById(id || '');
  const related = product ? getRelatedProducts(product) : [];
  const productReviews = reviews.filter(r => r.productId === id);

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product?.sizes?.[0]);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(product?.colors?.[0]?.name);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'features' | 'reviews'>('details');

  const { addItem } = useCartStore();
  const { isWishlisted, toggleItem } = useWishlistStore();
  const { addToast } = useUIStore();

  if (!product) {
    return (
      <div className="container py-sp-20 text-center">
        <h2 className="text-fs-2xl font-bold mb-sp-4">Product not found</h2>
        <button className="btn btn-primary" onClick={() => navigate('/shop')}>
          Back to Shop
        </button>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    if (product.sizes && !selectedSize) {
      addToast('error', 'Please select a size');
      return;
    }
    if (product.colors && !selectedColor) {
      addToast('error', 'Please select a color');
      return;
    }

    addItem(product, quantity, selectedSize, selectedColor);
    addToast('success', 'Added to cart');
  };

  return (
    <div className="container py-sp-8 md:py-sp-12">
      <div className="flex items-center gap-sp-2 text-fs-xs font-semibold text-text-3 uppercase tracking-widest mb-sp-8">
        <button onClick={() => navigate('/shop')} className="hover:text-accent transition-colors">Shop</button>
        <ChevronRight size={14} />
        <button onClick={() => navigate(`/shop?category=${product.category}`)} className="hover:text-accent transition-colors">
          {product.category}
        </button>
        <ChevronRight size={14} />
        <span className="text-text-2">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-sp-12 items-start mb-sp-20">
        <div className="space-y-sp-4">
          <div className="relative aspect-square rounded-r-xl overflow-hidden bg-surface border border-border group">
            <img 
              src={product.images[activeImage]} 
              alt={product.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            {product.discount && (
              <span className="absolute top-sp-6 left-sp-6 badge badge-sale text-fs-sm px-sp-4 py-sp-2 shadow-lg">-{product.discount}% OFF</span>
            )}
          </div>
          <div className="grid grid-cols-4 gap-sp-4">
            {product.images.map((img, i) => (
              <button 
                key={i} 
                className={`aspect-square rounded-r-lg overflow-hidden border-2 transition-all ${i === activeImage ? 'border-accent shadow-glow scale-95' : 'border-border hover:border-border-2'}`}
                onClick={() => setActiveImage(i)}
              >
                <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-sp-8">
          <div>
            <div className="text-[10px] font-bold text-accent uppercase tracking-[0.2em] mb-sp-2">{product.brand}</div>
            <h1 className="text-fs-3xl md:text-fs-4xl font-display font-extrabold leading-tight text-text mb-sp-4">{product.name}</h1>
            
            <div className="flex items-center gap-sp-4">
              <StarRating rating={product.rating} reviewCount={product.reviewCount} size={16} showValue />
              <div className="h-4 w-px bg-border" />
              <span className={`text-fs-xs font-bold uppercase tracking-widest ${product.stock > 0 ? 'text-success' : 'text-error'}`}>
                {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
              </span>
            </div>
          </div>

          <div className="flex items-baseline gap-sp-4">
            <span className="text-fs-4xl font-black text-text leading-none">{formatCurrency(product.price)}</span>
            {product.originalPrice && (
              <span className="text-fs-xl text-text-3 line-through font-medium opacity-50">{formatCurrency(product.originalPrice)}</span>
            )}
          </div>

          <p className="text-text-2 text-fs-base leading-relaxed">{product.description}</p>

          <div className="h-px bg-border" />

          {product.colors && (
            <div className="space-y-sp-4">
              <div className="flex justify-between items-end">
                <span className="text-fs-xs font-bold text-text-3 uppercase tracking-widest">Select Color</span>
                <span className="text-fs-sm font-semibold text-text">{selectedColor}</span>
              </div>
              <div className="flex gap-sp-3">
                {product.colors.map(color => (
                  <button
                    key={color.name}
                    className={`w-10 h-10 rounded-full border-2 grid place-items-center transition-all ${selectedColor === color.name ? 'border-accent shadow-glow scale-110' : 'border-border-2 hover:border-accent'}`}
                    style={{ backgroundColor: color.hex }}
                    onClick={() => setSelectedColor(color.name)}
                    aria-label={`Select ${color.name}`}
                    title={color.name}
                  >
                    {selectedColor === color.name && (
                      <Check size={16} color={color.hex.toLowerCase() === '#ffffff' ? '#000' : '#fff'} strokeWidth={3} />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.sizes && (
            <div className="space-y-sp-4">
              <div className="flex justify-between items-end">
                <span className="text-fs-xs font-bold text-text-3 uppercase tracking-widest">Select Size</span>
                <button className="text-fs-xs font-bold text-accent hover:underline uppercase tracking-widest">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-sp-3">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    className={`min-w-[56px] h-12 flex items-center justify-center px-sp-4 rounded-r-md border-2 font-bold text-fs-sm transition-all ${selectedSize === size ? 'bg-accent border-accent text-white shadow-glow' : 'bg-surface border-border-2 text-text-2 hover:border-accent hover:text-text'}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-sp-4">
            <div className="flex items-center bg-surface border-2 border-border-2 rounded-r-md h-14 overflow-hidden">
              <button className="w-14 h-full flex items-center justify-center text-text-2 hover:bg-surface-2 transition-colors text-fs-xl" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
              <span className="w-14 text-center text-fs-base font-black">{quantity}</span>
              <button className="w-14 h-full flex items-center justify-center text-text-2 hover:bg-surface-2 transition-colors text-fs-xl" onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}>+</button>
            </div>
            
            <button 
              className="btn btn-primary h-14 flex-grow text-fs-base"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              <ShoppingCart size={20} className="mr-2" />
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
            
            <button 
              className={`w-14 h-14 rounded-r-md border-2 grid place-items-center transition-all ${wishlisted ? 'bg-error/10 border-error text-error shadow-[0_0_20px_rgba(239,68,68,0.2)]' : 'bg-surface border-border-2 text-text-2 hover:border-accent hover:text-text'}`}
              onClick={() => toggleItem(product)}
            >
              <Heart size={24} fill={wishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-sp-4 pt-sp-4">
            {[
              { icon: <Truck size={20} />, text: 'Free Shipping' },
              { icon: <RotateCcw size={20} />, text: '30-Day Returns' },
              { icon: <Shield size={20} />, text: '2-Year Warranty' }
            ].map((p, i) => (
              <div key={i} className="flex flex-col items-center gap-sp-2 text-center p-sp-4 rounded-r-lg bg-surface/30 border border-border">
                <div className="text-accent">{p.icon}</div>
                <span className="text-[10px] font-bold text-text-2 uppercase tracking-widest">{p.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-border mt-sp-20">
        <div className="flex gap-sp-10 border-b border-border">
          {productTabs.map(t => (
            <button 
              key={t}
              className={`py-sp-6 text-fs-sm font-bold uppercase tracking-[0.2em] relative transition-colors ${activeTab === t ? 'text-accent' : 'text-text-3 hover:text-text'}`}
              onClick={() => setActiveTab(t)}
            >
              {t} {t === 'reviews' && `(${productReviews.length})`}
              {activeTab === t && <div className="absolute bottom-0 left-0 w-full h-1 bg-accent rounded-t-full shadow-glow" />}
            </button>
          ))}
        </div>

        <div className="py-sp-10 animate-fade-in">
          {activeTab === 'details' && (
            <div className="max-w-[800px] space-y-sp-6">
              <p className="text-text-2 text-fs-lg leading-relaxed">{product.description}</p>
              <div className="flex flex-wrap gap-sp-3">
                {product.tags.map(t => <span key={t} className="px-sp-3 py-1 bg-surface border border-border text-fs-xs text-text-3 rounded-full font-semibold">#{t}</span>)}
              </div>
            </div>
          )}
          
          {activeTab === 'features' && (
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-sp-4 max-w-[800px]">
              {product.features.map((f, i) => (
                <li key={i} className="flex items-start gap-sp-3 p-sp-4 rounded-r-lg bg-surface border border-border">
                  <Check size={18} className="text-success flex-shrink-0 mt-1" />
                  <span className="text-text-2 text-fs-base">{f}</span>
                </li>
              ))}
            </ul>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-sp-8 max-w-[800px]">
              {productReviews.length === 0 ? (
                <div className="py-sp-10 text-center text-text-3 bg-surface rounded-r-xl border border-border">No reviews yet for this product.</div>
              ) : (
                productReviews.map(review => (
                  <div key={review.id} className="p-sp-8 bg-surface border border-border rounded-r-xl space-y-sp-4 hover:border-accent transition-colors">
                    <div className="flex justify-between items-start">
                      <div className="flex flex-col">
                        <span className="text-fs-base font-bold text-text">{review.userName}</span>
                        <span className="text-fs-xs text-text-3 font-semibold uppercase tracking-widest">{new Date(review.date).toLocaleDateString()}</span>
                      </div>
                      <StarRating rating={review.rating} />
                    </div>
                    <h4 className="text-fs-lg font-bold text-text">{review.title}</h4>
                    <p className="text-text-2 text-fs-base leading-relaxed">{review.body}</p>
                    <button className="flex items-center gap-sp-2 text-fs-xs font-bold text-text-3 hover:text-accent transition-colors uppercase tracking-widest">
                      Helpful ({review.helpful})
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-sp-20 pt-sp-20 border-t border-border">
          <h2 className="text-fs-3xl font-display font-bold mb-sp-10">You Might Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-sp-8">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
