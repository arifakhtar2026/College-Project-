import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { User, Heart, BookOpen, Settings, MapPin, Star, Clock, CheckCircle2, XCircle, Calendar, Leaf } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { DESTINATIONS } from '../data/mockData';

const MOCK_BOOKINGS = [
  {
    _id: 'b1', destinationId: '1', destinationName: 'Sundarbans Mangrove Forest',
    date: '2026-04-15', guests: 2, total: 7350, status: 'confirmed',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
  },
  {
    _id: 'b2', destinationId: '3', destinationName: 'Spiti Valley',
    date: '2026-06-20', guests: 1, total: 6825, status: 'pending',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=400',
  },
  {
    _id: 'b3', destinationId: '2', destinationName: 'Hampi Ruins',
    date: '2026-01-10', guests: 2, total: 5880, status: 'completed',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400',
  },
];

const WISHLIST = DESTINATIONS.slice(1, 4);

const STATUS_CONFIG = {
  confirmed: { label: 'Confirmed', color: '#22c55e', bg: 'rgba(34,197,94,0.1)', icon: CheckCircle2 },
  pending: { label: 'Pending', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', icon: Clock },
  completed: { label: 'Completed', color: '#6b7280', bg: 'rgba(107,114,128,0.1)', icon: Star },
  cancelled: { label: 'Cancelled', color: '#ef4444', bg: 'rgba(239,68,68,0.1)', icon: XCircle },
};

function ProfileTab({ user }) {
  const { updateUser } = useAuth();
  const [form, setForm] = useState({ name: user.name, email: user.email, phone: '', bio: '' });
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateUser({ name: form.name });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Avatar */}
      <div className="text-center p-6 bg-white rounded-2xl border border-stone-100">
        <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 border-4"
          style={{ borderColor: 'rgba(74,138,93,0.2)' }}>
          <img src={`https://ui-avatars.com/api/?name=${user.name}&background=4a8a5d&color=fff&size=200`}
            alt={user.name} className="w-full h-full object-cover" />
        </div>
        <h3 className="font-semibold text-gray-900 mb-1">{user.name}</h3>
        <p className="text-sm text-gray-500 capitalize mb-3">{user.role}</p>
        <span className="eco-badge">🌿 Eco Traveler</span>

        <div className="grid grid-cols-3 gap-3 mt-6 text-center">
          {[{ v: '3', l: 'Bookings' }, { v: '2', l: 'Wishlist' }, { v: '1', l: 'Reviews' }].map(({ v, l }) => (
            <div key={l}>
              <p className="font-bold text-lg text-gray-800">{v}</p>
              <p className="text-xs text-gray-400">{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Edit form */}
      <div className="md:col-span-2 p-6 bg-white rounded-2xl border border-stone-100">
        <h3 className="font-semibold text-gray-800 mb-5">Edit Profile</h3>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">Full Name</label>
              <input type="text" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))}
                className="input-field" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">Email</label>
              <input type="email" value={form.email} disabled className="input-field opacity-60 cursor-not-allowed" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1.5">Phone</label>
            <input type="tel" value={form.phone} placeholder="+91 XXXXX XXXXX"
              onChange={e => setForm(f => ({...f, phone: e.target.value}))}
              className="input-field" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1.5">Travel Bio</label>
            <textarea value={form.bio} placeholder="Tell us about your travel interests..."
              onChange={e => setForm(f => ({...f, bio: e.target.value}))}
              className="input-field resize-none" rows={3} />
          </div>
          <button type="submit" className="btn-primary">
            {saved ? '✓ Saved!' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
}

function BookingsTab() {
  return (
    <div className="space-y-4">
      {MOCK_BOOKINGS.map(booking => {
        const s = STATUS_CONFIG[booking.status];
        const StatusIcon = s.icon;
        return (
          <div key={booking._id} className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
            <div className="flex items-start gap-4 p-5">
              <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                <img src={booking.image} alt={booking.destinationName} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">{booking.destinationName}</h3>
                    <div className="flex items-center gap-3 text-sm text-gray-500">
                      <div className="flex items-center gap-1"><Calendar size={13} />{new Date(booking.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                      <div className="flex items-center gap-1"><User size={13} />{booking.guests} guest{booking.guests > 1 ? 's' : ''}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
                    style={{ background: s.bg, color: s.color }}>
                    <StatusIcon size={12} />
                    {s.label}
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div>
                    <span className="text-xs text-gray-400">Booking ID: </span>
                    <span className="text-xs font-mono text-gray-600">VY{booking._id.slice(-6).toUpperCase()}</span>
                  </div>
                  <div className="font-bold text-gray-900">₹{booking.total.toLocaleString()}</div>
                </div>
              </div>
            </div>
            {booking.status === 'confirmed' && (
              <div className="px-5 pb-4 flex gap-2">
                <button className="text-xs font-medium px-3 py-1.5 rounded-lg border border-stone-200 hover:bg-stone-50 transition-colors text-gray-600">
                  View Details
                </button>
                <button className="text-xs font-medium px-3 py-1.5 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 transition-colors">
                  Cancel Booking
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function WishlistTab() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {WISHLIST.map(dest => (
        <Link key={dest._id} to={`/destinations/${dest._id}`}
          className="bg-white rounded-2xl overflow-hidden border border-stone-100 card-hover group">
          <div className="relative h-40 overflow-hidden">
            <img src={dest.images?.[0]} alt={dest.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)' }} />
            <div className="absolute bottom-3 left-3">
              <p className="text-white font-semibold text-sm" style={{ fontFamily: 'Playfair Display, serif' }}>{dest.name}</p>
              <div className="flex items-center gap-1 text-white/70 text-xs">
                <MapPin size={10} />{dest.state}
              </div>
            </div>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Star size={13} fill="#f59e0b" stroke="none" />
              <span className="text-sm font-semibold">{dest.rating}</span>
            </div>
            <span className="text-sm font-bold" style={{ color: 'var(--forest-mid)' }}>₹{dest.price?.toLocaleString()}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function UserDashboard() {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'profile');

  if (!user) return null;

  const TABS = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'bookings', label: 'My Bookings', icon: BookOpen },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen pt-20" style={{ background: 'var(--cream)' }}>
      {/* Header */}
      <div style={{ background: 'var(--forest)', paddingTop: '24px' }} className="pb-12">
        <div className="max-w-6xl mx-auto px-4 pt-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-white/20">
              <img src={`https://ui-avatars.com/api/?name=${user.name}&background=4a8a5d&color=fff&size=200`}
                alt={user.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                {user.name}
              </h1>
              <div className="flex items-center gap-2">
                <Leaf size={14} className="text-green-300" />
                <span className="text-green-300 text-sm capitalize">{user.role} · Eco Traveler</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="md:w-52 flex-shrink-0">
            <nav className="space-y-1">
              {TABS.map(({ id, label, icon: Icon }) => (
                <button key={id} onClick={() => setActiveTab(id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
                    activeTab === id
                      ? 'text-white'
                      : 'text-gray-600 hover:bg-white hover:text-gray-900'
                  }`}
                  style={{
                    background: activeTab === id ? 'var(--forest-mid)' : 'transparent',
                  }}>
                  <Icon size={16} />
                  {label}
                </button>
              ))}
            </nav>

            {/* Green stats */}
            <div className="mt-6 p-4 rounded-2xl" style={{ background: 'rgba(74,138,93,0.08)', border: '1px solid rgba(74,138,93,0.15)' }}>
              <p className="text-xs font-semibold text-gray-600 mb-3">Your Green Impact</p>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Trees Planted</span>
                  <span className="font-bold" style={{ color: 'var(--forest-light)' }}>3 🌳</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">CO₂ Offset</span>
                  <span className="font-bold" style={{ color: 'var(--forest-light)' }}>210 kg</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Local Economies</span>
                  <span className="font-bold" style={{ color: 'var(--forest-light)' }}>5 supported</span>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            {activeTab === 'profile' && <ProfileTab user={user} />}
            {activeTab === 'bookings' && <BookingsTab />}
            {activeTab === 'wishlist' && <WishlistTab />}
            {activeTab === 'settings' && (
              <div className="bg-white rounded-2xl p-6 border border-stone-100">
                <h3 className="font-semibold text-gray-800 mb-5">Account Settings</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Email Notifications', desc: 'Receive booking confirmations and travel tips' },
                    { label: 'SMS Alerts', desc: 'Get SMS reminders for upcoming trips' },
                    { label: 'Carbon Report', desc: 'Monthly carbon footprint summary' },
                    { label: 'Newsletter', desc: 'Eco travel inspiration and deals' },
                  ].map(({ label, desc }) => (
                    <div key={label} className="flex items-center justify-between py-3 border-b border-stone-50">
                      <div>
                        <p className="text-sm font-medium text-gray-800">{label}</p>
                        <p className="text-xs text-gray-500">{desc}</p>
                      </div>
                      <button className="w-10 h-5 rounded-full transition-all relative"
                        style={{ background: 'var(--forest-mid)' }}>
                        <div className="w-4 h-4 rounded-full bg-white absolute top-0.5 right-0.5" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-stone-100">
                  <button className="text-sm text-red-500 hover:text-red-600 font-medium transition-colors">
                    Delete Account
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
