import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, X, MapPin, Leaf } from 'lucide-react';
import DestinationCard from '../components/ui/DestinationCard';
import { DESTINATIONS, STATES } from '../data/mockData';

const CATEGORIES = [
  { value: 'all', label: 'All' },
  { value: 'eco', label: '🌿 Eco Tourism' },
  { value: 'cultural', label: '🏛 Cultural' },
  { value: 'wildlife', label: '🐯 Wildlife' },
  { value: 'mountain', label: '🏔 Mountain' },
];

const SORT_OPTIONS = [
  { value: 'rating', label: 'Top Rated' },
  { value: 'ecoscore', label: 'Eco Score' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
];

export default function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [destinations, setDestinations] = useState(DESTINATIONS);
  const [filtered, setFiltered] = useState(DESTINATIONS);
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [state, setState] = useState(searchParams.get('state') || 'All States');
  const [sortBy, setSortBy] = useState('rating');
  const [priceRange, setPriceRange] = useState([0, 15000]);
  const [ecoOnly, setEcoOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    let result = [...DESTINATIONS];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(d =>
        d.name.toLowerCase().includes(q) ||
        d.state.toLowerCase().includes(q) ||
        d.tags?.some(t => t.toLowerCase().includes(q)) ||
        d.shortDesc?.toLowerCase().includes(q)
      );
    }

    if (category !== 'all') {
      result = result.filter(d => d.category === category || d.subcategory?.toLowerCase() === category);
    }

    if (state !== 'All States') {
      result = result.filter(d => d.state === state);
    }

    if (ecoOnly) {
      result = result.filter(d => d.ecoScore >= 85);
    }

    result = result.filter(d => d.price >= priceRange[0] && d.price <= priceRange[1]);

    result.sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'ecoscore') return b.ecoScore - a.ecoScore;
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      return 0;
    });

    setFiltered(result);
  }, [search, category, state, sortBy, priceRange, ecoOnly]);

  const clearFilters = () => {
    setSearch('');
    setCategory('all');
    setState('All States');
    setSortBy('rating');
    setPriceRange([0, 15000]);
    setEcoOnly(false);
  };

  const activeFilterCount = [
    category !== 'all',
    state !== 'All States',
    ecoOnly,
    priceRange[1] < 15000,
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen" style={{ background: 'var(--cream)' }}>
      {/* Page header */}
      <div style={{ background: 'var(--forest)', paddingTop: '80px' }} className="pb-12">
        <div className="max-w-7xl mx-auto px-4 pt-8">
          <p className="section-eyebrow mb-3" style={{ color: 'rgba(168,213,176,0.8)' }}>Discover India</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            Explore Destinations
          </h1>
          <p className="text-white/60 text-lg">
            {filtered.length} eco & cultural destinations across India
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search and filter bar */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-6 border border-stone-100">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search destinations, states, activities..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl text-sm bg-stone-50 border border-stone-100 outline-none focus:border-green-300 focus:bg-white transition-all"
              />
            </div>

            <select value={state} onChange={e => setState(e.target.value)}
              className="py-3 px-4 rounded-xl text-sm bg-stone-50 border border-stone-100 outline-none cursor-pointer text-gray-700 min-w-40">
              {STATES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>

            <select value={sortBy} onChange={e => setSortBy(e.target.value)}
              className="py-3 px-4 rounded-xl text-sm bg-stone-50 border border-stone-100 outline-none cursor-pointer text-gray-700">
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>

            <button onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all relative"
              style={{
                background: showFilters ? 'var(--forest-mid)' : 'stone-50',
                color: showFilters ? 'white' : 'var(--text-primary)',
                border: '1px solid',
                borderColor: showFilters ? 'var(--forest-mid)' : '#e7e3dc',
              }}>
              <SlidersHorizontal size={16} />
              Filters
              {activeFilterCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full text-xs flex items-center justify-center text-white"
                  style={{ background: 'var(--ochre)' }}>
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          {/* Extended filters */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-stone-100">
              <div className="flex flex-wrap gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Category</label>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map(cat => (
                      <button key={cat.value}
                        onClick={() => setCategory(cat.value)}
                        className="px-3 py-1.5 rounded-full text-sm font-medium transition-all"
                        style={{
                          background: category === cat.value ? 'var(--forest-mid)' : 'var(--warm-white)',
                          color: category === cat.value ? 'white' : 'var(--text-primary)',
                        }}>
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Price Range</label>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">₹{priceRange[0].toLocaleString()}</span>
                    <input type="range" min="0" max="15000" step="500"
                      value={priceRange[1]}
                      onChange={e => setPriceRange([0, +e.target.value])}
                      className="w-32" />
                    <span className="text-sm text-gray-500">₹{priceRange[1].toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">High Eco Score Only (85+)</label>
                  <button onClick={() => setEcoOnly(!ecoOnly)}
                    className="w-10 h-5 rounded-full transition-all relative"
                    style={{ background: ecoOnly ? 'var(--forest-mid)' : '#d1d5db' }}>
                    <div className="w-4 h-4 rounded-full bg-white absolute top-0.5 transition-all"
                      style={{ left: ecoOnly ? '22px' : '2px' }} />
                  </button>
                </div>

                {activeFilterCount > 0 && (
                  <button onClick={clearFilters}
                    className="flex items-center gap-1 text-sm text-red-500 hover:text-red-600 transition-colors ml-auto">
                    <X size={14} />
                    Clear Filters
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🌿</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No destinations found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your filters or search term</p>
            <button onClick={clearFilters} className="btn-primary">Clear All Filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(dest => (
              <DestinationCard key={dest._id} destination={dest} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
