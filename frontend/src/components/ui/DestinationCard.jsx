import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, MapPin, Clock, Zap, Leaf } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

function EcoScoreBadge({ score }) {
  const color = score >= 90 ? '#22c55e' : score >= 75 ? '#84cc16' : score >= 60 ? '#eab308' : '#f97316';
  const label = score >= 90 ? 'Excellent' : score >= 75 ? 'Good' : score >= 60 ? 'Fair' : 'Basic';
  return (
    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold"
      style={{ background: `${color}22`, border: `1px solid ${color}44`, color }}>
      <Leaf size={10} />
      <span>{score} · {label}</span>
    </div>
  );
}

export default function DestinationCard({ destination, className = '', onWishlistToggle }) {
  const [wishlisted, setWishlisted] = useState(destination.wishlisted || false);
  const [imgError, setImgError] = useState(false);
  const { user } = useAuth();

  const handleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      window.location.href = '/login';
      return;
    }
    setWishlisted(!wishlisted);
    if (onWishlistToggle) onWishlistToggle(destination._id, !wishlisted);
  };

  const categoryColor = destination.category === 'eco'
    ? { bg: 'rgba(74,138,93,0.15)', color: 'var(--forest-mid)', label: '🌿 Eco' }
    : { bg: 'rgba(200,137,42,0.15)', color: 'var(--ochre)', label: '🏛 Cultural' };

  return (
    <Link to={`/destinations/${destination._id}`}
      className={`block rounded-2xl overflow-hidden bg-white card-hover group ${className}`}
      style={{ boxShadow: '0 2px 16px rgba(26,58,42,0.06)' }}>
      {/* Image */}
      <div className="relative overflow-hidden h-52">
        <img
          src={imgError ? 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600' : destination.images?.[0]}
          alt={destination.name}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)' }} />

        {/* Top badges */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
          <div className="px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-sm"
            style={{ background: 'rgba(255,255,255,0.9)', color: categoryColor.color, backdropFilter: 'blur(8px)' }}>
            {categoryColor.label}
          </div>
          <button onClick={handleWishlist}
            className="w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-all"
            style={{ background: 'rgba(255,255,255,0.9)' }}>
            <Heart size={14}
              fill={wishlisted ? '#ef4444' : 'none'}
              stroke={wishlisted ? '#ef4444' : '#666'}
            />
          </button>
        </div>

        {/* Bottom info */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <div className="flex items-center gap-1.5 text-white">
            <MapPin size={12} className="opacity-80" />
            <span className="text-xs font-medium opacity-90">{destination.state}</span>
          </div>
          <EcoScoreBadge score={destination.ecoScore} />
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display text-base font-bold leading-snug text-gray-900 group-hover:text-forest-mid transition-colors"
            style={{ fontFamily: 'Playfair Display, serif', lineClamp: 2 }}>
            {destination.name}
          </h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star size={13} fill="#f59e0b" stroke="none" />
            <span className="text-sm font-bold text-gray-800">{destination.rating}</span>
            <span className="text-xs text-gray-400">({destination.reviewCount})</span>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-gray-500 mb-3 line-clamp-2">{destination.shortDesc}</p>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {destination.tags?.slice(0, 3).map((tag) => (
            <span key={tag} className="tag" style={{ fontSize: '11px', padding: '2px 8px' }}>{tag}</span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-stone-100">
          <div className="flex items-center gap-1 text-gray-500">
            <Clock size={12} />
            <span className="text-xs">{destination.duration}</span>
          </div>
          <div className="text-right">
            <span className="text-xs text-gray-400">from </span>
            <span className="text-base font-bold" style={{ color: 'var(--forest-mid)' }}>
              ₹{destination.price?.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
