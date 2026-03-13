import { useState } from 'react';
import { Users, MapPin, BookOpen, Star, TrendingUp, CheckCircle, XCircle, Clock, BarChart2, Leaf, Eye, Trash2, Shield } from 'lucide-react';
import { DESTINATIONS, GUIDES } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const MOCK_USERS = [
  { _id: 'u1', name: 'Arjun Mehta', email: 'arjun@example.com', role: 'tourist', createdAt: '2026-01-15', bookings: 3 },
  { _id: 'u2', name: 'Sneha Rao', email: 'sneha@example.com', role: 'tourist', createdAt: '2026-02-01', bookings: 1 },
  { _id: 'u3', name: 'Kiran Sharma', email: 'kiran@example.com', role: 'guide', createdAt: '2026-01-20', bookings: 0 },
  { _id: 'u4', name: 'Ramesh Kumar', email: 'ramesh@example.com', role: 'tourist', createdAt: '2026-02-18', bookings: 2 },
];

const MOCK_GUIDE_REQUESTS = [
  { _id: 'gr1', name: 'Amrita Nair', email: 'amrita@example.com', state: 'Kerala', specialization: 'Eco Tours', experience: 5, status: 'pending', submittedAt: '2026-03-01' },
  { _id: 'gr2', name: 'Vikram Singh', email: 'vikram@example.com', state: 'Rajasthan', specialization: 'Heritage', experience: 8, status: 'pending', submittedAt: '2026-03-05' },
];

const STATS = [
  { icon: Users, label: 'Total Users', value: '12,453', change: '+18%', color: '#3b82f6' },
  { icon: MapPin, label: 'Destinations', value: '240', change: '+8', color: '#22c55e' },
  { icon: BookOpen, label: 'Bookings', value: '3,891', change: '+24%', color: '#f59e0b' },
  { icon: Leaf, label: 'Trees Planted', value: '3,891', change: '= bookings', color: '#16a34a' },
];

function StatsCards() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {STATS.map(({ icon: Icon, label, value, change, color }) => (
        <div key={label} className="bg-white rounded-2xl p-5 border border-stone-100">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: `${color}15` }}>
              <Icon size={20} style={{ color }} />
            </div>
            <span className="text-xs font-semibold px-2 py-1 rounded-full"
              style={{ background: 'rgba(34,197,94,0.1)', color: '#16a34a' }}>
              {change}
            </span>
          </div>
          <p className="text-2xl font-black text-gray-900 mb-0.5">{value}</p>
          <p className="text-xs text-gray-500">{label}</p>
        </div>
      ))}
    </div>
  );
}

function AnalyticsChart() {
  const months = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
  const data = [42, 68, 85, 120, 95, 140];
  const max = Math.max(...data);

  return (
    <div className="bg-white rounded-2xl p-6 border border-stone-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold text-gray-800">Booking Trends</h3>
          <p className="text-xs text-gray-400">Last 6 months</p>
        </div>
        <BarChart2 size={18} className="text-gray-400" />
      </div>
      <div className="flex items-end gap-3 h-32">
        {data.map((val, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <span className="text-xs text-gray-400">{val}</span>
            <div className="w-full rounded-t-lg transition-all duration-500"
              style={{
                height: `${(val / max) * 100}%`,
                background: i === data.length - 1
                  ? 'var(--forest-mid)'
                  : 'rgba(74,138,93,0.2)',
              }} />
            <span className="text-xs text-gray-400">{months[i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function UsersTab() {
  return (
    <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
      <div className="p-5 border-b border-stone-50">
        <h3 className="font-semibold text-gray-800">Manage Users</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr style={{ background: 'var(--warm-white)' }}>
              {['User', 'Email', 'Role', 'Joined', 'Bookings', 'Actions'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MOCK_USERS.map((user, i) => (
              <tr key={user._id} className={`border-t border-stone-50 hover:bg-stone-50 transition-colors ${i % 2 === 0 ? '' : 'bg-stone-25'}`}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full overflow-hidden">
                      <img src={`https://ui-avatars.com/api/?name=${user.name}&background=7aad87&color=fff`} alt={user.name} className="w-full h-full" />
                    </div>
                    <span className="text-sm font-medium text-gray-800">{user.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-500">{user.email}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold capitalize"
                    style={{
                      background: user.role === 'guide' ? 'rgba(200,137,42,0.12)' : 'rgba(74,138,93,0.12)',
                      color: user.role === 'guide' ? 'var(--ochre)' : 'var(--forest-mid)',
                    }}>
                    {user.role}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-500">{new Date(user.createdAt).toLocaleDateString('en-IN')}</td>
                <td className="px-4 py-3 text-sm text-gray-600 font-medium">{user.bookings}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <button className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-stone-100 transition-colors">
                      <Eye size={13} className="text-gray-400" />
                    </button>
                    <button className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-red-50 transition-colors">
                      <Trash2 size={13} className="text-red-400" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function GuidesTab() {
  const [requests, setRequests] = useState(MOCK_GUIDE_REQUESTS);

  const approve = (id) => setRequests(r => r.map(g => g._id === id ? {...g, status: 'approved'} : g));
  const reject = (id) => setRequests(r => r.map(g => g._id === id ? {...g, status: 'rejected'} : g));

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
        <div className="p-5 border-b border-stone-50">
          <h3 className="font-semibold text-gray-800">Guide Approval Requests</h3>
          <p className="text-xs text-gray-400">{requests.filter(r => r.status === 'pending').length} pending approval</p>
        </div>
        <div className="divide-y divide-stone-50">
          {requests.map(req => (
            <div key={req._id} className="p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden">
                  <img src={`https://ui-avatars.com/api/?name=${req.name}&background=c8892a&color=fff`} alt={req.name} className="w-full h-full" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-gray-800">{req.name}</p>
                  <p className="text-xs text-gray-500">{req.state} · {req.specialization} · {req.experience} yrs exp</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {req.status === 'pending' ? (
                  <>
                    <button onClick={() => approve(req._id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-colors"
                      style={{ background: 'var(--forest-mid)' }}>
                      <CheckCircle size={13} /> Approve
                    </button>
                    <button onClick={() => reject(req._id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-red-500 border border-red-200 hover:bg-red-50 transition-colors">
                      <XCircle size={13} /> Reject
                    </button>
                  </>
                ) : (
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    req.status === 'approved' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'
                  }`}>
                    {req.status === 'approved' ? '✓ Approved' : '✗ Rejected'}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Verified guides */}
      <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
        <div className="p-5 border-b border-stone-50">
          <h3 className="font-semibold text-gray-800">Verified Guides</h3>
        </div>
        <div className="divide-y divide-stone-50">
          {GUIDES.map(guide => (
            <div key={guide._id} className="p-5 flex items-center gap-4">
              <img src={guide.avatar} alt={guide.name} className="w-10 h-10 rounded-full object-cover" />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-sm text-gray-800">{guide.name}</p>
                  <Shield size={13} className="text-blue-400" />
                </div>
                <p className="text-xs text-gray-500">{guide.state} · {guide.specializations.slice(0, 2).join(', ')}</p>
              </div>
              <div className="flex items-center gap-1">
                <Star size={13} fill="#f59e0b" stroke="none" />
                <span className="text-sm font-semibold">{guide.rating}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DestinationsTab() {
  const [destinations, setDestinations] = useState(DESTINATIONS.map(d => ({...d, adminApproved: true})));

  return (
    <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
      <div className="p-5 border-b border-stone-50 flex items-center justify-between">
        <h3 className="font-semibold text-gray-800">Manage Destinations</h3>
        <button className="btn-primary text-sm px-4 py-2">+ Add New</button>
      </div>
      <div className="divide-y divide-stone-50">
        {destinations.slice(0, 6).map(dest => (
          <div key={dest._id} className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
              <img src={dest.images?.[0]} alt={dest.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm text-gray-800">{dest.name}</p>
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <span>{dest.state}</span>
                <span className="capitalize">{dest.category}</span>
                <span>Eco: {dest.ecoScore}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-600">Active</span>
              <button className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-stone-100">
                <Eye size={13} className="text-gray-400" />
              </button>
              <button className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-red-50">
                <Trash2 size={13} className="text-red-400" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <p className="text-xl font-semibold text-gray-700 mb-2">Access Denied</p>
          <p className="text-gray-500 mb-4">Admin access required</p>
          <button onClick={() => navigate('/')} className="btn-primary">Go Home</button>
        </div>
      </div>
    );
  }

  const TABS = [
    { id: 'overview', label: 'Overview', icon: BarChart2 },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'guides', label: 'Guides', icon: Shield },
    { id: 'destinations', label: 'Destinations', icon: MapPin },
  ];

  return (
    <div className="min-h-screen pt-20" style={{ background: 'var(--cream)' }}>
      {/* Header */}
      <div style={{ background: 'var(--forest)', paddingTop: '24px' }} className="pb-12">
        <div className="max-w-7xl mx-auto px-4 pt-4">
          <p className="text-green-300 text-sm font-semibold mb-1">Admin Panel</p>
          <h1 className="font-display text-3xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
            Platform Dashboard
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Tab nav */}
        <div className="flex gap-1 mb-8 bg-white p-1 rounded-xl border border-stone-100 w-fit">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActiveTab(id)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all"
              style={{
                background: activeTab === id ? 'var(--forest-mid)' : 'transparent',
                color: activeTab === id ? 'white' : 'var(--text-secondary)',
              }}>
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div>
            <StatsCards />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AnalyticsChart />
              <div className="bg-white rounded-2xl p-6 border border-stone-100">
                <h3 className="font-semibold text-gray-800 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  {[
                    { label: 'Review guide applications', badge: '2 pending', color: '#f59e0b' },
                    { label: 'Approve new destinations', badge: '3 pending', color: '#3b82f6' },
                    { label: 'Export monthly report', badge: null, color: '#6b7280' },
                    { label: 'Manage eco certifications', badge: null, color: '#16a34a' },
                  ].map(({ label, badge, color }) => (
                    <button key={label}
                      className="w-full flex items-center justify-between p-3.5 rounded-xl hover:bg-stone-50 transition-colors border border-stone-100">
                      <span className="text-sm font-medium text-gray-700">{label}</span>
                      {badge && (
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full"
                          style={{ background: `${color}15`, color }}>
                          {badge}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && <UsersTab />}
        {activeTab === 'guides' && <GuidesTab />}
        {activeTab === 'destinations' && <DestinationsTab />}
      </div>
    </div>
  );
}
