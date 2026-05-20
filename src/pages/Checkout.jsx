import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  ShoppingBag, 
  CreditCard, 
  Truck, 
  User, 
  MapPin, 
  CheckCircle2, 
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { apiFetch } from '../utils/api';

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, activeRestaurant, cartTotalCost, clearCart } = useCart();

  const [customerName, setCustomerName] = useState(localStorage.getItem('registered_name') || '');
  const [address, setAddress] = useState('104 Baker Street, London');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('***');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  const subtotal = cartTotalCost;
  const serviceFee = cart.length > 0 ? 1.50 : 0;
  const totalBill = subtotal + serviceFee;

  // Real-time polling for order status
  useEffect(() => {
    let interval;
    if (isSuccess && placedOrder) {
      interval = setInterval(async () => {
        try {
          const res = await apiFetch(`/api/orders/${placedOrder.id}`);
          if (res.ok) {
            const data = await res.json();
            setPlacedOrder(data);
            if (data.status === 'Completed' || data.status === 'Rejected') {
              clearInterval(interval);
            }
          }
        } catch (err) {
          console.error("Polling error:", err);
        }
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isSuccess, placedOrder?.id]);

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!customerName.trim()) {
      setError('Please provide your name.');
      return;
    }
    if (!address.trim()) {
      setError('Please provide a delivery address.');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const orderPayload = {
        restaurant_id: activeRestaurant.id,
        customer_name: customerName,
        total_cost: totalBill,
        items: cart.map((item) => ({
          menu_item_id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        }))
      };

      const response = await apiFetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderPayload)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to place the order.');
      }

      const orderData = await response.json();
      setPlacedOrder(orderData);
      setIsSuccess(true);
      clearCart(); // Wipes cart globally and in localStorage
    } catch (err) {
      setError(err.message || 'An error occurred while submitting order.');
    } finally {
      setLoading(false);
    }
  };

  // Success Screen Stage
  if (isSuccess && placedOrder) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans py-12 px-4 justify-center items-center animate-fadeIn">
        <div className="max-w-xl w-full bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl p-8 md:p-10 space-y-8 text-center animate-scaleUp">
          
          {/* Confirmed Icon */}
          <div className="mx-auto w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/10">
            <CheckCircle2 size={40} className="animate-pulse" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight">Order Confirmed!</h1>
            <p className="text-slate-400 text-xs md:text-sm font-semibold">
              Thank you, <span className="text-slate-900 font-bold">{placedOrder.customer_name}</span>. Your meal is being prepared!
            </p>
          </div>

          {/* Receipt Info Card */}
          <div className="bg-slate-50 rounded-3xl p-6 text-left border border-slate-100 divide-y divide-slate-200/60 text-xs space-y-4">
            <div className="grid grid-cols-2 gap-y-2 pb-4 font-bold text-slate-500">
              <span>Order ID</span>
              <span className="text-slate-800 text-right">#BS-00{placedOrder.id}</span>
              <span>Kitchen</span>
              <span className="text-slate-800 text-right">{activeRestaurant?.name || 'Partner Kitchen'}</span>
              <span>Time placed</span>
              <span className="text-slate-800 text-right">{placedOrder.created_at}</span>
              <span>Delivery location</span>
              <span className="text-slate-800 text-right truncate" title={address}>{address}</span>
            </div>

            <div className="pt-4 space-y-2">
              <span className="font-extrabold text-slate-400 uppercase tracking-wider text-[10px]">Items Summary</span>
              {placedOrder.items.map((item) => (
                <div key={item.id} className="flex justify-between font-bold text-slate-700">
                  <span>{item.quantity}x {item.name}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="flex justify-between font-black text-slate-900 text-sm border-t border-slate-200/60 pt-3 mt-2">
                <span>Total Charge</span>
                <span className="text-brand-accent">${placedOrder.total_cost.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Delivery tracking status visualization */}
          <div className="space-y-4 bg-slate-50 p-6 rounded-3xl border border-slate-100">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-slate-700">Order Status: <span className={placedOrder.status === 'Rejected' ? 'text-rose-500' : 'text-brand-accent'}>{placedOrder.status}</span></span>
              <span className="text-slate-400 font-medium">
                {placedOrder.status === 'Placed' || placedOrder.status === 'Pending' ? 'Waiting for restaurant...' : 
                 placedOrder.status === 'Preparing' ? 'Estimated arrival: 25-35 mins' : 
                 placedOrder.status === 'Ready' ? 'On the way! 5-10 mins' : 
                 placedOrder.status === 'Rejected' ? 'Order canceled' : 'Delivered! Enjoy.'}
              </span>
            </div>
            
            <div className="relative py-2">
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 -translate-y-1/2 rounded-full"></div>
              <div 
                className={`absolute top-1/2 left-0 h-1 -translate-y-1/2 rounded-full transition-all duration-1000 ease-out ${placedOrder.status === 'Rejected' ? 'bg-rose-500' : 'bg-brand-accent'}`}
                style={{ width: 
                  placedOrder.status === 'Placed' || placedOrder.status === 'Pending' ? '25%' : 
                  placedOrder.status === 'Preparing' ? '50%' : 
                  placedOrder.status === 'Ready' ? '75%' : 
                  placedOrder.status === 'Completed' ? '100%' : '100%' 
                }}
              ></div>
              
              <div className="relative flex justify-between text-[10px] font-bold text-slate-400">
                <span className={placedOrder.status === 'Placed' || placedOrder.status === 'Pending' ? 'text-brand-accent' : 'text-slate-600'}>
                  {placedOrder.status === 'Placed' || placedOrder.status === 'Pending' ? '✓ Placed' : 'Placed'}
                </span>
                <span className={placedOrder.status === 'Preparing' ? 'text-brand-accent' : placedOrder.status === 'Ready' || placedOrder.status === 'Completed' ? 'text-slate-600' : 'text-slate-400'}>
                  {placedOrder.status === 'Preparing' ? '✓ Preparing' : 'Preparing'}
                </span>
                <span className={placedOrder.status === 'Ready' ? 'text-brand-accent' : placedOrder.status === 'Completed' ? 'text-slate-600' : 'text-slate-400'}>
                  {placedOrder.status === 'Ready' ? '✓ Delivering' : 'Delivering'}
                </span>
                <span className={placedOrder.status === 'Completed' ? 'text-brand-accent' : 'text-slate-400'}>
                  {placedOrder.status === 'Completed' ? '✓ Delivered' : 'Delivered'}
                </span>
              </div>
            </div>
          </div>

          <button 
            onClick={() => navigate('/customer-dashboard')}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm py-4 rounded-2xl transition-all shadow-md"
          >
            Go Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Empty cart fallback
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans py-12 px-4 justify-center items-center animate-fadeIn">
        <div className="max-w-md w-full bg-white rounded-[2rem] border border-slate-100 shadow-xl p-8 text-center space-y-6">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
            <ShoppingBag size={28} />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-extrabold text-slate-900">Your basket is empty</h2>
            <p className="text-slate-400 text-xs font-semibold leading-relaxed">
              You must add some delicious items to your shopping cart before finalizing checkout.
            </p>
          </div>
          <button 
            onClick={() => navigate('/customer-dashboard')}
            className="w-full bg-brand-accent hover:bg-brand-accentHover text-white font-bold py-3 px-6 rounded-2xl transition-all shadow-md"
          >
            Explore Restaurants
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans pb-12 animate-fadeIn">
      
      {/* Checkout Navbar */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-100 px-4 lg:px-8 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-slate-600 hover:text-brand-accent font-bold text-sm bg-slate-100 hover:bg-slate-200/50 py-2.5 px-4 rounded-xl transition-all"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Back</span>
          </button>
          
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/customer-dashboard')}>
            <span className="bg-gradient-to-r from-brand-accent to-brand-600 text-white font-black text-xl p-2 rounded-xl shadow-md">
              BS
            </span>
            <span className="font-extrabold text-xl tracking-tight text-slate-900 hidden xs:inline">
              Bite<span className="text-brand-accent">Swift</span>
            </span>
          </div>

          <div className="w-10"></div> {/* Spacer for symmetry */}
        </div>
      </header>

      {/* Main Form container */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 lg:px-8 py-8">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-8">Secure Checkout</h1>

        {error && (
          <div className="bg-red-50 text-red-500 border border-red-100 p-4 rounded-2xl mb-6 text-sm font-bold flex items-center gap-2">
            <span>⚠</span> {error}
          </div>
        )}

        <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left: Input Details Form */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Delivery address details card */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2 border-b border-slate-50 pb-4">
                <Truck size={18} className="text-brand-accent" />
                Delivery Information
              </h2>

              <div className="space-y-4">
                {/* Customer Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                    <User size={12} /> Contact Name
                  </label>
                  <input 
                    type="text" 
                    placeholder="Enter recipient's name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                    className="w-full bg-slate-50 border border-slate-100 focus:border-brand-200 focus:bg-white text-slate-800 placeholder-slate-400 outline-none text-sm font-bold p-3.5 rounded-2xl transition-all"
                  />
                </div>

                {/* Delivery Address */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                    <MapPin size={12} /> Shipping Address
                  </label>
                  <input 
                    type="text" 
                    placeholder="Enter delivery address details"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                    className="w-full bg-slate-50 border border-slate-100 focus:border-brand-200 focus:bg-white text-slate-800 placeholder-slate-400 outline-none text-sm font-bold p-3.5 rounded-2xl transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Payment selections card */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2 border-b border-slate-50 pb-4">
                <CreditCard size={18} className="text-brand-accent" />
                Payment Method
              </h2>

              {/* Payment selector row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Card Selection */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`flex flex-col items-center justify-center p-4 border rounded-2xl gap-2 font-bold text-xs transition-all ${
                    paymentMethod === 'card' 
                      ? 'border-brand-accent bg-brand-accent/5 text-brand-accent shadow-sm'
                      : 'border-slate-100 hover:border-slate-200 text-slate-600 bg-white'
                  }`}
                >
                  <CreditCard size={20} />
                  <span>Credit/Debit Card</span>
                </button>

                {/* COD Selection */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`flex flex-col items-center justify-center p-4 border rounded-2xl gap-2 font-bold text-xs transition-all ${
                    paymentMethod === 'cod' 
                      ? 'border-brand-accent bg-brand-accent/5 text-brand-accent shadow-sm'
                      : 'border-slate-100 hover:border-slate-200 text-slate-600 bg-white'
                  }`}
                >
                  <Truck size={20} />
                  <span>Cash on Delivery</span>
                </button>

                {/* PayPal Selection */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('paypal')}
                  className={`flex flex-col items-center justify-center p-4 border rounded-2xl gap-2 font-bold text-xs transition-all ${
                    paymentMethod === 'paypal' 
                      ? 'border-brand-accent bg-brand-accent/5 text-brand-accent shadow-sm'
                      : 'border-slate-100 hover:border-slate-200 text-slate-600 bg-white'
                  }`}
                >
                  <ShoppingBag size={20} />
                  <span>PayPal</span>
                </button>
              </div>

              {/* Conditional Card detail input displays */}
              {paymentMethod === 'card' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 border border-slate-100 p-5 rounded-2xl animate-fadeIn">
                  <div className="sm:col-span-3 space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Card Number</label>
                    <input 
                      type="text" 
                      value={cardNumber} 
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-white border border-slate-200 focus:border-brand-200 text-slate-800 text-xs font-bold p-3 rounded-xl outline-none" 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Expiration Date</label>
                    <input 
                      type="text" 
                      value={cardExpiry} 
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full bg-white border border-slate-200 focus:border-brand-200 text-slate-800 text-xs font-bold p-3 rounded-xl outline-none" 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">CVV Code</label>
                    <input 
                      type="text" 
                      value={cardCvv} 
                      onChange={(e) => setCardCvv(e.target.value)}
                      className="w-full bg-white border border-slate-200 focus:border-brand-200 text-slate-800 text-xs font-bold p-3 rounded-xl outline-none" 
                    />
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Right: Checkout invoice receipt overview */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-6 lg:sticky lg:top-24">
            <h3 className="text-lg font-extrabold text-slate-900 border-b border-slate-50 pb-4 flex items-center gap-2">
              <ShoppingBag size={18} className="text-brand-accent" />
              Order Invoice
            </h3>

            <div className="space-y-4">
              {/* Item rows */}
              <div className="max-h-60 overflow-y-auto divide-y divide-slate-100 pr-1">
                {cart.map((item) => (
                  <div key={item.id} className="py-3 flex justify-between text-xs font-bold gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-slate-800 truncate">{item.name}</p>
                      <p className="text-slate-400 font-medium">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-slate-900 font-extrabold text-right shrink-0">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Subtotal tallies */}
              <div className="border-t border-slate-100 pt-4 space-y-2.5 text-xs font-semibold text-slate-500">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-slate-800 font-bold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery fee</span>
                  <span className="text-emerald-500 font-extrabold">FREE</span>
                </div>
                <div className="flex justify-between">
                  <span>Service Tax & Fees</span>
                  <span className="text-slate-800 font-bold">${serviceFee.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between text-sm font-black text-slate-900 border-t border-slate-100 pt-3.5">
                  <span>Grand Total</span>
                  <span className="text-brand-accent text-base">${totalBill.toFixed(2)}</span>
                </div>
              </div>

              {/* Submit Trigger */}
              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-brand-accent hover:bg-brand-accentHover disabled:bg-brand-200 text-white font-extrabold text-sm py-4 rounded-2xl transition-all shadow-md flex items-center justify-center gap-2 hover:shadow-brand-accent/25 focus:outline-none"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Placing Order...
                  </>
                ) : (
                  'Place Order'
                )}
              </button>
            </div>
          </div>

        </form>
      </main>

    </div>
  );
}
