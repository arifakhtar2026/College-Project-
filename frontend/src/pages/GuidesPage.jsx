import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Globe, Clock, Shield, ChevronRight, Search, Filter } from 'lucide-react';
import { GUIDES, STATES } from '../data/mockData';

function GuideCard({ guide }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-stone-100 card-hover">
      <div className="relative h-44 overflow-hidden">
        <img src={guide.avatar} alt={guide.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)' }} />
        {guide.verified && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold text-white"
            style={{ background: 'rgba(59,130,246,0.8)', backdropFilter: 'blur(4px)' }}>
            <Shield size={10} /> Verified
          </div>
        )}
        <div className="absolute bottom-3 left-4">
          <h3 className="font-display text-lg font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>{guide.name}</h3>
          <div className="flex items-center gap-1.5 text-white/80 text-xs">
            <MapPin size={11} />
            <span>{guide.state}</span>
          </div>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <Star size={14} fill="#f59e0b" stroke="none" />
            <span className="font-bold text-sm text-gray-800">{guide.rating}</span>
            <span className="text-xs text-gray-400">({guide.reviewCount})</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Clock size={12} />
            <span>{guide.experience} yrs exp</span>
          </div>
        </div>

        <p className="text-sm text-gray-600 leading-relaxed mb-3 line-clamp-2">{guide.bio}</p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {guide.specializations.map(s => (
            <span key={s} className="tag text-xs">{s}</span>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Globe size={11} />
            {guide.languages.join(', ')}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-stone-100">
          <div>
            <span className="text-xs text-gray-400">from </span>
            <span className="font-bold text-base" style={{ color: 'var(--forest-mid)' }}>₹{guide.price.toLocaleString()}</span>
            <span className="text-xs text-gray-400">/day</span>
          </div>
          <button className="btn-primary text-sm px-4 py-2">
            Book Guide
          </button>
        </div>
      </div>
    </div>
  );
}

export default function GuidesPage() {
  const [search, setSearch] = useState('');
  const [state, setState] = useState('All States');

  const filtered = GUIDES.filter(g => {
    const matchSearch = !search || g.name.toLowerCase().includes(search.toLowerCase()) ||
      g.specializations.some(s => s.toLowerCase().includes(search.toLowerCase()));
    const matchState = state === 'All States' || g.state === state;
    return matchSearch && matchState;
  });

  return (
    <div className="min-h-screen" style={{ background: 'var(--cream)' }}>
      <div style={{ background: 'var(--forest)', paddingTop: '80px' }} className="pb-12">
        <div className="max-w-7xl mx-auto px-4 pt-8">
          <p className="section-eyebrow mb-3" style={{ color: 'rgba(168,213,176,0.8)' }}>Local Experts</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            Find Your Perfect Guide
          </h1>
          <p className="text-white/60 text-lg max-w-2xl">
            Connect with certified local experts who know every hidden path, ancient temple, and secret viewpoint across India.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filters */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-8 border border-stone-100 flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search by name or specialization..."
              value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-stone-50 border border-stone-100 text-sm outline-none focus:border-green-300" />
          </div>
          <select value={state} onChange={e => setState(e.target.value)}
            className="py-3 px-4 rounded-xl bg-stone-50 border border-stone-100 text-sm outline-none cursor-pointer text-gray-700">
            {STATES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        {/* Guide grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filtered.map(guide => (
            <GuideCard key={guide._id} guide={guide} />
          ))}
        </div>

        {/* Become a guide CTA */}
        <div className="rounded-3xl p-8 md:p-12 text-center"
          style={{ background: 'linear-gradient(135deg, var(--forest) 0%, var(--forest-mid) 100%)' }}>
          <h2 className="font-display text-3xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            Are you a local expert?
          </h2>
          <p className="text-white/70 max-w-xl mx-auto mb-6">
            Share your homeland's beauty with the world. Join 150+ verified guides on VanaYatra and turn your passion into a sustainable livelihood.
          </p>
          <Link to="/guide-register" className="btn-accent inline-flex items-center gap-2">
            Become a Guide <ChevronRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
