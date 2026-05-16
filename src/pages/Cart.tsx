import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { formatCurrency } from '../utils/format';
import CheckoutModal from '../components/cart/CheckoutModal';

const Cart: React.FC = () => {
  const { items, updateQuantity, removeItem, getSubtotal, getTotal } = useCartStore();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const subtotal = getSubtotal();
  const shipping = subtotal > 75 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = getTotal();

  if (items.length === 0) {
    return (
      <div className="container flex flex-col items-center justify-center min-h-[50vh] text-center gap-sp-4 py-sp-20">
        <div className="w-20 h-20 bg-surface-2 rounded-full grid place-items-center text-text-3 mb-sp-4">
          <ShoppingBag size={40} />
        </div>
        <h2 className="text-fs-2xl font-bold">Your cart is empty</h2>
        <p className="text-text-2 max-w-[320px]">Looks like you haven't added anything to your cart yet. Discover something new today!</p>
        <Link to="/shop" className="btn btn-primary btn-lg mt-sp-4">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-sp-8 md:py-sp-16">
      <h1 className="text-fs-3xl font-display font-bold mb-sp-10">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-sp-12 items-start">
        <div className="flex-grow w-full space-y-sp-6">
          <div className="hidden md:grid grid-cols-[3fr_1fr_1fr] pb-sp-4 border-b border-border text-fs-xs font-bold text-text-3 uppercase tracking-widest">
            <div>Product</div>
            <div className="text-center">Quantity</div>
            <div className="text-right">Total</div>
          </div>

          <div className="divide-y divide-border">
            {items.map((item) => {
              const key = `${item.product.id}-${item.selectedSize || ''}-${item.selectedColor || ''}`;
              return (
                <div key={key} className="grid grid-cols-1 md:grid-cols-[3fr_1fr_1fr] items-center py-sp-6 gap-sp-6">
                  <div className="flex gap-sp-6">
                    <div className="w-24 h-24 flex-shrink-0 bg-surface rounded-r-md overflow-hidden">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-text-3 uppercase tracking-widest mb-1">{item.product.brand}</span>
                      <Link to={`/product/${item.product.id}`} className="text-fs-base font-bold text-text hover:text-accent transition-colors mb-sp-2">
                        {item.product.name}
                      </Link>
                      <div className="flex gap-sp-4 text-fs-xs text-text-2">
                        {item.selectedSize && <span>Size: <span className="text-text font-semibold">{item.selectedSize}</span></span>}
                        {item.selectedColor && <span>Color: <span className="text-text font-semibold">{item.selectedColor}</span></span>}
                      </div>
                      <div className="md:hidden mt-sp-3 font-bold text-accent">
                        {formatCurrency(item.product.price)}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-row md:flex-col items-center md:items-center justify-between gap-sp-4">
                    <div className="flex items-center bg-surface border border-border-2 rounded-r-md h-10 overflow-hidden">
                      <button 
                        className="w-10 h-full flex items-center justify-center text-text-2 hover:bg-surface-2 hover:text-text transition-colors"
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.selectedSize, item.selectedColor)}
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center font-bold">{item.quantity}</span>
                      <button 
                        className="w-10 h-full flex items-center justify-center text-text-2 hover:bg-surface-2 hover:text-text transition-colors"
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.selectedSize, item.selectedColor)}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button 
                      className="flex items-center gap-sp-2 text-fs-xs text-text-3 hover:text-error transition-colors"
                      onClick={() => removeItem(item.product.id, item.selectedSize, item.selectedColor)}
                    >
                      <Trash2 size={16} /> <span className="font-semibold uppercase tracking-wider">Remove</span>
                    </button>
                  </div>

                  <div className="hidden md:block text-right text-fs-lg font-bold text-text">
                    {formatCurrency(item.product.price * item.quantity)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <aside className="w-full lg:w-[380px] bg-surface border border-border rounded-r-xl p-sp-8 sticky top-24">
          <h2 className="text-fs-xl font-bold mb-sp-8">Order Summary</h2>
          
          <div className="space-y-sp-4 mb-sp-8">
            <div className="flex justify-between text-text-2">
              <span>Subtotal</span>
              <span className="text-text font-semibold">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-text-2">
              <span>Shipping</span>
              <span className="text-text font-semibold">{shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
            </div>
            <div className="flex justify-between text-text-2">
              <span>Estimated Tax</span>
              <span className="text-text font-semibold">{formatCurrency(tax)}</span>
            </div>
          </div>
          
          <div className="border-t border-border pt-sp-6 mb-sp-8">
            <div className="flex justify-between items-end">
              <span className="text-fs-base font-bold">Total</span>
              <span className="text-fs-3xl font-extrabold text-text leading-none">{formatCurrency(total)}</span>
            </div>
          </div>

          <button 
            className="btn btn-primary btn-lg w-full"
            onClick={() => setIsCheckoutOpen(true)}
          >
            Proceed to Checkout <ArrowRight size={18} className="ml-2" />
          </button>

          <p className="mt-sp-6 text-fs-xs text-text-3 text-center">
            Prices include VAT where applicable. Free shipping on orders over $75.
          </p>
        </aside>
      </div>

      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
      />
    </div>
  );
};

export default Cart;
