import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  max?: number;
  size?: number;
  showValue?: boolean;
  reviewCount?: number;
}

const StarRating: React.FC<StarRatingProps> = ({
  rating,
  max = 5,
  size = 14,
  showValue = false,
  reviewCount,
}) => {
  return (
    <div className="flex items-center gap-sp-2">
      <div className="flex gap-0.5">
        {Array.from({ length: max }).map((_, i) => {
          const filled = i < Math.floor(rating);
          const partial = !filled && i < rating;
          return (
            <div key={i} className="relative" style={{ width: size, height: size }}>
              <Star
                size={size}
                className="text-text-3 fill-none absolute inset-0"
              />
              {(filled || partial) && (
                <Star
                  size={size}
                  className="text-warning fill-warning absolute inset-0"
                  style={{
                    clipPath: partial ? `inset(0 ${100 - (rating % 1) * 100}% 0 0)` : 'none',
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
      {showValue && (
        <span className="text-fs-xs font-bold text-text-2">
          {rating.toFixed(1)}
        </span>
      )}
      {reviewCount !== undefined && (
        <span className="text-[10px] font-semibold text-text-3 uppercase tracking-widest">
          ({reviewCount.toLocaleString()} reviews)
        </span>
      )}
    </div>
  );
};

export default StarRating;
