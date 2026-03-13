import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Leaf, User, Mail, Lock, Phone, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const DEMO_USERS = {
  tourist: { name: 'Arjun Mehta', email: 'tourist@demo.com', role: 'tourist', avatar: '' },
  guide: { name: 'Priya Sharma', email: 'guide@demo.com', role: 'guide', avatar: '' },
  admin: { name: 'Admin User', email: 'admin@demo.com', role: 'admin', avatar: '' },
};

export function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));

    const demoUser = Object.values(DEMO_USERS).find(u => u.email === form.email);
    if (demoUser && form.password === 'demo123') {
      login(demoUser, `demo-token-${demoUser.role}`);
      toast.success(`Welcome back, ${demoUser.name.split(' ')[0]}! 🌿`);
      navigate(demoUser.role === 'admin' ? '/admin' : demoUser.role === 'guide' ? '/guide-dashboard' : '/dashboard');
    } else {
      toast.error('Invalid credentials. Use demo accounts below.');
    }
    setLoading(false);
  };

  const loginAsDemo = async (role) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const user = DEMO_USERS[role];
    login(user, `demo-token-${role}`);
    toast.success(`Logged in as ${user.name} 🌿`);
    navigate(role === 'admin' ? '/admin' : role === 'guide' ? '/guide-dashboard' : '/dashboard');
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--cream)' }}>
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-12"
        style={{ background: 'linear-gradient(135deg, var(--forest) 0%, #1e5030 100%)' }}>
        <img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200"
          alt="Nature" className="absolute inset-0 w-full h-full object-cover opacity-20" />
        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-2 mb-16">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.12)' }}>
              <Leaf size={18} className="text-white" />
            </div>
            <span className="text-white text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>VanaYatra</span>
          </Link>
          <h2 className="text-4xl font-bold text-white mb-4 leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
            Your next eco adventure<br />starts here.
          </h2>
          <p className="text-white/70 text-lg leading-relaxed">
            Join 12,000+ conscious travelers discovering India's most beautiful and sustainable destinations.
          </p>
        </div>
        <div className="relative z-10 grid grid-cols-3 gap-4">
          {[
            { value: '240+', label: 'Destinations' },
            { value: '98%', label: 'Satisfaction' },
            { value: '850+', label: 'Trees Planted' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.08)' }}>
              <p className="text-2xl font-black text-white">{value}</p>
              <p className="text-xs text-white/60 mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Link to="/" className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--forest-mid)' }}>
              <Leaf size={16} className="text-white" />
            </div>
            <span className="font-bold" style={{ fontFamily: 'Playfair Display, serif', color: 'var(--forest)' }}>VanaYatra</span>
          </Link>

          <h1 className="font-display text-3xl font-bold text-gray-900 mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
            Welcome back
          </h1>
          <p className="text-gray-500 mb-8">Sign in to continue your journey</p>

          {/* Demo quick access */}
          <div className="mb-6 p-4 rounded-2xl" style={{ background: 'rgba(74,138,93,0.06)', border: '1px solid rgba(74,138,93,0.15)' }}>
            <p className="text-xs font-semibold text-gray-600 mb-3">🎯 Quick Demo Access:</p>
            <div className="flex gap-2">
              {Object.entries(DEMO_USERS).map(([role, { name }]) => (
                <button key={role} onClick={() => loginAsDemo(role)}
                  disabled={loading}
                  className="flex-1 py-2 text-xs font-semibold rounded-lg transition-all capitalize hover:opacity-80"
                  style={{ background: 'var(--forest-mid)', color: 'white' }}>
                  {role}
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-2">Or use email: tourist@demo.com · password: demo123</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="email" required placeholder="Email address"
                value={form.email} onChange={e => handleChange('email', e.target.value)}
                className="input-field pl-11" />
            </div>
            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type={showPass ? 'text' : 'password'} required placeholder="Password"
                value={form.password} onChange={e => handleChange('password', e.target.value)}
                className="input-field pl-11 pr-11" />
              <button type="button" onClick={() => setShowPass(!showPass)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary w-full justify-center text-base">
              {loading
                ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <><span>Sign In</span><ArrowRight size={16} /></>
              }
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="font-semibold hover:underline" style={{ color: 'var(--forest-mid)' }}>
              Create one free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', role: 'tourist' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreed) { toast.error('Please agree to terms'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    const user = { name: form.name, email: form.email, role: form.role, avatar: '' };
    login(user, `new-token-${Date.now()}`);
    toast.success(`Welcome to VanaYatra, ${form.name.split(' ')[0]}! 🌿`);
    navigate('/dashboard');
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--cream)' }}>
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-center p-12"
        style={{ background: 'linear-gradient(135deg, var(--ochre) 0%, var(--clay) 100%)' }}>
        <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200"
          alt="Culture" className="absolute inset-0 w-full h-full object-cover opacity-15" />
        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-2 mb-12">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.15)' }}>
              <Leaf size={18} className="text-white" />
            </div>
            <span className="text-white text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>VanaYatra</span>
          </Link>
          <h2 className="text-4xl font-bold text-white mb-4 leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
            Join the conscious<br />traveler community.
          </h2>
          <p className="text-white/80 text-lg leading-relaxed mb-8">
            Discover hidden gems, support local communities, and make every trip count.
          </p>
          <div className="space-y-3">
            {[
              '🌿 Access 240+ verified eco destinations',
              '🗺 AI-powered personalized recommendations',
              '🤝 Connect with certified local guides',
              '🌳 Every booking plants a tree',
            ].map(item => (
              <div key={item} className="flex items-center gap-3 text-white/90 text-sm">{item}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Link to="/" className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--forest-mid)' }}>
              <Leaf size={16} className="text-white" />
            </div>
            <span className="font-bold" style={{ fontFamily: 'Playfair Display, serif', color: 'var(--forest)' }}>VanaYatra</span>
          </Link>

          <h1 className="font-display text-3xl font-bold text-gray-900 mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
            Create your account
          </h1>
          <p className="text-gray-500 mb-6">Start your sustainable journey today</p>

          {/* Role selection */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { value: 'tourist', label: '🧳 Traveler', desc: 'Explore & book experiences' },
              { value: 'guide', label: '🗺 Local Guide', desc: 'List & host experiences' },
            ].map(({ value, label, desc }) => (
              <button key={value} type="button"
                onClick={() => handleChange('role', value)}
                className={`p-4 rounded-xl text-left transition-all border-2 ${
                  form.role === value ? 'border-green-400 bg-green-50' : 'border-stone-200 bg-white'
                }`}>
                <p className="font-semibold text-sm text-gray-800 mb-0.5">{label}</p>
                <p className="text-xs text-gray-500">{desc}</p>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" required placeholder="Full name"
                value={form.name} onChange={e => handleChange('name', e.target.value)}
                className="input-field pl-11" />
            </div>
            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="email" required placeholder="Email address"
                value={form.email} onChange={e => handleChange('email', e.target.value)}
                className="input-field pl-11" />
            </div>
            <div className="relative">
              <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="tel" placeholder="Phone number (optional)"
                value={form.phone} onChange={e => handleChange('phone', e.target.value)}
                className="input-field pl-11" />
            </div>
            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type={showPass ? 'text' : 'password'} required
                placeholder="Create a password (min 8 chars)" minLength={8}
                value={form.password} onChange={e => handleChange('password', e.target.value)}
                className="input-field pl-11 pr-11" />
              <button type="button" onClick={() => setShowPass(!showPass)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <label className="flex items-start gap-2.5 cursor-pointer">
              <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)}
                className="mt-0.5" />
              <span className="text-sm text-gray-500">
                I agree to the{' '}
                <a href="#" className="font-medium hover:underline" style={{ color: 'var(--forest-mid)' }}>Terms of Service</a>
                {' '}and{' '}
                <a href="#" className="font-medium hover:underline" style={{ color: 'var(--forest-mid)' }}>Privacy Policy</a>
              </span>
            </label>

            <button type="submit" disabled={loading || !agreed}
              className="btn-primary w-full justify-center text-base"
              style={{ opacity: !agreed ? 0.6 : 1 }}>
              {loading
                ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <><span>Create Account</span><ArrowRight size={16} /></>
              }
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold hover:underline" style={{ color: 'var(--forest-mid)' }}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
