/**
 * Reviews section
 * Renders real reviews from data/reviews.ts. While that list is empty it shows
 * an honest "be one of our first reviews" prompt instead of placeholder quotes.
 */

import { useState } from 'react';
import { Link } from 'wouter';
import { Star, Languages, ExternalLink, MessageSquareQuote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { reviews, REVIEW_LINK, type Review } from '@/data/reviews';

function formatDate(ym: string) {
  const [y, m] = ym.split('-').map(Number);
  if (!y || !m) return ym;
  return new Date(y, m - 1).toLocaleDateString('en-CA', { year: 'numeric', month: 'long' });
}

function ReviewLinkButton({ className = '' }: { className?: string }) {
  const cls = `bg-[var(--accent-copper-strong)] text-[var(--primary-light)] hover:bg-[var(--accent-copper-deep)] font-semibold px-8 py-3 min-h-11 ${className}`;
  if (REVIEW_LINK) {
    return (
      <Button asChild className={cls}>
        <a href={REVIEW_LINK} target="_blank" rel="noopener noreferrer">
          Leave a review <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </Button>
    );
  }
  return (
    <Button asChild className={cls}>
      <Link href="/contact?topic=review">Share your experience</Link>
    </Button>
  );
}

function ReviewCard({ review, featured = false }: { review: Review; featured?: boolean }) {
  const [showTranslation, setShowTranslation] = useState(false);
  const isZh = review.lang === 'zh';
  const text = isZh && showTranslation && review.translation ? review.translation : review.quote;

  return (
    <figure
      className={`group relative bg-white border border-[#e5e5e5] rounded-sm flex flex-col transition-[box-shadow,border-color] duration-200 hover:shadow-lg hover:border-[var(--accent-copper)] ${
        featured ? 'md:col-span-2 md:flex-row overflow-hidden' : ''
      }`}
    >
      {featured && review.photo && (
        <img
          src={review.photo}
          alt={`${review.job} in ${review.area}`}
          width={640}
          height={480}
          loading="lazy"
          className="w-full md:w-2/5 aspect-[4/3] md:aspect-auto object-cover"
        />
      )}
      <div className={`flex flex-col flex-1 ${featured ? 'p-8 md:p-10' : 'p-6'}`}>
        <div className="flex items-center justify-between gap-4 mb-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-copper-strong)]">
            {review.job} · {review.area}
          </span>
          <span className="flex gap-0.5" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[var(--accent-copper)] text-[var(--accent-copper)]" aria-hidden="true" />
            ))}
          </span>
        </div>

        <blockquote
          lang={isZh && !showTranslation ? 'zh' : 'en'}
          className={`text-[var(--text-primary)] leading-relaxed flex-1 ${featured ? 'text-xl md:text-2xl font-serif' : 'text-base'}`}
        >
          <p>&ldquo;{text}&rdquo;</p>
        </blockquote>

        {isZh && review.translation && (
          <button
            type="button"
            onClick={() => setShowTranslation((v) => !v)}
            aria-pressed={showTranslation}
            className="mt-4 self-start inline-flex items-center gap-2 min-h-11 text-sm font-semibold text-[var(--accent-copper-strong)] hover:text-[var(--accent-copper-deep)] cursor-pointer"
          >
            <Languages className="w-4 h-4" aria-hidden="true" />
            {showTranslation ? '查看原文 (View original)' : 'Show English translation'}
          </button>
        )}

        <figcaption className="mt-6 pt-4 border-t border-[#ececec] flex flex-wrap items-baseline justify-between gap-2 text-sm">
          <span>
            <span className="font-semibold text-[var(--text-primary)]">{review.name}</span>
            <span className="text-[var(--text-secondary)]"> · {formatDate(review.date)}</span>
          </span>
          {review.source &&
            (review.sourceUrl ? (
              <a
                href={review.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--accent-copper-strong)] hover:underline"
              >
                on {review.source} <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span className="text-[var(--text-secondary)]">via {review.source}</span>
            ))}
        </figcaption>
      </div>
    </figure>
  );
}

/** Decorative stack of blank cards in perspective, shown in the empty state. */
function EmptyStackArt() {
  return (
    <div aria-hidden="true" className="review-stack relative h-64 md:h-80 w-full max-w-sm mx-auto">
      {[2, 1, 0].map((i) => (
        <div
          key={i}
          className="review-stack-card absolute inset-x-6 top-10 h-40 md:h-48 bg-white border border-[#e5e5e5] rounded-sm shadow-md p-5"
          style={{ ['--i' as string]: i }}
        >
          <div className="flex gap-1 mb-4">
            {Array.from({ length: 5 }).map((_, s) => (
              <Star
                key={s}
                className={`w-4 h-4 ${i === 0 ? 'fill-[var(--accent-copper)] text-[var(--accent-copper)]' : 'text-[#d9d9d9]'}`}
              />
            ))}
          </div>
          <div className="space-y-2">
            <div className="h-2 rounded bg-[#ececec] w-full" />
            <div className="h-2 rounded bg-[#ececec] w-5/6" />
            <div className="h-2 rounded bg-[#ececec] w-2/3" />
          </div>
          {i === 0 && <MessageSquareQuote className="absolute bottom-4 right-4 w-7 h-7 text-[var(--accent-copper)]" />}
        </div>
      ))}
    </div>
  );
}

export function Reviews() {
  const [featured, ...rest] = reviews;

  return (
    <section className="py-16 md:py-24" aria-labelledby="reviews-heading">
      <div className="container">
        {reviews.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="h-1 w-16 bg-[var(--accent-copper)] mb-6" />
              <h2 id="reviews-heading" className="text-4xl md:text-5xl font-serif font-bold text-[var(--text-primary)] mb-4">
                Reviews, from real customers only
              </h2>
              <p className="text-lg text-[var(--text-secondary)] max-w-xl mb-4 leading-relaxed">
                We&rsquo;re new online and we won&rsquo;t fill this space with made-up quotes. Every review here
                will come from a homeowner Peter has actually worked for.
              </p>
              <p className="text-lg text-[var(--text-secondary)] max-w-xl mb-8 leading-relaxed">
                Had work done with us? We&rsquo;d be grateful to hear how it went, in English or 中文.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <ReviewLinkButton />
                <Button
                  asChild
                  variant="outline"
                  className="border-[var(--accent-copper-strong)] text-[var(--accent-copper-strong)] hover:bg-[var(--accent-copper-strong)] hover:text-[var(--primary-light)] font-semibold px-8 py-3 min-h-11"
                >
                  <Link href="/contact">Get a free estimate</Link>
                </Button>
              </div>
            </div>
            <EmptyStackArt />
          </div>
        ) : (
          <>
            <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                <div className="h-1 w-16 bg-[var(--accent-copper)] mb-6" />
                <h2 id="reviews-heading" className="text-4xl md:text-5xl font-serif font-bold text-[var(--text-primary)] mb-2">
                  What Customers Say
                </h2>
                <p className="text-lg text-[var(--text-secondary)]">
                  {reviews.length} review{reviews.length === 1 ? '' : 's'} from homeowners across Metro Vancouver
                </p>
              </div>
              <ReviewLinkButton className="self-start md:self-auto" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ReviewCard review={featured} featured />
              {rest.map((r, i) => (
                <ReviewCard key={i} review={r} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
