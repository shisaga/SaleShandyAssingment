import React, { useState } from 'react';
import { CreditCard, MapPin, Check } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useOrderStore } from '../../store/orderStore';
import { useUIStore } from '../../store/uiStore';
import { formatCurrency } from '../../utils/format';
import Modal from '../ui/Modal';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const { items, getSubtotal, getTotal, clearCart } = useCartStore();
  const { addOrder } = useOrderStore();
  const { addToast } = useUIStore();

  const [step, setStep] = useState(1);
  const [address, setAddress] = useState({
    fullName: '',
    line1: '',
    city: '',
    state: '',
    zip: '',
    country: 'USA',
  });
  const [paymentMethod, setPaymentMethod] = useState('credit_card');

  const subtotal = getSubtotal();
  const shipping = subtotal > 75 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = getTotal();

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handlePlaceOrder = () => {
    addOrder(items, subtotal, shipping, tax, total, address, paymentMethod);
    clearCart();
    addToast('success', 'Order placed successfully! Check your account for status.');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Checkout" width="600px">
      <div className="flex justify-between mb-sp-8 px-sp-4 relative">
        <div className="absolute top-1/2 left-sp-8 right-sp-8 h-0.5 bg-border -translate-y-1/2 z-0" />
        
        {[1, 2, 3].map((s) => (
          <div key={s} className="relative z-10 flex flex-col items-center gap-2">
            <div className={`w-8 h-8 rounded-full grid place-items-center text-fs-xs font-bold border-2 transition-all ${step >= s ? 'bg-accent border-accent text-white' : 'bg-bg-3 border-border text-text-3'}`}>
              {s}
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-widest ${step >= s ? 'text-accent' : 'text-text-3'}`}>
              {s === 1 ? 'Shipping' : s === 2 ? 'Payment' : 'Confirm'}
            </span>
          </div>
        ))}
      </div>

      <div className="animate-fade-in">
        {step === 1 && (
          <div className="space-y-sp-6">
            <h3 className="flex items-center gap-sp-2 text-fs-lg font-bold"><MapPin size={18} /> Shipping Address</h3>
            <div className="grid grid-cols-1 gap-sp-4">
              <div className="flex flex-col gap-sp-2">
                <label className="text-fs-sm font-medium text-text-2">Full Name</label>
                <input type="text" name="fullName" className="input" value={address.fullName} onChange={handleAddressChange} required placeholder="John Doe" />
              </div>
              <div className="flex flex-col gap-sp-2">
                <label className="text-fs-sm font-medium text-text-2">Address Line 1</label>
                <input type="text" name="line1" className="input" value={address.line1} onChange={handleAddressChange} required placeholder="123 Luxury Ave" />
              </div>
              <div className="grid grid-cols-2 gap-sp-4">
                <div className="flex flex-col gap-sp-2">
                  <label className="text-fs-sm font-medium text-text-2">City</label>
                  <input type="text" name="city" className="input" value={address.city} onChange={handleAddressChange} required placeholder="New York" />
                </div>
                <div className="flex flex-col gap-sp-2">
                  <label className="text-fs-sm font-medium text-text-2">ZIP Code</label>
                  <input type="text" name="zip" className="input" value={address.zip} onChange={handleAddressChange} required placeholder="10001" />
                </div>
              </div>
              <button 
                className="btn btn-primary w-full mt-sp-4" 
                onClick={handleNext} 
                disabled={!address.fullName || !address.line1}
              >
                Next: Payment Method
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-sp-6">
            <h3 className="flex items-center gap-sp-2 text-fs-lg font-bold"><CreditCard size={18} /> Payment Method</h3>
            <div className="flex flex-col gap-sp-3">
              {[
                { id: 'credit_card', label: 'Credit or Debit Card', icon: '💳' },
                { id: 'paypal', label: 'PayPal Checkout', icon: '🅿️' },
                { id: 'apple_pay', label: 'Apple Pay', icon: '🍎' }
              ].map(method => (
                <label 
                  key={method.id}
                  className={`flex items-center justify-between p-sp-4 rounded-r-md border cursor-pointer transition-all ${paymentMethod === method.id ? 'bg-accent/5 border-accent shadow-glow' : 'bg-surface border-border hover:border-border-2'}`}
                >
                  <div className="flex items-center gap-sp-3">
                    <input 
                      type="radio" 
                      name="payment" 
                      className="accent-accent"
                      checked={paymentMethod === method.id} 
                      onChange={() => setPaymentMethod(method.id)} 
                    />
                    <span className="text-fs-sm font-semibold">{method.label}</span>
                  </div>
                  <span>{method.icon}</span>
                </label>
              ))}
            </div>
            <div className="flex gap-sp-4 mt-sp-8">
              <button className="btn btn-ghost flex-1" onClick={handleBack}>Back</button>
              <button className="btn btn-primary flex-1" onClick={handleNext}>Next: Confirm</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-sp-6">
            <h3 className="flex items-center gap-sp-2 text-fs-lg font-bold"><Check size={18} /> Order Summary</h3>
            <div className="bg-surface p-sp-6 rounded-r-md space-y-sp-3 border border-border">
              <div className="flex justify-between text-text-2 text-fs-sm">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-text-2 text-fs-sm">
                <span>Shipping</span>
                <span>{formatCurrency(shipping)}</span>
              </div>
              <div className="flex justify-between text-text-2 text-fs-sm">
                <span>Tax</span>
                <span>{formatCurrency(tax)}</span>
              </div>
              <div className="flex justify-between pt-sp-4 border-t border-border text-fs-xl font-bold text-text">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>
            
            <div className="p-sp-4 bg-bg-2 rounded-r-md border border-border text-fs-sm space-y-sp-2">
              <p className="text-text-2"><strong>Shipping to:</strong> {address.fullName}, {address.line1}, {address.city}, {address.zip}</p>
              <p className="text-text-2"><strong>Payment Method:</strong> {paymentMethod.replace('_', ' ').toUpperCase()}</p>
            </div>

            <div className="flex gap-sp-4 mt-sp-8">
              <button className="btn btn-ghost flex-1" onClick={handleBack}>Back</button>
              <button className="btn btn-primary flex-1" onClick={handlePlaceOrder}>Place Order</button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default CheckoutModal;
