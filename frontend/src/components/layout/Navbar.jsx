import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Menu, X, Leaf, ChevronDown, User, LogOut, LayoutDashboard, Heart, BookOpen } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    setDropdownOpen(false);
  };

  const navBg = isHome && !scrolled
    ? 'bg-transparent text-white'
    : 'bg-white/95 backdrop-blur-md shadow-sm text-gray-800 border-b border-stone-100';

  const logoColor = isHome && !scrolled ? 'text-white' : 'text-forest-mid';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: isHome && !scrolled ? 'rgba(255,255,255,0.2)' : 'var(--forest-mid)' }}>
            <Leaf size={16} className="text-white" />
          </div>
          <span className={`font-display text-xl font-bold tracking-tight ${isHome && !scrolled ? 'text-white' : ''}`}
            style={{ fontFamily: 'Playfair Display, serif', color: isHome && !scrolled ? 'white' : 'var(--forest)' }}>
            VanaYatra
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: 'Explore', to: '/explore' },
            { label: 'Experiences', to: '/experiences' },
            { label: 'Guides', to: '/guides' },
            { label: 'Events', to: '/events' },
          ].map(({ label, to }) => (
            <Link key={to} to={to}
              className={`text-sm font-medium transition-all duration-200 hover:opacity-70 ${
                location.pathname === to ? 'border-b-2 pb-0.5' : ''
              }`}
              style={{
                borderColor: 'var(--ochre)',
                color: isHome && !scrolled ? 'rgba(255,255,255,0.9)' : 'var(--text-primary)',
              }}>
              {label}
            </Link>
          ))}
        </div>

        {/* Auth buttons */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                  isHome && !scrolled ? 'hover:bg-white/10 text-white' : 'hover:bg-stone-50'
                }`}>
                <div className="w-7 h-7 rounded-full overflow-hidden border-2"
                  style={{ borderColor: 'var(--sage)' }}>
                  <img src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=4a8a5d&color=fff`}
                    alt={user.name} className="w-full h-full object-cover" />
                </div>
                <span className="text-sm font-medium">{user.name?.split(' ')[0]}</span>
                <ChevronDown size={14} />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 top-12 w-52 bg-white rounded-xl shadow-xl border border-stone-100 overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-stone-50">
                    <p className="text-sm font-semibold text-gray-800">{user.name}</p>
                    <p className="text-xs text-gray-500 capitalize">{user.role}</p>
                  </div>
                  {[
                    { icon: User, label: 'My Profile', to: '/dashboard' },
                    { icon: Heart, label: 'Wishlist', to: '/dashboard?tab=wishlist' },
                    { icon: BookOpen, label: 'My Bookings', to: '/dashboard?tab=bookings' },
                    ...(user.role === 'admin' ? [{ icon: LayoutDashboard, label: 'Admin Panel', to: '/admin' }] : []),
                    ...(user.role === 'guide' ? [{ icon: LayoutDashboard, label: 'Guide Dashboard', to: '/guide-dashboard' }] : []),
                  ].map(({ icon: Icon, label, to }) => (
                    <Link key={to} to={to} onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-stone-50 transition-colors">
                      <Icon size={15} className="text-gray-400" />
                      {label}
                    </Link>
                  ))}
                  <button onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors border-t border-stone-50">
                    <LogOut size={15} />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login"
                className={`text-sm font-medium px-4 py-2 rounded-lg transition-all ${
                  isHome && !scrolled ? 'text-white hover:bg-white/10' : 'hover:bg-stone-50'
                }`}>
                Sign In
              </Link>
              <Link to="/register"
                className="text-sm font-semibold px-4 py-2 rounded-lg text-white transition-all"
                style={{ background: 'var(--forest-mid)' }}>
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen
            ? <X size={22} style={{ color: isHome && !scrolled ? 'white' : 'var(--charcoal)' }} />
            : <Menu size={22} style={{ color: isHome && !scrolled ? 'white' : 'var(--charcoal)' }} />
          }
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-stone-100 px-4 py-4 space-y-1">
          {[
            { label: 'Explore', to: '/explore' },
            { label: 'Experiences', to: '/experiences' },
            { label: 'Guides', to: '/guides' },
            { label: 'Events', to: '/events' },
          ].map(({ label, to }) => (
            <Link key={to} to={to} onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-stone-50">
              {label}
            </Link>
          ))}
          <div className="pt-3 border-t border-stone-100 flex gap-2">
            {user ? (
              <button onClick={handleLogout}
                className="flex-1 py-2.5 text-sm font-medium text-red-500 border border-red-200 rounded-lg">
                Sign Out
              </button>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center py-2.5 text-sm font-medium border border-stone-200 rounded-lg">
                  Sign In
                </Link>
                <Link to="/register" onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center py-2.5 text-sm font-semibold text-white rounded-lg"
                  style={{ background: 'var(--forest-mid)' }}>
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
