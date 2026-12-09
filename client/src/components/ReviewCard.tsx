import { Star } from 'lucide-react';
import type { Review } from '@/data/reviews';

function formatDate(ym: string) {
  const [y, m] = ym.split('-').map(Number);
  if (!y || !m) return ym;
  return new Date(y, m - 1).toLocaleDateString('en-CA', { year: 'numeric', month: 'long' });
}

export function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="bg-white border-l-4 border-[var(--accent-copper)] p-6 rounded-sm shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col">
      <div className="flex items-center justify-between gap-3 mb-4">
        <span className="flex gap-0.5" role="img" aria-label={`${review.rating} out of 5 stars`}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Star
              key={n}
              aria-hidden="true"
              className={`w-4 h-4 ${n <= review.rating ? 'fill-[var(--accent-copper)] text-[var(--accent-copper)]' : 'text-[#d4d4d4]'}`}
            />
          ))}
        </span>
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">{review.job}</span>
      </div>
      <blockquote className="text-[var(--text-primary)] leading-relaxed flex-1">
        <p>&ldquo;{review.text}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-5 text-sm">
        <span className="font-semibold text-[var(--text-primary)]">{review.name}</span>
        <span className="text-[var(--text-secondary)]">
          {' '}
          · {review.area} · {formatDate(review.date)}
        </span>
      </figcaption>
    </figure>
  );
}
