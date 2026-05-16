import React from 'react';
import { Link } from 'react-router-dom';
import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useUIStore } from '../../store/uiStore';
import { formatCurrency } from '../../utils/format';

const CartDrawer: React.FC = () => {
  const { isCartOpen, setCartOpen } = useUIStore();
  const { items, removeItem, updateQuantity, getSubtotal } = useCartStore();

  if (!isCartOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm animate-fade-in" 
        onClick={() => setCartOpen(false)} 
      />
      
      <div className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-bg-2 border-l border-border shadow-2xl z-[110] flex flex-col animate-slide-in-right">
        <div className="flex items-center justify-between p-sp-6 border-b border-border bg-bg-3">
          <h2 className="text-fs-lg font-bold">Your Cart ({items.length})</h2>
          <button 
            className="p-2 rounded-r-md text-text-2 hover:bg-surface hover:text-text transition-all" 
            onClick={() => setCartOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-sp-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-sp-4">
              <div className="w-16 h-16 bg-surface-2 rounded-full grid place-items-center text-text-3 mb-sp-2">
                <ShoppingBag size={32} />
              </div>
              <h3 className="text-fs-xl font-bold">Your cart is empty</h3>
              <p className="text-text-2 max-w-[240px]">Looks like you haven't added anything yet. Discover something new today!</p>
              <Link
                to="/shop"
                className="btn btn-primary mt-sp-4"
                onClick={() => setCartOpen(false)}
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <ul className="space-y-sp-6">
              {items.map((item) => {
                const key = `${item.product.id}-${item.selectedSize || ''}-${item.selectedColor || ''}`;
                return (
                  <li key={key} className="flex gap-sp-4 items-start">
                    <div className="w-20 h-20 bg-surface rounded-r-md overflow-hidden flex-shrink-0">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-grow flex flex-col gap-1">
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="text-fs-sm font-bold text-text leading-tight line-clamp-2 hover:text-accent transition-colors">
                          <Link to={`/product/${item.product.id}`} onClick={() => setCartOpen(false)}>
                            {item.product.name}
                          </Link>
                        </h4>
                        <button
                          className="text-text-3 hover:text-error transition-colors p-1"
                          onClick={() => removeItem(item.product.id, item.selectedSize, item.selectedColor)}
                        >
                          <X size={14} />
                        </button>
                      </div>
                      
                      <div className="flex gap-sp-4 text-[10px] text-text-2 uppercase tracking-widest font-bold">
                        {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                        {item.selectedColor && (
                          <span className="flex items-center gap-1">
                            Color: 
                            <span 
                              className="w-2 h-2 rounded-full" 
                              style={{ background: item.product.colors?.find(c => c.name === item.selectedColor)?.hex }} 
                            />
                            {item.selectedColor}
                          </span>
                        )}
                      </div>
                      
                      <div className="flex justify-between items-center mt-sp-2">
                        <div className="flex items-center bg-surface border border-border-2 rounded-r-md h-8">
                          <button
                            className="w-8 h-full flex items-center justify-center text-text-2 hover:bg-surface-2 transition-colors"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.selectedSize, item.selectedColor)}
                          >
                            <Minus size={10} />
                          </button>
                          <span className="w-8 text-center text-fs-xs font-bold">{item.quantity}</span>
                          <button
                            className="w-8 h-full flex items-center justify-center text-text-2 hover:bg-surface-2 transition-colors"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.selectedSize, item.selectedColor)}
                          >
                            <Plus size={10} />
                          </button>
                        </div>
                        <div className="text-fs-sm font-bold text-accent">
                          {formatCurrency(item.product.price * item.quantity)}
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-sp-6 border-t border-border bg-bg-3 space-y-sp-4 shadow-[0_-10px_20px_rgba(0,0,0,0.2)]">
            <div className="flex justify-between items-end">
              <span className="text-fs-sm font-bold text-text-2 uppercase tracking-widest">Subtotal</span>
              <span className="text-fs-xl font-extrabold text-text">{formatCurrency(getSubtotal())}</span>
            </div>
            <p className="text-[10px] text-text-3 text-center uppercase tracking-widest font-bold">Shipping & taxes calculated at checkout.</p>
            <Link
              to="/cart"
              className="btn btn-primary w-full py-sp-4"
              onClick={() => setCartOpen(false)}
            >
              Go to Cart <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
