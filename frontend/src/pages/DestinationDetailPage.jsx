import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Heart, Star, MapPin, Clock, Users, Calendar, Leaf, ChevronLeft, Share2, CheckCircle2, Wind, Camera, ChevronRight } from 'lucide-react';
import { DESTINATIONS } from '../data/mockData';
import { StarRating } from '../components/ui/StarRating';
import CarbonMeter from '../components/ui/CarbonMeter';
import EcoScoreWidget from '../components/ui/EcoScoreWidget';
import { useAuth } from '../context/AuthContext';

const MOCK_REVIEWS = [
  {
    _id: 'r1', user: { name: 'Rahul Verma', avatar: '' }, rating: 5,
    comment: 'Absolutely breathtaking! The local guide was incredibly knowledgeable about the ecosystem. A once-in-a-lifetime experience.',
    date: '2026-02-10', helpful: 12,
  },
  {
    _id: 'r2', user: { name: 'Anjali Singh', avatar: '' }, rating: 4,
    comment: 'Beautiful destination, very eco-conscious operation. Loved the sustainable accommodation and organic local food.',
    date: '2026-01-28', helpful: 8,
  },
  {
    _id: 'r3', user: { name: 'Kiran Patel', avatar: '' }, rating: 5,
    comment: 'Perfect for wildlife photography. Saw tigers on day 2! The guides truly care about conservation. Will be back!',
    date: '2025-12-15', helpful: 19,
  },
];

function ImageGallery({ images, name }) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="grid grid-cols-3 gap-2 h-80 md:h-96 rounded-2xl overflow-hidden">
      <div className="col-span-2 relative overflow-hidden cursor-pointer"
        onClick={() => setActiveIdx((activeIdx + 1) % images.length)}>
        <img src={images[activeIdx]} alt={name} className="w-full h-full object-cover" />
        <div className="absolute bottom-3 right-3 bg-black/50 text-white text-xs px-2.5 py-1 rounded-full backdrop-blur-sm">
          <Camera size={12} className="inline mr-1" /> {images.length} photos
        </div>
      </div>
      <div className="flex flex-col gap-2">
        {images.slice(0, 2).map((img, i) => (
          <div key={i} onClick={() => setActiveIdx(i)}
            className="flex-1 overflow-hidden rounded-r-none cursor-pointer relative">
            <img src={img} alt={`${name} ${i + 1}`}
              className={`w-full h-full object-cover transition-all duration-300 hover:scale-105 ${activeIdx === i ? 'ring-2 ring-green-500' : 'brightness-75 hover:brightness-90'}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DestinationDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [destination, setDestination] = useState(null);
  const [wishlisted, setWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [guests, setGuests] = useState(1);
  const [travelDate, setTravelDate] = useState('');
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [reviews, setReviews] = useState(MOCK_REVIEWS);

  useEffect(() => {
    const dest = DESTINATIONS.find(d => d._id === id);
    if (dest) setDestination(dest);
    else navigate('/explore');
    window.scrollTo(0, 0);
  }, [id]);

  if (!destination) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  const totalPrice = destination.price * guests;

  const handleBook = () => {
    if (!user) { navigate('/login'); return; }
    navigate(`/booking/${destination._id}?guests=${guests}&date=${travelDate}`);
  };

  const submitReview = (e) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    const review = {
      _id: `r${Date.now()}`,
      user: { name: user.name, avatar: user.avatar },
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString().split('T')[0],
      helpful: 0,
    };
    setReviews([review, ...reviews]);
    setNewReview({ rating: 5, comment: '' });
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--cream)' }}>
      {/* Breadcrumb */}
      <div className="pt-20 pb-4 px-4 max-w-7xl mx-auto">
        <button onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 transition-colors mb-4">
          <ChevronLeft size={16} />
          Back to Explore
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-20">
        {/* Image gallery */}
        <ImageGallery images={destination.images || []} name={destination.name} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            {/* Title section */}
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="eco-badge">
                    <Leaf size={11} />
                    {destination.category === 'eco' ? 'Eco Tourism' : 'Cultural Heritage'}
                  </span>
                  <span className="tag">{destination.subcategory}</span>
                  {destination.tags?.slice(0, 3).map(t => <span key={t} className="tag">{t}</span>)}
                </div>
                <h1 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-2"
                  style={{ fontFamily: 'Playfair Display, serif' }}>
                  {destination.name}
                </h1>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <MapPin size={14} style={{ color: 'var(--forest-light)' }} />
                    <span>{destination.state}, India</span>
                  </div>
                  <StarRating rating={destination.rating} reviewCount={destination.reviewCount} />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setWishlisted(!wishlisted)}
                  className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center hover:border-red-300 transition-all">
                  <Heart size={18} fill={wishlisted ? '#ef4444' : 'none'} stroke={wishlisted ? '#ef4444' : '#999'} />
                </button>
                <button className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center hover:border-stone-300 transition-all">
                  <Share2 size={18} className="text-gray-400" />
                </button>
              </div>
            </div>

            {/* Quick info */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {[
                { icon: Clock, label: 'Duration', value: destination.duration },
                { icon: Calendar, label: 'Best Time', value: destination.bestTime },
                { icon: Users, label: 'Difficulty', value: destination.difficulty },
                { icon: MapPin, label: 'Price from', value: `₹${destination.price?.toLocaleString()}` },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="p-3 rounded-xl bg-white text-center border border-stone-100">
                  <Icon size={16} className="mx-auto mb-1" style={{ color: 'var(--forest-light)' }} />
                  <p className="text-xs text-gray-400 mb-0.5">{label}</p>
                  <p className="text-sm font-semibold text-gray-800">{value}</p>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="flex gap-1 mb-6 bg-stone-100 p-1 rounded-xl">
              {['overview', 'highlights', 'reviews', 'map'].map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className="flex-1 py-2 text-sm font-medium rounded-lg transition-all capitalize"
                  style={{
                    background: activeTab === tab ? 'white' : 'transparent',
                    color: activeTab === tab ? 'var(--forest-mid)' : 'var(--text-secondary)',
                    boxShadow: activeTab === tab ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
                  }}>
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab content */}
            {activeTab === 'overview' && (
              <div className="animate-fadeInUp">
                <p className="text-gray-600 leading-relaxed mb-6 text-base">{destination.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <CarbonMeter footprint={destination.carbonFootprint} comparison={65} />
                  <EcoScoreWidget score={destination.ecoScore} />
                </div>
              </div>
            )}

            {activeTab === 'highlights' && (
              <div className="animate-fadeInUp">
                <h3 className="font-display text-xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Tour Highlights
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {destination.highlights?.map((h, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white border border-stone-100">
                      <CheckCircle2 size={18} style={{ color: 'var(--forest-light)', flexShrink: 0 }} />
                      <span className="text-sm text-gray-700">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="animate-fadeInUp space-y-4">
                {/* Write review */}
                <div className="p-5 rounded-2xl bg-white border border-stone-100">
                  <h4 className="font-semibold text-gray-800 mb-3">Share Your Experience</h4>
                  <form onSubmit={submitReview}>
                    <div className="mb-3">
                      <div className="flex gap-1 mb-1">
                        {[1,2,3,4,5].map(s => (
                          <button key={s} type="button" onClick={() => setNewReview(r => ({...r, rating: s}))}>
                            <Star size={20} fill={s <= newReview.rating ? '#f59e0b' : 'none'} stroke={s <= newReview.rating ? '#f59e0b' : '#d1d5db'} />
                          </button>
                        ))}
                      </div>
                    </div>
                    <textarea
                      value={newReview.comment}
                      onChange={e => setNewReview(r => ({...r, comment: e.target.value}))}
                      placeholder="Tell others about your experience..."
                      className="input-field resize-none mb-3"
                      rows={3} />
                    <button type="submit" className="btn-primary text-sm">Post Review</button>
                  </form>
                </div>

                {reviews.map(review => (
                  <div key={review._id} className="p-5 rounded-2xl bg-white border border-stone-100">
                    <div className="flex items-start gap-3 mb-2">
                      <div className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0"
                        style={{ background: 'var(--sage)' }}>
                        <img src={`https://ui-avatars.com/api/?name=${review.user.name}&background=7aad87&color=fff`}
                          alt={review.user.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="font-semibold text-sm text-gray-800">{review.user.name}</p>
                          <p className="text-xs text-gray-400">{new Date(review.date).toLocaleDateString()}</p>
                        </div>
                        <StarRating rating={review.rating} size={13} showNumber={false} />
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'map' && destination.location && (
              <div className="animate-fadeInUp rounded-2xl overflow-hidden" style={{ height: '400px' }}>
                <MapContainer
                  center={[destination.location.lat, destination.location.lng]}
                  zoom={10}
                  style={{ height: '100%', width: '100%' }}>
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; OpenStreetMap contributors'
                  />
                  <Marker position={[destination.location.lat, destination.location.lng]}>
                    <Popup>
                      <strong>{destination.name}</strong><br />
                      {destination.state}, India
                    </Popup>
                  </Marker>
                </MapContainer>
              </div>
            )}
          </div>

          {/* Booking sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl bg-white p-6 border border-stone-100"
              style={{ boxShadow: '0 4px 24px rgba(26,58,42,0.08)' }}>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-black" style={{ color: 'var(--forest-mid)' }}>
                  ₹{destination.price?.toLocaleString()}
                </span>
                <span className="text-sm text-gray-400">/ person</span>
              </div>

              <div className="space-y-3 mb-4">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Travel Date</label>
                  <input type="date"
                    value={travelDate}
                    onChange={e => setTravelDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="input-field text-sm" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Guests</label>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setGuests(g => Math.max(1, g - 1))}
                      className="w-9 h-9 rounded-lg border border-stone-200 flex items-center justify-center font-bold text-gray-600 hover:bg-stone-50">−</button>
                    <span className="text-base font-semibold w-6 text-center">{guests}</span>
                    <button onClick={() => setGuests(g => Math.min(15, g + 1))}
                      className="w-9 h-9 rounded-lg border border-stone-200 flex items-center justify-center font-bold text-gray-600 hover:bg-stone-50">+</button>
                  </div>
                </div>
              </div>

              <div className="border-t border-stone-100 pt-4 mb-4">
                <div className="flex justify-between text-sm text-gray-500 mb-1">
                  <span>₹{destination.price?.toLocaleString()} × {guests} person{guests > 1 ? 's' : ''}</span>
                  <span>₹{(destination.price * guests).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-500 mb-1">
                  <span>Service fee</span>
                  <span>₹{Math.round(destination.price * guests * 0.05).toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold text-base text-gray-900 mt-2 pt-2 border-t border-stone-100">
                  <span>Total</span>
                  <span>₹{Math.round(destination.price * guests * 1.05).toLocaleString()}</span>
                </div>
              </div>

              <button onClick={handleBook} className="btn-primary w-full justify-center text-base">
                Book Experience
              </button>

              <div className="flex items-center justify-center gap-2 mt-3 text-xs text-gray-400">
                <CheckCircle2 size={13} className="text-green-500" />
                Free cancellation up to 48 hours before
              </div>

              {/* Guide contact */}
              <div className="mt-4 p-3 rounded-xl bg-stone-50">
                <p className="text-xs font-semibold text-gray-600 mb-1">Have questions?</p>
                <a href="mailto:hello@vanayatra.in" className="text-xs text-green-600 hover:underline">
                  Message a local expert →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
