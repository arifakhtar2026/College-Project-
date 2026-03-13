import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CheckCircle, Leaf, MapPin, Users, Star, Shield, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { STATES } from '../data/mockData';

const BENEFITS = [
  { icon: '💰', title: 'Earn on Your Terms', desc: 'Set your own prices and schedule. Average guides earn ₹40,000–80,000/month.' },
  { icon: '🌍', title: 'Global Reach', desc: 'Get discovered by travelers from 50+ countries through our platform.' },
  { icon: '🛡', title: 'Verified Badge', desc: 'Our verification process builds trust and gets you more bookings.' },
  { icon: '📊', title: 'Smart Dashboard', desc: 'Manage bookings, track earnings, and grow your business easily.' },
];

export default function GuideRegisterPage() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    state: '',
    city: '',
    experience: '',
    specializations: [],
    languages: [],
    bio: '',
    idProof: 'Aadhar Card',
    certifications: '',
    pricePerDay: '',
  });

  const SPEC_OPTIONS = ['Wildlife', 'Trekking', 'Cultural Tours', 'Heritage Walks', 'Photography', 'Food Tours', 'Adventure', 'Spiritual', 'Birding', 'Water Sports'];
  const LANG_OPTIONS = ['English', 'Hindi', 'Tamil', 'Telugu', 'Kannada', 'Malayalam', 'Bengali', 'Marathi', 'Gujarati', 'Punjabi', 'Odia', 'French', 'German', 'Japanese'];

  const toggle = (field, val) => {
    setForm(f => ({
      ...f,
      [field]: f[field].includes(val) ? f[field].filter(i => i !== val) : [...f[field], val],
    }));
  };

  const handleChange = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    await new Promise(r => setTimeout(r, 1000));
    setSubmitted(true);
    toast.success('Application submitted! Our team will review within 48 hours. 🌿');
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20" style={{ background: 'var(--cream)' }}>
        <div className="max-w-md text-center p-8">
          <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: 'rgba(74,138,93,0.1)' }}>
            <CheckCircle size={48} style={{ color: 'var(--forest-light)' }} />
          </div>
          <h2 className="font-display text-3xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            Application Submitted!
          </h2>
          <p className="text-gray-500 mb-2 leading-relaxed">
            Thank you for applying to join VanaYatra as a local guide. Our team will review your application and respond within 48 hours.
          </p>
          <p className="text-sm text-gray-400 mb-8">You'll receive an email at <strong>{form.email}</strong> with next steps.</p>
          <Link to="/" className="btn-primary inline-flex items-center gap-2">
            Return to Home <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20" style={{ background: 'var(--cream)' }}>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, var(--ochre) 0%, var(--clay) 100%)' }} className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-yellow-100 text-sm font-semibold mb-2">Join Our Community</p>
          <h1 className="font-display text-4xl font-bold text-white mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            Become a VanaYatra Guide
          </h1>
          <p className="text-white/70 text-lg max-w-xl">
            Turn your local knowledge into a rewarding career. Connect with eco-conscious travelers from around the world.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Benefits sidebar */}
          <div>
            <h2 className="font-semibold text-gray-800 mb-5">Why Join VanaYatra?</h2>
            <div className="space-y-4">
              {BENEFITS.map(({ icon, title, desc }) => (
                <div key={title} className="flex gap-3 p-4 bg-white rounded-xl border border-stone-100">
                  <span className="text-2xl">{icon}</span>
                  <div>
                    <p className="font-semibold text-sm text-gray-800 mb-0.5">{title}</p>
                    <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-xl" style={{ background: 'var(--forest)', color: 'white' }}>
              <div className="flex items-center gap-2 mb-2">
                <Shield size={16} className="text-green-300" />
                <p className="font-semibold text-sm">Verified Guide Badge</p>
              </div>
              <p className="text-xs text-white/70 leading-relaxed">
                Upon approval, you'll receive a verified badge that increases booking rates by up to 3x.
              </p>
            </div>
          </div>

          {/* Application form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 border border-stone-100">
              <h2 className="font-semibold text-gray-800 mb-6">Guide Application Form</h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Basic info */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-3">Personal Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Full Name *</label>
                      <input type="text" required value={form.name} onChange={e => handleChange('name', e.target.value)}
                        className="input-field" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Email *</label>
                      <input type="email" required value={form.email} onChange={e => handleChange('email', e.target.value)}
                        className="input-field" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Phone *</label>
                      <input type="tel" required value={form.phone} placeholder="+91 XXXXX XXXXX"
                        onChange={e => handleChange('phone', e.target.value)} className="input-field" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Years of Experience *</label>
                      <select required value={form.experience} onChange={e => handleChange('experience', e.target.value)} className="input-field">
                        <option value="">Select</option>
                        {['1-2 years', '3-5 years', '6-10 years', '10+ years'].map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-3">Location</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">State *</label>
                      <select required value={form.state} onChange={e => handleChange('state', e.target.value)} className="input-field">
                        <option value="">Select State</option>
                        {STATES.filter(s => s !== 'All States').map(s => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">City</label>
                      <input type="text" value={form.city} placeholder="Your base city"
                        onChange={e => handleChange('city', e.target.value)} className="input-field" />
                    </div>
                  </div>
                </div>

                {/* Specializations */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                    Specializations * (select all that apply)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SPEC_OPTIONS.map(s => (
                      <button key={s} type="button" onClick={() => toggle('specializations', s)}
                        className="px-3 py-1.5 rounded-full text-sm font-medium transition-all"
                        style={{
                          background: form.specializations.includes(s) ? 'var(--forest-mid)' : 'var(--warm-white)',
                          color: form.specializations.includes(s) ? 'white' : 'var(--text-secondary)',
                          border: `1px solid ${form.specializations.includes(s) ? 'var(--forest-mid)' : 'var(--sand)'}`,
                        }}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Languages */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                    Languages Spoken *
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {LANG_OPTIONS.map(l => (
                      <button key={l} type="button" onClick={() => toggle('languages', l)}
                        className="px-3 py-1.5 rounded-full text-sm font-medium transition-all"
                        style={{
                          background: form.languages.includes(l) ? 'var(--ochre)' : 'var(--warm-white)',
                          color: form.languages.includes(l) ? 'white' : 'var(--text-secondary)',
                          border: `1px solid ${form.languages.includes(l) ? 'var(--ochre)' : 'var(--sand)'}`,
                        }}>
                        {l}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Bio & Price */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-3">About You</h3>
                  <div className="mb-4">
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5">Your Bio *</label>
                    <textarea required value={form.bio}
                      onChange={e => handleChange('bio', e.target.value)}
                      placeholder="Tell travelers about yourself, your expertise, and what makes your tours unique..."
                      className="input-field resize-none" rows={4} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Price per Day (₹) *</label>
                      <input type="number" required value={form.pricePerDay} placeholder="e.g. 2500"
                        onChange={e => handleChange('pricePerDay', e.target.value)} className="input-field" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">ID Proof Type</label>
                      <select value={form.idProof} onChange={e => handleChange('idProof', e.target.value)} className="input-field">
                        {['Aadhar Card', 'Passport', 'Driving License', 'Voter ID'].map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                  </div>
                </div>

                <button type="submit" className="btn-primary w-full justify-center text-base mt-2">
                  Submit Application <ArrowRight size={16} />
                </button>
                <p className="text-xs text-center text-gray-400">
                  By submitting, you agree to our Guide Terms & Conditions and Community Guidelines.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
