import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Leaf, Star, ChevronRight, ArrowRight, Sparkles, Users, Globe, TrendingUp } from 'lucide-react';
import DestinationCard from '../components/ui/DestinationCard';
import { DESTINATIONS, STATES, ECO_TIPS, CULTURAL_EVENTS } from '../data/mockData';
import { motion } from 'framer-motion';

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600',
  'https://images.unsplash.com/photo-1569033934280-2e14add01e57?w=1600',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600',
];

const STATS = [
  { icon: MapPin, value: '240+', label: 'Eco Destinations' },
  { icon: Users, value: '12K+', label: 'Happy Travelers' },
  { icon: Leaf, value: '850+', label: 'Trees Planted' },
  { icon: Globe, value: '29', label: 'Indian States' },
];

const CATEGORIES = [
  { label: 'Eco Tourism', icon: '🌿', cat: 'eco', color: '#1a3a2a' },
  { label: 'Heritage Sites', icon: '🏛', cat: 'cultural', color: '#8b5e3c' },
  { label: 'Wildlife', icon: '🐯', cat: 'wildlife', color: '#1e4a6a' },
  { label: 'Mountains', icon: '🏔', cat: 'mountain', color: '#4a3a6a' },
  { label: 'Beaches', icon: '🏖', cat: 'beach', color: '#1a5a5a' },
  { label: 'Festivals', icon: '🪔', cat: 'festival', color: '#6a2a1a' },
];

function HeroSection() {
  const [currentImg, setCurrentImg] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchState, setSearchState] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => setCurrentImg(i => (i + 1) % HERO_IMAGES.length), 6000);
    return () => clearInterval(timer);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (searchState && searchState !== 'All States') params.set('state', searchState);
    navigate(`/explore?${params.toString()}`);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background images with crossfade */}
      {HERO_IMAGES.map((img, i) => (
        <div key={i}
          className="absolute inset-0 transition-opacity duration-2000"
          style={{ opacity: i === currentImg ? 1 : 0, transitionDuration: '2000ms' }}>
          <img src={img} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(10,30,18,0.6) 50%, rgba(10,30,18,0.85) 100%)',
          }} />
        </div>
      ))}

      {/* Dot indicators */}
      <div className="absolute bottom-32 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {HERO_IMAGES.map((_, i) => (
          <button key={i} onClick={() => setCurrentImg(i)}
            className="rounded-full transition-all"
            style={{
              width: i === currentImg ? '24px' : '8px',
              height: '8px',
              background: i === currentImg ? 'white' : 'rgba(255,255,255,0.4)',
            }} />
        ))}
      </div>

      {/* Hero content */}
      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto pt-20">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8 animate-fadeInUp"
          style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)', animationDelay: '0.1s' }}>
          <Sparkles size={14} className="text-yellow-300" />
          <span>Discover India's Hidden Treasures</span>
        </div>

        <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6 animate-fadeInUp"
          style={{ fontFamily: 'Playfair Display, serif', textShadow: '0 2px 20px rgba(0,0,0,0.3)', animationDelay: '0.2s' }}>
          Travel with Purpose.<br />
          <span style={{ color: '#a8d5b0' }}>Explore Mindfully.</span>
        </h1>

        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed animate-fadeInUp"
          style={{ animationDelay: '0.3s' }}>
          Discover India's most breathtaking eco destinations and cultural heritage sites. Connect with local guides. Leave the world a little better.
        </p>

        {/* Search bar */}
        <form onSubmit={handleSearch}
          className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto animate-fadeInUp"
          style={{ animationDelay: '0.4s' }}>
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search destinations, experiences..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full h-13 pl-11 pr-4 rounded-xl text-gray-800 text-sm outline-none"
              style={{ background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)', height: '52px' }}
            />
          </div>
          <select
            value={searchState}
            onChange={e => setSearchState(e.target.value)}
            className="h-13 px-4 rounded-xl text-gray-800 text-sm outline-none cursor-pointer"
            style={{ background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)', height: '52px', minWidth: '160px' }}>
            {STATES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <button type="submit" className="btn-primary h-13" style={{ height: '52px', borderRadius: '12px', whiteSpace: 'nowrap' }}>
            <Search size={16} />
            Explore
          </button>
        </form>

        {/* Quick links */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-6 animate-fadeInUp"
          style={{ animationDelay: '0.5s' }}>
          <span className="text-white/50 text-sm">Popular:</span>
          {['Spiti Valley', 'Sundarbans', 'Hampi', 'Coorg', 'Majuli'].map(place => (
            <button key={place}
              onClick={() => navigate(`/explore?q=${place}`)}
              className="text-sm px-3 py-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/15 transition-all"
              style={{ border: '1px solid rgba(255,255,255,0.2)' }}>
              {place}
            </button>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-9 rounded-full border-2 border-white/40 flex items-start justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-white/60 animate-bounce" />
        </div>
      </div>
    </div>
  );
}

function StatsSection() {
  return (
    <div className="py-16" style={{ background: 'var(--forest)' }}>
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map(({ icon: Icon, value, label }, i) => (
          <div key={i} className="text-center">
            <Icon size={24} className="mx-auto mb-3 text-green-300" />
            <p className="text-3xl font-black text-white mb-1">{value}</p>
            <p className="text-sm text-white/60">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function CategorySection() {
  const navigate = useNavigate();
  return (
    <section className="py-20 max-w-7xl mx-auto px-4">
      <div className="text-center mb-12">
        <p className="section-eyebrow mb-3">What are you looking for?</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
          Explore by Category
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {CATEGORIES.map(({ label, icon, cat, color }) => (
          <button key={cat}
            onClick={() => navigate(`/explore?category=${cat}`)}
            className="group p-5 rounded-2xl text-center transition-all duration-300 hover:-translate-y-1"
            style={{ background: 'white', boxShadow: '0 2px 16px rgba(26,58,42,0.06)', border: '1px solid transparent' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = `${color}40`}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'transparent'}>
            <span className="text-3xl block mb-3">{icon}</span>
            <span className="text-sm font-semibold text-gray-700">{label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function FeaturedDestinations() {
  const featured = DESTINATIONS.filter(d => d.featured).slice(0, 4);
  return (
    <section className="py-20" style={{ background: 'var(--warm-white)' }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="section-eyebrow mb-3">Hand-picked for you</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
              Featured Destinations
            </h2>
          </div>
          <Link to="/explore" className="hidden md:flex items-center gap-2 text-sm font-semibold transition-colors"
            style={{ color: 'var(--forest-mid)' }}>
            View All <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map(dest => (
            <DestinationCard key={dest._id} destination={dest} />
          ))}
        </div>
        <div className="mt-8 text-center md:hidden">
          <Link to="/explore" className="btn-primary inline-flex">View All Destinations <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}

function AIRecommendationSection() {
  const [interests, setInterests] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  const INTEREST_OPTIONS = [
    { id: 'wildlife', label: '🐯 Wildlife', icon: '🐯' },
    { id: 'trekking', label: '🥾 Trekking', icon: '🥾' },
    { id: 'culture', label: '🏛 Culture', icon: '🏛' },
    { id: 'beaches', label: '🏖 Beaches', icon: '🏖' },
    { id: 'mountains', label: '🏔 Mountains', icon: '🏔' },
    { id: 'spiritual', label: '🕌 Spiritual', icon: '🕌' },
    { id: 'food', label: '🍽 Culinary', icon: '🍽' },
    { id: 'photography', label: '📷 Photography', icon: '📷' },
  ];

  const toggleInterest = (id) => {
    setInterests(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const getRecommendations = () => {
    if (interests.length === 0) return;
    setLoading(true);
    setTimeout(() => {
      const filtered = DESTINATIONS.filter(d => {
        const tags = [...(d.tags || []), d.subcategory, d.category].map(t => t?.toLowerCase());
        return interests.some(i => tags.some(t => t?.includes(i)));
      });
      setRecommendations(filtered.length > 0 ? filtered.slice(0, 3) : DESTINATIONS.slice(0, 3));
      setLoading(false);
    }, 1200);
  };

  return (
    <section className="py-20 max-w-7xl mx-auto px-4">
      <div className="rounded-3xl overflow-hidden" style={{ background: 'linear-gradient(135deg, var(--forest) 0%, #1e4a30 100%)' }}>
        <div className="p-8 md:p-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.12)' }}>
              <Sparkles size={20} className="text-yellow-300" />
            </div>
            <div>
              <p className="text-xs font-semibold text-green-300 uppercase tracking-widest">AI-Powered Feature</p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white"
                style={{ fontFamily: 'Playfair Display, serif' }}>
                Smart Travel Recommendations
              </h2>
            </div>
          </div>
          <p className="text-white/70 mb-8 max-w-xl">
            Tell us what you love and our AI engine will suggest the perfect eco and cultural destinations tailored just for you.
          </p>

          {/* Interest tags */}
          <div className="flex flex-wrap gap-3 mb-6">
            {INTEREST_OPTIONS.map(({ id, label }) => (
              <button key={id}
                onClick={() => toggleInterest(id)}
                className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
                style={{
                  background: interests.includes(id) ? 'var(--ochre)' : 'rgba(255,255,255,0.1)',
                  color: interests.includes(id) ? 'white' : 'rgba(255,255,255,0.7)',
                  border: `1px solid ${interests.includes(id) ? 'var(--ochre)' : 'rgba(255,255,255,0.15)'}`,
                  transform: interests.includes(id) ? 'scale(1.05)' : 'scale(1)',
                }}>
                {label}
              </button>
            ))}
          </div>

          <button
            onClick={getRecommendations}
            disabled={interests.length === 0 || loading}
            className="btn-accent flex items-center gap-2 mb-8"
            style={{ opacity: interests.length === 0 ? 0.5 : 1 }}>
            {loading ? (
              <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Analyzing...</>
            ) : (
              <><Sparkles size={16} />Get AI Recommendations</>
            )}
          </button>

          {/* Results */}
          {recommendations.length > 0 && (
            <div>
              <p className="text-white/60 text-sm mb-4">✨ Based on your interests, we recommend:</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {recommendations.map(dest => (
                  <Link key={dest._id} to={`/destinations/${dest._id}`}
                    className="rounded-xl overflow-hidden group"
                    style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <div className="h-32 overflow-hidden">
                      <img src={dest.images?.[0]} alt={dest.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-3">
                      <p className="text-white font-semibold text-sm">{dest.name}</p>
                      <p className="text-white/50 text-xs">{dest.state}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star size={11} fill="#f59e0b" stroke="none" />
                        <span className="text-white/70 text-xs">{dest.rating}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function EcoTipsSection() {
  return (
    <section className="py-20" style={{ background: 'var(--warm-white)' }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="section-eyebrow mb-3">Travel Better</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
            Sustainable Travel Tips
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ECO_TIPS.map((tip, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white card-hover"
              style={{ boxShadow: '0 2px 16px rgba(26,58,42,0.06)' }}>
              <span className="text-3xl block mb-4">{tip.icon}</span>
              <h3 className="font-semibold text-gray-900 mb-2">{tip.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{tip.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CulturalEventsSection() {
  return (
    <section className="py-20 max-w-7xl mx-auto px-4">
      <div className="flex items-end justify-between mb-12">
        <div>
          <p className="section-eyebrow mb-3">Don't miss out</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
            Upcoming Cultural Events
          </h2>
        </div>
        <Link to="/events" className="hidden md:flex items-center gap-2 text-sm font-semibold"
          style={{ color: 'var(--forest-mid)' }}>
          View Calendar <ArrowRight size={16} />
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CULTURAL_EVENTS.map(event => (
          <div key={event._id} className="rounded-2xl overflow-hidden card-hover bg-white group"
            style={{ boxShadow: '0 2px 16px rgba(26,58,42,0.06)' }}>
            <div className="relative h-44 overflow-hidden">
              <img src={event.image} alt={event.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)' }} />
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold text-white"
                  style={{ background: 'var(--ochre)' }}>
                  {event.category}
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-white font-bold text-base" style={{ fontFamily: 'Playfair Display, serif' }}>{event.name}</p>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                <MapPin size={12} />
                <span>{event.state}</span>
                <span>·</span>
                <span>{new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">{event.description}</p>
              <Link to="/events" className="inline-flex items-center gap-1 text-sm font-semibold mt-3"
                style={{ color: 'var(--forest-mid)' }}>
                Learn More <ChevronRight size={14} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function GuidesCTASection() {
  return (
    <section className="py-20 max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* For travelers */}
        <div className="rounded-3xl p-8 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, var(--forest-mid) 0%, var(--forest) 100%)' }}>
          <div className="absolute -right-8 -bottom-8 w-40 h-40 rounded-full opacity-10"
            style={{ background: 'white' }} />
          <p className="text-green-300 text-sm font-semibold mb-3">For Travelers</p>
          <h3 className="font-display text-2xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            Find Your Perfect Local Guide
          </h3>
          <p className="text-white/70 text-sm mb-6 leading-relaxed">
            Connect with verified local experts who know every hidden trail, ancient story, and secret viewpoint.
          </p>
          <Link to="/guides" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold"
            style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}>
            Browse Guides <ArrowRight size={15} />
          </Link>
        </div>

        {/* For guides */}
        <div className="rounded-3xl p-8 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, var(--ochre) 0%, var(--clay) 100%)' }}>
          <div className="absolute -right-8 -bottom-8 w-40 h-40 rounded-full opacity-10"
            style={{ background: 'white' }} />
          <p className="text-orange-100 text-sm font-semibold mb-3">For Local Guides</p>
          <h3 className="font-display text-2xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            Share Your Homeland's Story
          </h3>
          <p className="text-white/80 text-sm mb-6 leading-relaxed">
            List your experiences, set your price, and welcome travelers from around the world to your home.
          </p>
          <Link to="/guide-register" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold"
            style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}>
            Become a Guide <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="grain-overlay">
      <HeroSection />
      <StatsSection />
      <CategorySection />
      <FeaturedDestinations />
      <AIRecommendationSection />
      <CulturalEventsSection />
      <EcoTipsSection />
      <GuidesCTASection />
    </div>
  );
}
