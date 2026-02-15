
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { MapPin, CreditCard, ChevronLeft, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

const Checkout: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const { cart, totalAmount, clearCart } = useCart();
  const navigate = useNavigate();

  const [address, setAddress] = useState(user?.address || '');
  const [phoneNumber, setPhoneNumber] = useState(user?.phoneNumber || '');
  const [paymentMethod, setPaymentMethod] = useState<'Cash on Delivery' | 'PhonePe' | 'Google Pay' | 'Paytm'>('Cash on Delivery');
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address || !phoneNumber) {
      toast.error("Please provide address and phone number");
      return;
    }

    setIsProcessing(true);
    // Update user profile if changed
    await updateProfile({ address, phoneNumber });

    // Simulate order placement
    setTimeout(() => {
      const orderId = 'ORD' + Math.floor(Math.random() * 100000);
      toast.success("Order placed successfully!");
      clearCart();
      setIsProcessing(false);
      navigate('/orders');
    }, 2000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-fadeIn">
      <button onClick={() => navigate(-1)} className="flex items-center space-x-2 text-gray-500 hover:text-gray-800 transition">
        <ChevronLeft className="h-5 w-5" />
        <span className="font-medium">Back to Cart</span>
      </button>

      <h1 className="text-3xl font-black text-gray-800">Checkout</h1>

      <form onSubmit={handlePlaceOrder} className="space-y-6">
        {/* Delivery Details */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 text-orange-600 font-bold">
            <MapPin className="h-5 w-5" />
            <h2>Delivery Details</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">Full Name</label>
              <input 
                type="text" 
                value={user?.displayName} 
                readOnly
                className="w-full bg-gray-50 border-none rounded-xl py-3 px-4 text-gray-500 cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">Phone Number *</label>
              <input 
                type="tel" 
                required
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="Enter 10 digit mobile number"
                className="w-full bg-gray-100 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-orange-500 transition"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">Delivery Address *</label>
              <textarea 
                required
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House No, Street, Landmark, Area..."
                className="w-full bg-gray-100 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-orange-500 transition resize-none"
              ></textarea>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 text-orange-600 font-bold">
            <CreditCard className="h-5 w-5" />
            <h2>Select Payment Method</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {['Cash on Delivery', 'PhonePe', 'Google Pay', 'Paytm'].map((method) => (
              <label 
                key={method}
                className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition ${paymentMethod === method ? 'border-orange-500 bg-orange-50' : 'border-gray-100 hover:bg-gray-50'}`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === method ? 'border-orange-500' : 'border-gray-300'}`}>
                    {paymentMethod === method && <div className="w-2.5 h-2.5 bg-orange-500 rounded-full"></div>}
                  </div>
                  <span className={`font-semibold ${paymentMethod === method ? 'text-orange-900' : 'text-gray-700'}`}>{method}</span>
                </div>
                {paymentMethod === method && <CheckCircle2 className="h-5 w-5 text-orange-500" />}
                <input type="radio" name="payment" className="hidden" onChange={() => setPaymentMethod(method as any)} />
              </label>
            ))}
          </div>
        </div>

        {/* Final Order Button */}
        <div className="sticky bottom-6 z-10 bg-white p-4 rounded-2xl shadow-2xl border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm font-medium">Total Amount</p>
            <p className="text-2xl font-black text-gray-800">₹{totalAmount}</p>
          </div>
          <button 
            type="submit"
            disabled={isProcessing}
            className="bg-orange-500 text-white px-10 py-4 rounded-xl font-bold hover:bg-orange-600 transition disabled:opacity-50 disabled:cursor-not-allowed min-w-[180px]"
          >
            {isProcessing ? 'Processing...' : 'Place Order'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
