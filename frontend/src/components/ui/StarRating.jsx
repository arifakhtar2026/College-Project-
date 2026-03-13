import { Star } from 'lucide-react';

export function StarRating({ rating, size = 16, showNumber = true, reviewCount }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={size}
            fill={star <= Math.floor(rating) ? '#f59e0b' : star === Math.ceil(rating) && rating % 1 >= 0.5 ? '#f59e0b' : 'none'}
            stroke={star <= rating ? '#f59e0b' : '#d1d5db'}
            strokeWidth={1.5}
          />
        ))}
      </div>
      {showNumber && (
        <span className="text-sm font-semibold text-gray-800">{rating.toFixed(1)}</span>
      )}
      {reviewCount !== undefined && (
        <span className="text-sm text-gray-400">({reviewCount} reviews)</span>
      )}
    </div>
  );
}

export function InteractiveStars({ value, onChange, size = 24 }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button key={star} type="button" onClick={() => onChange(star)}
          className="transition-transform hover:scale-110">
          <Star
            size={size}
            fill={star <= value ? '#f59e0b' : 'none'}
            stroke={star <= value ? '#f59e0b' : '#9ca3af'}
            strokeWidth={1.5}
          />
        </button>
      ))}
    </div>
  );
}
