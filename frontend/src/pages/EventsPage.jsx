import { Link } from 'react-router-dom';
import { MapPin, Calendar, Clock, ChevronRight, ArrowRight } from 'lucide-react';
import { CULTURAL_EVENTS } from '../data/mockData';

const ALL_EVENTS = [
  ...CULTURAL_EVENTS,
  {
    _id: 'e4', name: 'Rann Utsav', state: 'Gujarat', date: '2026-11-01', endDate: '2026-02-20',
    description: 'An annual cultural festival celebrating the unique culture of Kutch against the backdrop of the white salt desert of the Rann.',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800', category: 'Festival', featured: false,
  },
  {
    _id: 'e5', name: 'Thrissur Pooram', state: 'Kerala', date: '2026-04-28', endDate: '2026-04-29',
    description: 'India\'s grandest temple festival featuring elephant processions, traditional percussion orchestras, and fireworks at the Vadakkunnathan temple.',
    image: 'https://images.unsplash.com/photo-1573164574511-73c773193279?w=800', category: 'Temple Festival', featured: false,
  },
  {
    _id: 'e6', name: 'Spiti Winter Festival', state: 'Himachal Pradesh', date: '2026-01-15', endDate: '2026-01-20',
    description: 'A celebration of Tibetan Buddhist culture in the snow-covered Spiti valley with Cham dances, mask dances, and local food.',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800', category: 'Cultural', featured: false,
  },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const EVENT_CATEGORIES = ['All', 'Festival', 'Music', 'Fair', 'Cultural', 'Temple Festival'];

export default function EventsPage() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--cream)' }}>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, var(--ochre) 0%, var(--clay) 100%)', paddingTop: '80px' }} className="pb-12">
        <div className="max-w-7xl mx-auto px-4 pt-8">
          <p className="section-eyebrow mb-3" style={{ color: 'rgba(255,220,150,0.9)' }}>Cultural Calendar</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            Festivals & Cultural Events
          </h1>
          <p className="text-white/70 text-lg max-w-2xl">
            India's cultural tapestry is woven through its festivals. Find events, plan your trip, and immerse in living traditions.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Featured events */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
              Featured Events
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CULTURAL_EVENTS.map(event => (
              <div key={event._id} className="rounded-2xl overflow-hidden bg-white border border-stone-100 card-hover group">
                <div className="relative h-52 overflow-hidden">
                  <img src={event.image} alt={event.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)' }} />

                  {/* Date badge */}
                  <div className="absolute top-3 left-3 text-white text-center rounded-xl overflow-hidden"
                    style={{ background: 'var(--ochre)' }}>
                    <div className="px-3 py-1 text-xs font-bold bg-black/20">
                      {new Date(event.date).toLocaleDateString('en-IN', { month: 'short' }).toUpperCase()}
                    </div>
                    <div className="px-3 py-1 text-lg font-black">
                      {new Date(event.date).getDate()}
                    </div>
                  </div>

                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold text-white"
                      style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)' }}>
                      {event.category}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-4 right-4">
                    <h3 className="text-white font-bold text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>{event.name}</h3>
                    <div className="flex items-center gap-1.5 text-white/70 text-sm">
                      <MapPin size={12} />
                      {event.state}
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2">{event.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <Calendar size={12} />
                      <span>
                        {new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                        {event.endDate && ` – ${new Date(event.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`}
                      </span>
                    </div>
                    <button className="flex items-center gap-1 text-sm font-semibold transition-colors"
                      style={{ color: 'var(--ochre)' }}>
                      Plan Trip <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Event calendar strip */}
        <div className="bg-white rounded-2xl p-6 border border-stone-100 mb-12">
          <h2 className="font-display text-xl font-bold mb-5" style={{ fontFamily: 'Playfair Display, serif' }}>
            Annual Festival Calendar
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {ALL_EVENTS.map(event => (
              <div key={event._id} className="p-3.5 rounded-xl border border-stone-100 hover:border-yellow-300 hover:bg-yellow-50 transition-all cursor-pointer">
                <div className="flex items-start gap-2.5">
                  <div className="text-center min-w-10 p-1.5 rounded-lg"
                    style={{ background: 'var(--ochre)' }}>
                    <p className="text-white text-xs font-bold leading-none">
                      {new Date(event.date).toLocaleDateString('en', { month: 'short' }).toUpperCase()}
                    </p>
                    <p className="text-white text-base font-black leading-none mt-0.5">
                      {new Date(event.date).getDate()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800 leading-tight">{event.name}</p>
                    <p className="text-xs text-gray-400">{event.state}</p>
                    <span className="text-xs" style={{ color: 'var(--ochre)' }}>{event.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All events list */}
        <div>
          <h2 className="font-display text-2xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            All Upcoming Events
          </h2>
          <div className="space-y-4">
            {ALL_EVENTS.map(event => (
              <div key={event._id} className="bg-white rounded-2xl border border-stone-100 overflow-hidden flex card-hover group">
                <div className="w-32 md:w-40 h-auto flex-shrink-0 overflow-hidden">
                  <img src={event.image} alt={event.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 p-5 flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="tag text-xs">{event.category}</span>
                      <div className="flex items-center gap-1.5 text-xs text-gray-400">
                        <MapPin size={11} />{event.state}
                      </div>
                    </div>
                    <h3 className="font-display font-bold text-lg text-gray-900 mb-1.5"
                      style={{ fontFamily: 'Playfair Display, serif' }}>
                      {event.name}
                    </h3>
                    <p className="text-sm text-gray-500 line-clamp-1">{event.description}</p>
                    <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-2">
                      <Calendar size={12} />
                      <span>
                        {new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                        {event.endDate && ` → ${new Date(event.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })}`}
                      </span>
                    </div>
                  </div>
                  <Link to="/explore" className="flex-shrink-0 btn-accent text-sm px-4 py-2.5 whitespace-nowrap">
                    Plan Visit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
