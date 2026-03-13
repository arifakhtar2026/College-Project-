import { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, MapPin, Clock, Users, CreditCard, Shield, ArrowLeft, Leaf } from 'lucide-react';
import { DESTINATIONS } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI', icon: '📱' },
  { id: 'card', label: 'Credit/Debit Card', icon: '💳' },
  { id: 'netbanking', label: 'Net Banking', icon: '🏦' },
];

export default function BookingPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [destination, setDestination] = useState(null);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [bookingId, setBookingId] = useState(null);

  const [form, setForm] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ').slice(1).join(' ') || '',
    email: user?.email || '',
    phone: '',
    guests: parseInt(searchParams.get('guests')) || 1,
    date: searchParams.get('date') || '',
    specialRequests: '',
    paymentMethod: 'upi',
    upiId: '',
  });

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    const dest = DESTINATIONS.find(d => d._id === id);
    if (dest) setDestination(dest);
    else navigate('/explore');
  }, [id]);

  const subtotal = destination ? destination.price * form.guests : 0;
  const serviceFee = Math.round(subtotal * 0.05);
  const total = subtotal + serviceFee;

  const handleChange = (field, value) => setForm(f => ({ ...f, [field]: value }));

  const handleStep1 = (e) => {
    e.preventDefault();
    if (!form.date) { toast.error('Please select a travel date'); return; }
    setStep(2);
    window.scrollTo(0, 0);
  };

  const handleStep2 = (e) => {
    e.preventDefault();
    setStep(3);
    window.scrollTo(0, 0);
  };

  const handleConfirm = async () => {
    setLoading(true);
    // Simulate booking
    await new Promise(r => setTimeout(r, 2000));
    const bid = `VY${Date.now().toString().slice(-8)}`;
    setBookingId(bid);
    setStep(4);
    setLoading(false);
    toast.success('Booking confirmed! 🎉');
  };

  if (!destination) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen pt-20" style={{ background: 'var(--cream)' }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <button onClick={() => step > 1 ? setStep(s => s - 1) : navigate(`/destinations/${id}`)}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-6 transition-colors">
          <ArrowLeft size={16} />
          {step > 1 ? 'Back' : 'Back to destination'}
        </button>

        {step < 4 && (
          <>
            <h1 className="font-display text-2xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
              Complete Your Booking
            </h1>

            {/* Progress steps */}
            <div className="flex items-center gap-2 mb-8">
              {['Traveler Details', 'Payment', 'Confirm'].map((s, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      step > i + 1 ? 'bg-green-500 text-white' : step === i + 1 ? 'bg-forest-mid text-white' : 'bg-stone-200 text-gray-400'
                    }`}
                      style={{ background: step > i + 1 ? '#22c55e' : step === i + 1 ? 'var(--forest-mid)' : '#e5e7eb' }}>
                      {step > i + 1 ? <CheckCircle2 size={14} /> : i + 1}
                    </div>
                    <span className={`text-sm font-medium ${step === i + 1 ? 'text-gray-800' : 'text-gray-400'}`}>{s}</span>
                  </div>
                  {i < 2 && <div className="flex-1 h-px bg-stone-200 mx-1" style={{ minWidth: '20px' }} />}
                </div>
              ))}
            </div>
          </>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form area */}
          <div className="lg:col-span-2">
            {/* Step 1: Traveler details */}
            {step === 1 && (
              <form onSubmit={handleStep1} className="bg-white rounded-2xl p-6 border border-stone-100">
                <h2 className="font-semibold text-lg text-gray-800 mb-5">Traveler Information</h2>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">First Name</label>
                    <input type="text" required value={form.firstName}
                      onChange={e => handleChange('firstName', e.target.value)}
                      className="input-field" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Last Name</label>
                    <input type="text" required value={form.lastName}
                      onChange={e => handleChange('lastName', e.target.value)}
                      className="input-field" />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Email Address</label>
                  <input type="email" required value={form.email}
                    onChange={e => handleChange('email', e.target.value)}
                    className="input-field" />
                </div>

                <div className="mb-4">
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Phone Number</label>
                  <input type="tel" required value={form.phone} placeholder="+91 XXXXX XXXXX"
                    onChange={e => handleChange('phone', e.target.value)}
                    className="input-field" />
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Travel Date</label>
                    <input type="date" required value={form.date}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={e => handleChange('date', e.target.value)}
                      className="input-field" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Number of Guests</label>
                    <select value={form.guests} onChange={e => handleChange('guests', +e.target.value)} className="input-field">
                      {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>)}
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Special Requests (Optional)</label>
                  <textarea value={form.specialRequests}
                    onChange={e => handleChange('specialRequests', e.target.value)}
                    placeholder="Dietary requirements, accessibility needs, etc."
                    className="input-field resize-none" rows={3} />
                </div>

                <button type="submit" className="btn-primary w-full justify-center">
                  Continue to Payment
                </button>
              </form>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <form onSubmit={handleStep2} className="bg-white rounded-2xl p-6 border border-stone-100">
                <h2 className="font-semibold text-lg text-gray-800 mb-5">Payment Details</h2>

                <div className="mb-5">
                  <label className="block text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wide">Payment Method</label>
                  <div className="space-y-3">
                    {PAYMENT_METHODS.map(({ id: pid, label, icon }) => (
                      <label key={pid} className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                        form.paymentMethod === pid ? 'border-green-400 bg-green-50' : 'border-stone-200 hover:border-stone-300'
                      }`}>
                        <input type="radio" name="payment" value={pid}
                          checked={form.paymentMethod === pid}
                          onChange={e => handleChange('paymentMethod', e.target.value)}
                          className="text-green-500" />
                        <span className="text-xl">{icon}</span>
                        <span className="font-medium text-gray-700">{label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {form.paymentMethod === 'upi' && (
                  <div className="mb-5">
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">UPI ID</label>
                    <input type="text" value={form.upiId} placeholder="yourname@upi"
                      onChange={e => handleChange('upiId', e.target.value)}
                      className="input-field" />
                  </div>
                )}

                {form.paymentMethod === 'card' && (
                  <div className="space-y-4 mb-5">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Card Number</label>
                      <input type="text" placeholder="1234 5678 9012 3456" maxLength={19}
                        className="input-field" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Expiry</label>
                        <input type="text" placeholder="MM/YY" className="input-field" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">CVV</label>
                        <input type="text" placeholder="123" maxLength={3} className="input-field" />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-2 p-3 rounded-xl mb-5"
                  style={{ background: 'rgba(74,138,93,0.06)', border: '1px solid rgba(74,138,93,0.15)' }}>
                  <Shield size={16} style={{ color: 'var(--forest-light)', flexShrink: 0 }} />
                  <p className="text-xs text-gray-500">
                    Your payment is secured with 256-bit SSL encryption. We never store card details.
                  </p>
                </div>

                <button type="submit" className="btn-primary w-full justify-center">
                  Review Booking
                </button>
              </form>
            )}

            {/* Step 3: Confirm */}
            {step === 3 && (
              <div className="bg-white rounded-2xl p-6 border border-stone-100">
                <h2 className="font-semibold text-lg text-gray-800 mb-5">Review & Confirm</h2>

                <div className="space-y-3 mb-6">
                  {[
                    { label: 'Traveler', value: `${form.firstName} ${form.lastName}` },
                    { label: 'Email', value: form.email },
                    { label: 'Phone', value: form.phone },
                    { label: 'Travel Date', value: new Date(form.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) },
                    { label: 'Guests', value: `${form.guests} person${form.guests > 1 ? 's' : ''}` },
                    { label: 'Payment', value: PAYMENT_METHODS.find(p => p.id === form.paymentMethod)?.label },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between py-2 border-b border-stone-50">
                      <span className="text-sm text-gray-500">{label}</span>
                      <span className="text-sm font-medium text-gray-800">{value}</span>
                    </div>
                  ))}
                </div>

                {form.specialRequests && (
                  <div className="p-3 rounded-xl bg-stone-50 mb-5">
                    <p className="text-xs text-gray-500 mb-1">Special Requests:</p>
                    <p className="text-sm text-gray-700">{form.specialRequests}</p>
                  </div>
                )}

                <button onClick={handleConfirm} disabled={loading}
                  className="btn-primary w-full justify-center text-base">
                  {loading ? (
                    <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing...</>
                  ) : (
                    `Confirm & Pay ₹${total.toLocaleString()}`
                  )}
                </button>
              </div>
            )}

            {/* Step 4: Success */}
            {step === 4 && (
              <div className="bg-white rounded-2xl p-8 border border-stone-100 text-center">
                <div className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center animate-pulse-green"
                  style={{ background: 'rgba(34,197,94,0.12)' }}>
                  <CheckCircle2 size={40} className="text-green-500" />
                </div>
                <h2 className="font-display text-2xl font-bold text-gray-900 mb-2"
                  style={{ fontFamily: 'Playfair Display, serif' }}>
                  Booking Confirmed! 🎉
                </h2>
                <p className="text-gray-500 mb-2">Your adventure awaits!</p>
                <p className="text-sm font-mono bg-stone-50 inline-block px-4 py-2 rounded-lg text-gray-700 mb-6">
                  Booking ID: <strong>{bookingId}</strong>
                </p>
                <div className="p-4 rounded-xl mb-6 text-left"
                  style={{ background: 'rgba(74,138,93,0.06)', border: '1px solid rgba(74,138,93,0.15)' }}>
                  <div className="flex items-center gap-2 mb-2">
                    <Leaf size={16} style={{ color: 'var(--forest-light)' }} />
                    <p className="text-sm font-semibold" style={{ color: 'var(--forest-mid)' }}>Your Green Impact</p>
                  </div>
                  <p className="text-sm text-gray-600">
                    VanaYatra will plant <strong>1 tree</strong> in your name and offset{' '}
                    <strong>{destination.carbonFootprint}kg CO₂</strong> from this journey.
                    Thank you for traveling responsibly! 🌿
                  </p>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => navigate('/dashboard?tab=bookings')}
                    className="flex-1 btn-primary justify-center">
                    View My Bookings
                  </button>
                  <button onClick={() => navigate('/explore')}
                    className="flex-1 py-3 px-4 rounded-lg border border-stone-200 text-sm font-medium hover:bg-stone-50 transition-colors">
                    Explore More
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order summary */}
          {step < 4 && (
            <div className="lg:col-span-1">
              <div className="sticky top-24 rounded-2xl bg-white p-5 border border-stone-100">
                <h3 className="font-semibold text-gray-800 mb-4">Order Summary</h3>

                {/* Destination mini card */}
                <div className="flex gap-3 mb-4">
                  <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                    <img src={destination.images?.[0]} alt={destination.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-gray-800 leading-snug">{destination.name}</p>
                    <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                      <MapPin size={11} />
                      <span>{destination.state}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                      <Clock size={11} />
                      <span>{destination.duration}</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-stone-100 pt-4 space-y-2.5 text-sm">
                  <div className="flex justify-between text-gray-500">
                    <span>₹{destination.price.toLocaleString()} × {form.guests}</span>
                    <span>₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Service fee (5%)</span>
                    <span>₹{serviceFee.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-bold text-gray-900 pt-2 border-t border-stone-100">
                    <span>Total</span>
                    <span>₹{total.toLocaleString()}</span>
                  </div>
                </div>

                <div className="mt-4 p-3 rounded-xl" style={{ background: 'rgba(74,138,93,0.06)' }}>
                  <p className="text-xs text-center" style={{ color: 'var(--forest-light)' }}>
                    🌿 1 tree planted · Carbon offset included
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
