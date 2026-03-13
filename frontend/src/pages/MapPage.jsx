import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import { MapPin, Leaf, Filter } from 'lucide-react';
import { DESTINATIONS } from '../data/mockData';

const ecoIcon = L.divIcon({
  className: '',
  html: `<div style="width:32px;height:32px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#2d5a3d;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;">
    <span style="transform:rotate(45deg);font-size:14px;">🌿</span>
  </div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -36],
});

const culturalIcon = L.divIcon({
  className: '',
  html: `<div style="width:32px;height:32px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#c8892a;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;">
    <span style="transform:rotate(45deg);font-size:14px;">🏛</span>
  </div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -36],
});

export default function MapPage() {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? DESTINATIONS : DESTINATIONS.filter(d => d.category === filter);

  return (
    <div className="min-h-screen pt-16" style={{ background: 'var(--cream)' }}>
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="font-display text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
              Interactive Destination Map
            </h1>
            <p className="text-sm text-gray-500">{filtered.length} destinations across India</p>
          </div>
          <div className="flex gap-2">
            {[
              { value: 'all', label: 'All', icon: '📍' },
              { value: 'eco', label: '🌿 Eco', icon: '' },
              { value: 'cultural', label: '🏛 Cultural', icon: '' },
            ].map(({ value, label }) => (
              <button key={value} onClick={() => setFilter(value)}
                className="px-3 py-2 rounded-lg text-sm font-medium transition-all"
                style={{
                  background: filter === value ? 'var(--forest-mid)' : 'white',
                  color: filter === value ? 'white' : 'var(--text-primary)',
                  border: '1px solid',
                  borderColor: filter === value ? 'var(--forest-mid)' : '#e5e7eb',
                }}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden border border-stone-100" style={{ height: '70vh' }}>
          <MapContainer
            center={[20.5937, 78.9629]}
            zoom={5}
            style={{ height: '100%', width: '100%' }}>
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; OpenStreetMap contributors'
            />
            {filtered.map(dest => dest.location && (
              <Marker
                key={dest._id}
                position={[dest.location.lat, dest.location.lng]}
                icon={dest.category === 'eco' ? ecoIcon : culturalIcon}
              >
                <Popup>
                  <div style={{ minWidth: '200px' }}>
                    <img src={dest.images?.[0]} alt={dest.name}
                      style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '6px', marginBottom: '8px' }} />
                    <strong style={{ fontSize: '14px', display: 'block', marginBottom: '4px' }}>{dest.name}</strong>
                    <p style={{ fontSize: '12px', color: '#666', marginBottom: '6px' }}>{dest.state} · ⭐ {dest.rating}</p>
                    <p style={{ fontSize: '11px', color: '#888', marginBottom: '8px' }}>
                      Eco Score: {dest.ecoScore} · From ₹{dest.price?.toLocaleString()}
                    </p>
                    <a href={`/destinations/${dest._id}`}
                      style={{ fontSize: '12px', color: '#2d5a3d', fontWeight: '600', textDecoration: 'none' }}>
                      View Details →
                    </a>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ background: 'var(--forest-mid)' }} />
            <span>Eco Tourism</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ background: 'var(--ochre)' }} />
            <span>Cultural Heritage</span>
          </div>
        </div>
      </div>
    </div>
  );
}
