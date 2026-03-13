import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Star, Users, DollarSign, Plus, Edit2, Trash2, Eye, Calendar, CheckCircle, Clock, BarChart2, Leaf } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { DESTINATIONS } from '../data/mockData';

const MOCK_GUIDE_BOOKINGS = [
  { _id: 'gb1', tourist: 'Arjun Mehta', experience: 'Spiti Valley Trek', date: '2026-04-15', guests: 2, amount: 7000, status: 'confirmed' },
  { _id: 'gb2', tourist: 'Sneha Rao', experience: 'Coorg Coffee Trail', date: '2026-04-20', guests: 1, amount: 2500, status: 'pending' },
  { _id: 'gb3', tourist: 'Rahul Patel', experience: 'Hampi Heritage Walk', date: '2026-03-28', guests: 3, amount: 6000, status: 'completed' },
];

const MOCK_EXPERIENCES = [
  {
    _id: 'ex1', title: 'Himalayan Monastery Trek', category: 'Trekking',
    price: 3500, duration: '3 days', maxGroup: 8, bookings: 12,
    image: DESTINATIONS[2].images?.[0], rating: 4.9, active: true,
  },
  {
    _id: 'ex2', title: 'Ancient Temple Heritage Walk', category: 'Cultural',
    price: 1500, duration: '1 day', maxGroup: 15, bookings: 28,
    image: DESTINATIONS[1].images?.[0], rating: 4.7, active: true,
  },
];

export default function GuideDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddExperience, setShowAddExperience] = useState(false);
  const [newExp, setNewExp] = useState({ title: '', category: '', price: '', duration: '', description: '', maxGroup: '' });

  if (!user) { navigate('/login'); return null; }
  if (user.role !== 'guide' && user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <p className="text-lg font-semibold text-gray-700 mb-2">Guide access required</p>
          <button onClick={() => navigate('/guide-register')} className="btn-primary">Register as Guide</button>
        </div>
      </div>
    );
  }

  const totalEarnings = MOCK_GUIDE_BOOKINGS.filter(b => b.status === 'completed').reduce((s, b) => s + b.amount, 0);

  const TABS = [
    { id: 'overview', label: 'Overview', icon: BarChart2 },
    { id: 'experiences', label: 'My Experiences', icon: MapPin },
    { id: 'bookings', label: 'Bookings', icon: Calendar },
  ];

  return (
    <div className="min-h-screen pt-20" style={{ background: 'var(--cream)' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, var(--ochre) 0%, var(--clay) 100%)', paddingTop: '24px' }} className="pb-12">
        <div className="max-w-6xl mx-auto px-4 pt-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-white/20">
              <img src={`https://ui-avatars.com/api/?name=${user.name}&background=c8892a&color=fff&size=200`}
                alt={user.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-white/70 text-sm">Local Guide</p>
              <h1 className="font-display text-2xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                {user.name}
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <Star size={14} fill="#fde68a" stroke="none" />
                <span className="text-yellow-100 text-sm">4.9 · 203 reviews</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-1 mb-8 bg-white p-1 rounded-xl border border-stone-100 w-fit">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActiveTab(id)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all"
              style={{
                background: activeTab === id ? 'var(--ochre)' : 'transparent',
                color: activeTab === id ? 'white' : 'var(--text-secondary)',
              }}>
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === 'overview' && (
          <div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { icon: DollarSign, label: 'Total Earnings', value: `₹${totalEarnings.toLocaleString()}`, color: '#22c55e' },
                { icon: Calendar, label: 'Total Bookings', value: MOCK_GUIDE_BOOKINGS.length.toString(), color: '#3b82f6' },
                { icon: Star, label: 'Avg Rating', value: '4.9', color: '#f59e0b' },
                { icon: Users, label: 'Travelers Hosted', value: '43', color: '#8b5cf6' },
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} className="bg-white rounded-2xl p-5 border border-stone-100">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                    style={{ background: `${color}15` }}>
                    <Icon size={20} style={{ color }} />
                  </div>
                  <p className="text-2xl font-black text-gray-900">{value}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{label}</p>
                </div>
              ))}
            </div>

            {/* Recent bookings */}
            <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
              <div className="p-5 border-b border-stone-50">
                <h3 className="font-semibold text-gray-800">Recent Bookings</h3>
              </div>
              <div className="divide-y divide-stone-50">
                {MOCK_GUIDE_BOOKINGS.map(b => (
                  <div key={b._id} className="p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full overflow-hidden">
                        <img src={`https://ui-avatars.com/api/?name=${b.tourist}&background=7aad87&color=fff`} alt={b.tourist} className="w-full h-full" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">{b.tourist}</p>
                        <p className="text-xs text-gray-500">{b.experience} · {b.guests} guests</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-gray-800">₹{b.amount.toLocaleString()}</p>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        b.status === 'confirmed' ? 'bg-green-100 text-green-600' :
                        b.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                        'bg-gray-100 text-gray-500'
                      }`}>
                        {b.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Experiences */}
        {activeTab === 'experiences' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-semibold text-gray-800">My Experiences ({MOCK_EXPERIENCES.length})</h2>
              <button onClick={() => setShowAddExperience(true)} className="btn-primary text-sm px-4 py-2.5">
                <Plus size={16} /> Add Experience
              </button>
            </div>

            {showAddExperience && (
              <div className="bg-white rounded-2xl p-6 border border-stone-100 mb-6">
                <h3 className="font-semibold text-gray-800 mb-4">Create New Experience</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5">Experience Title</label>
                    <input type="text" value={newExp.title} onChange={e => setNewExp(n => ({...n, title: e.target.value}))}
                      placeholder="e.g., Himalayan Sunrise Trek" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5">Category</label>
                    <select value={newExp.category} onChange={e => setNewExp(n => ({...n, category: e.target.value}))} className="input-field">
                      <option value="">Select Category</option>
                      {['Eco Tour', 'Cultural', 'Trekking', 'Wildlife', 'Heritage', 'Food'].map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5">Price per Person (₹)</label>
                    <input type="number" value={newExp.price} onChange={e => setNewExp(n => ({...n, price: e.target.value}))}
                      placeholder="2500" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5">Duration</label>
                    <input type="text" value={newExp.duration} onChange={e => setNewExp(n => ({...n, duration: e.target.value}))}
                      placeholder="e.g., 2 days" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5">Max Group Size</label>
                    <input type="number" value={newExp.maxGroup} onChange={e => setNewExp(n => ({...n, maxGroup: e.target.value}))}
                      placeholder="10" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5">Description</label>
                    <textarea value={newExp.description} onChange={e => setNewExp(n => ({...n, description: e.target.value}))}
                      placeholder="Describe your experience..." className="input-field resize-none" rows={3} />
                  </div>
                </div>
                <div className="flex gap-3 mt-4">
                  <button className="btn-primary" onClick={() => { setShowAddExperience(false); setNewExp({ title:'',category:'',price:'',duration:'',description:'',maxGroup:'' }); }}>
                    Create Experience
                  </button>
                  <button onClick={() => setShowAddExperience(false)}
                    className="px-4 py-2.5 rounded-lg border border-stone-200 text-sm text-gray-600 hover:bg-stone-50">
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {MOCK_EXPERIENCES.map(exp => (
                <div key={exp._id} className="bg-white rounded-2xl border border-stone-100 overflow-hidden flex">
                  <div className="w-28 h-28 flex-shrink-0 overflow-hidden">
                    <img src={exp.image} alt={exp.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 p-4 flex items-center justify-between gap-4">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">{exp.title}</h4>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                        <span>{exp.category}</span>
                        <span>·</span>
                        <span>{exp.duration}</span>
                        <span>·</span>
                        <span>Max {exp.maxGroup} pax</span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <Star size={11} fill="#f59e0b" stroke="none" />{exp.rating}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="font-bold" style={{ color: 'var(--forest-mid)' }}>₹{exp.price.toLocaleString()}/person</span>
                        <span className="text-xs text-gray-400">{exp.bookings} bookings</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${exp.active ? 'bg-green-400' : 'bg-gray-300'}`} />
                      <span className="text-xs text-gray-500">{exp.active ? 'Active' : 'Paused'}</span>
                      <button className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-stone-100">
                        <Edit2 size={14} className="text-gray-400" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bookings */}
        {activeTab === 'bookings' && (
          <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
            <div className="p-5 border-b border-stone-50">
              <h3 className="font-semibold text-gray-800">All Bookings</h3>
            </div>
            <div className="divide-y divide-stone-50">
              {MOCK_GUIDE_BOOKINGS.map(b => (
                <div key={b._id} className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden">
                        <img src={`https://ui-avatars.com/api/?name=${b.tourist}&background=7aad87&color=fff`} alt={b.tourist} className="w-full h-full" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-gray-800">{b.tourist}</p>
                        <p className="text-xs text-gray-500">{b.experience}</p>
                        <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                          <span className="flex items-center gap-1"><Calendar size={11} />{new Date(b.date).toLocaleDateString('en-IN')}</span>
                          <span className="flex items-center gap-1"><Users size={11} />{b.guests} guests</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-800">₹{b.amount.toLocaleString()}</p>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        b.status === 'confirmed' ? 'bg-green-100 text-green-600' :
                        b.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                        'bg-gray-100 text-gray-500'
                      }`}>
                        {b.status === 'confirmed' ? '✓ ' : b.status === 'pending' ? '⏳ ' : '✓ '}
                        {b.status.charAt(0).toUpperCase() + b.status.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
