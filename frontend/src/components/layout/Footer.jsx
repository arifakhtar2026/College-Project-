import { Link } from 'react-router-dom';
import { Leaf, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--forest)', color: 'rgba(255,255,255,0.8)' }} className="mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.1)' }}>
                <Leaf size={18} className="text-white" />
              </div>
              <span className="text-white text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                VanaYatra
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Connecting conscious travelers with India's most breathtaking eco and cultural destinations. Travel responsibly. Travel meaningfully.
            </p>
            <div className="flex items-center gap-3">
              {[Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                  style={{ background: 'rgba(255,255,255,0.1)' }}>
                  <Icon size={16} className="text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Explore</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Eco Destinations', to: '/explore?category=eco' },
                { label: 'Cultural Heritage', to: '/explore?category=cultural' },
                { label: 'Wildlife Sanctuaries', to: '/explore?category=wildlife' },
                { label: 'Trekking Routes', to: '/explore?category=trekking' },
                { label: 'Cultural Events', to: '/events' },
                { label: 'Local Guides', to: '/guides' },
              ].map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className="text-sm transition-colors hover:text-white"
                    style={{ color: 'rgba(255,255,255,0.6)' }}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Company</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'About Us', to: '/about' },
                { label: 'How It Works', to: '/how-it-works' },
                { label: 'Become a Guide', to: '/guide-register' },
                { label: 'Sustainability Pledge', to: '/sustainability' },
                { label: 'Blog', to: '/blog' },
                { label: 'Careers', to: '/careers' },
              ].map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className="text-sm transition-colors hover:text-white"
                    style={{ color: 'rgba(255,255,255,0.6)' }}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                <Mail size={14} className="mt-0.5 flex-shrink-0" />
                <span>hello@vanayatra.in</span>
              </li>
              <li className="flex items-start gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                <Phone size={14} className="mt-0.5 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                <span>Bengaluru, Karnataka, India</span>
              </li>
            </ul>

            {/* Eco pledge badge */}
            <div className="mt-6 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <p className="text-xs font-semibold text-white mb-1">🌿 Carbon Neutral Platform</p>
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>
                We offset 100% of platform-generated carbon emissions through certified forest conservation projects.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
            © 2026 VanaYatra. Crafted with 🌿 for conscious travelers. B.Tech Final Year Project.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a key={item} href="#" className="text-xs transition-colors hover:text-white"
                style={{ color: 'rgba(255,255,255,0.4)' }}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
