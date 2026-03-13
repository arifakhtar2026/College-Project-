import { Leaf, Droplets, Users, Wind } from 'lucide-react';

const criteria = [
  { key: 'biodiversity', label: 'Biodiversity', icon: Leaf },
  { key: 'water', label: 'Water Conservation', icon: Droplets },
  { key: 'community', label: 'Community Impact', icon: Users },
  { key: 'emissions', label: 'Low Emissions', icon: Wind },
];

export default function EcoScoreWidget({ score, breakdown }) {
  const color = score >= 90 ? '#22c55e' : score >= 75 ? '#84cc16' : score >= 60 ? '#eab308' : '#f97316';
  const label = score >= 90 ? 'Outstanding' : score >= 75 ? 'Good' : score >= 60 ? 'Fair' : 'Basic';

  const defaultBreakdown = {
    biodiversity: Math.round(score * 0.9 + Math.random() * 10),
    water: Math.round(score * 0.85 + Math.random() * 15),
    community: Math.round(score * 0.95 + Math.random() * 5),
    emissions: Math.round(score * 0.88 + Math.random() * 12),
  };

  const data = breakdown || defaultBreakdown;

  return (
    <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(74,138,93,0.15)' }}>
      {/* Header */}
      <div className="p-5 pb-4" style={{ background: 'linear-gradient(135deg, var(--forest) 0%, var(--forest-mid) 100%)' }}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-white/70 uppercase tracking-widest mb-1">Eco Score</p>
            <p className="text-4xl font-black text-white">{score}</p>
            <p className="text-sm font-medium" style={{ color: color }}>{label}</p>
          </div>
          <div className="relative w-20 h-20">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
              <circle cx="40" cy="40" r="32" fill="none" stroke={color} strokeWidth="8"
                strokeDasharray={`${(score / 100) * 201} 201`}
                strokeLinecap="round" className="transition-all duration-1000" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <Leaf size={20} className="text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Breakdown */}
      <div className="p-5 bg-white space-y-3">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Score Breakdown</p>
        {criteria.map(({ key, label, icon: Icon }) => {
          const val = Math.min(data[key] || 70, 100);
          const barColor = val >= 85 ? '#22c55e' : val >= 65 ? '#84cc16' : '#eab308';
          return (
            <div key={key}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <Icon size={13} style={{ color: 'var(--forest-light)' }} />
                  <span className="text-xs text-gray-600">{label}</span>
                </div>
                <span className="text-xs font-bold" style={{ color: barColor }}>{val}</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden" style={{ background: '#f0f0f0' }}>
                <div className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${val}%`, background: barColor }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
