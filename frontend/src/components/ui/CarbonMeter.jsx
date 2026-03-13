import { Wind, TrendingDown } from 'lucide-react';

export default function CarbonMeter({ footprint, comparison = null }) {
  const max = 200;
  const percentage = Math.min((footprint / max) * 100, 100);
  const level = footprint < 30 ? 'Very Low' : footprint < 60 ? 'Low' : footprint < 100 ? 'Moderate' : 'High';
  const levelColor = footprint < 30 ? '#22c55e' : footprint < 60 ? '#84cc16' : footprint < 100 ? '#eab308' : '#ef4444';

  return (
    <div className="rounded-2xl p-5" style={{ background: 'linear-gradient(135deg, #f0f9f4 0%, #e8f5ed 100%)', border: '1px solid rgba(74,138,93,0.15)' }}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Wind size={16} style={{ color: 'var(--forest-light)' }} />
            <span className="text-sm font-semibold" style={{ color: 'var(--forest-mid)' }}>Carbon Footprint</span>
          </div>
          <p className="text-xs text-gray-500">Estimated CO₂ equivalent per person</p>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold" style={{ color: levelColor }}>{footprint}</span>
          <span className="text-xs text-gray-500 block">kg CO₂e</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="relative mb-3">
        <div className="h-2.5 rounded-full overflow-hidden" style={{ background: 'rgba(0,0,0,0.06)' }}>
          <div
            className="h-full rounded-full transition-all duration-1000"
            style={{
              width: `${percentage}%`,
              background: `linear-gradient(90deg, #22c55e, ${levelColor})`,
            }}
          />
        </div>
        <div className="flex justify-between mt-1.5">
          <span className="text-xs text-gray-400">0</span>
          <span className="text-xs text-gray-400">100</span>
          <span className="text-xs text-gray-400">200 kg</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full"
          style={{ background: `${levelColor}22`, color: levelColor }}>
          {level} Impact
        </span>
        {comparison && (
          <div className="flex items-center gap-1 text-xs" style={{ color: 'var(--forest-light)' }}>
            <TrendingDown size={12} />
            <span>{comparison}% less than average flight</span>
          </div>
        )}
      </div>

      <p className="text-xs text-gray-400 mt-3 leading-relaxed">
        💡 Consider train travel to reduce this by up to 75%. VanaYatra plants 1 tree for every booking to offset emissions.
      </p>
    </div>
  );
}
