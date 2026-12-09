/**
 * Reviews Page
 * Design: Pacific Northwest Industrial Minimalism
 * Published customer reviews + a dedicated "leave a review" form
 * (separate from the free-estimate form on the Contact page).
 */

import { useState } from 'react';
import { Link } from 'wouter';
import { Star, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ReviewCard } from '@/components/ReviewCard';
import { reviews } from '@/data/reviews';

const FORMSPREE_URL = 'https://formspree.io/f/xgobvldz';

const JOB_TYPES = [
  'Asphalt Shingle Roofing',
  'Cedar Roofing',
  'Torch-On Roofing',
  'Tile Roofing',
  'Skylight Repair',
  'Gutter & Drainage',
  'Emergency Repair',
  'Painting',
  'Other',
];

const AREAS = ['Delta', 'Surrey', 'Burnaby', 'Richmond', 'Vancouver', 'White Rock', 'Coquitlam', 'Langley', 'Maple Ridge', 'Pitt Meadows'];

const RATING_LABELS = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'];

type FormState = {
  rating: number;
  name: string;
  email: string;
  area: string;
  job: string;
  review: string;
  publish: boolean;
};

const EMPTY: FormState = { rating: 0, name: '', email: '', area: '', job: '', review: '', publish: true };

function StarRatingInput({ value, onChange, error }: { value: number; onChange: (n: number) => void; error?: string }) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;

  return (
    <fieldset aria-describedby={error ? 'rating-error' : undefined}>
      <legend className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
        Your rating <span className="text-[var(--accent-copper)]">*</span>
      </legend>
      <div className="flex items-center gap-4">
        <div className="flex" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <label
              key={n}
              className="cursor-pointer p-1 -m-0.5 rounded-sm has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[var(--accent-copper)]"
              onMouseEnter={() => setHover(n)}
            >
              <input
                type="radio"
                name="rating"
                value={n}
                checked={value === n}
                onChange={() => onChange(n)}
                className="sr-only"
              />
              <span className="sr-only">
                {n} star{n > 1 ? 's' : ''}, {RATING_LABELS[n]}
              </span>
              <Star
                aria-hidden="true"
                className={`w-9 h-9 transition-transform duration-150 ${
                  n <= shown ? 'fill-[var(--accent-copper)] text-[var(--accent-copper)]' : 'text-[#cfcfcf]'
                } ${n === hover ? 'scale-110' : ''}`}
              />
            </label>
          ))}
        </div>
        <span className="text-sm font-medium text-[var(--text-secondary)] min-w-[5rem]" aria-hidden="true">
          {RATING_LABELS[shown]}
        </span>
      </div>
      {error && (
        <p id="rating-error" className="text-sm text-red-600 mt-2 flex items-center gap-1">
          <AlertCircle size={14} /> {error}
        </p>
      )}
    </fieldset>
  );
}

function ReviewForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: '' }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.rating) e.rating = 'Please choose a star rating';
    if (!form.name.trim()) e.name = 'Please enter your name';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email';
    if (!form.area.trim()) e.area = 'Please tell us where the job was';
    if (!form.job) e.job = 'Please choose the type of work';
    if (form.review.trim().length < 20) e.review = 'Please write at least a sentence or two (20+ characters)';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `New customer review: ${form.rating}/5 from ${form.name}`,
          formType: 'Customer review',
          rating: `${form.rating} / 5`,
          name: form.name,
          email: form.email,
          area: form.area,
          jobType: form.job,
          review: form.review,
          okToPublish: form.publish ? 'Yes, first name + last initial' : 'No, keep private',
        }),
      });
      if (!res.ok) throw new Error();
      setStatus('sent');
      setForm(EMPTY);
    } catch {
      setStatus('idle');
      setErrors({ submit: 'Something went wrong sending your review. Please try again, or call 778 321 3385.' });
    }
  };

  const field = (hasError: boolean) =>
    `w-full px-4 py-3 border rounded-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent-copper)] focus:border-transparent transition-colors ${
      hasError ? 'border-red-500 bg-red-50' : 'border-[#e5e5e5] bg-white'
    }`;

  if (status === 'sent') {
    return (
      <div className="text-center py-10" role="status">
        <CheckCircle className="w-12 h-12 text-[var(--accent-copper)] mx-auto mb-4" />
        <h3 className="text-2xl font-serif font-bold text-[var(--text-primary)] mb-2">Thank you!</h3>
        <p className="text-[var(--text-secondary)] mb-6">
          Peter reads every review personally. If you said it&rsquo;s okay to publish, it will appear here soon.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="text-[var(--accent-copper)] font-semibold hover:text-[var(--accent-copper-dark)] cursor-pointer"
        >
          Write another review
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <StarRatingInput value={form.rating} onChange={(n) => set('rating', n)} error={errors.rating} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="r-name" className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
            Your name <span className="text-[var(--accent-copper)]">*</span>
          </label>
          <input
            id="r-name"
            autoComplete="name"
            value={form.name}
            onChange={(e) => set('name', e.target.value)}
            className={field(!!errors.name)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'r-name-error' : undefined}
          />
          {errors.name && <p id="r-name-error" className="text-sm text-red-600 mt-1">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="r-email" className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
            Email <span className="font-normal text-[var(--text-secondary)]">(optional, never shown)</span>
          </label>
          <input
            id="r-email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => set('email', e.target.value)}
            className={field(!!errors.email)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'r-email-error' : undefined}
          />
          {errors.email && <p id="r-email-error" className="text-sm text-red-600 mt-1">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="r-area" className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
            City <span className="text-[var(--accent-copper)]">*</span>
          </label>
          <input
            id="r-area"
            list="r-area-list"
            value={form.area}
            onChange={(e) => set('area', e.target.value)}
            className={field(!!errors.area)}
            aria-invalid={!!errors.area}
            aria-describedby={errors.area ? 'r-area-error' : undefined}
          />
          <datalist id="r-area-list">
            {AREAS.map((a) => (
              <option key={a} value={a} />
            ))}
          </datalist>
          {errors.area && <p id="r-area-error" className="text-sm text-red-600 mt-1">{errors.area}</p>}
        </div>
        <div>
          <label htmlFor="r-job" className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
            Type of work <span className="text-[var(--accent-copper)]">*</span>
          </label>
          <select
            id="r-job"
            value={form.job}
            onChange={(e) => set('job', e.target.value)}
            className={field(!!errors.job)}
            aria-invalid={!!errors.job}
            aria-describedby={errors.job ? 'r-job-error' : undefined}
          >
            <option value="">Select...</option>
            {JOB_TYPES.map((j) => (
              <option key={j} value={j}>
                {j}
              </option>
            ))}
          </select>
          {errors.job && <p id="r-job-error" className="text-sm text-red-600 mt-1">{errors.job}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="r-review" className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
          Your review <span className="text-[var(--accent-copper)]">*</span>
        </label>
        <textarea
          id="r-review"
          rows={6}
          value={form.review}
          onChange={(e) => set('review', e.target.value)}
          placeholder="How did the job go? English or 中文 is fine."
          className={`${field(!!errors.review)} resize-y`}
          aria-invalid={!!errors.review}
          aria-describedby={errors.review ? 'r-review-error' : undefined}
        />
        {errors.review && <p id="r-review-error" className="text-sm text-red-600 mt-1">{errors.review}</p>}
      </div>

      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={form.publish}
          onChange={(e) => set('publish', e.target.checked)}
          className="mt-1 w-4 h-4 accent-[var(--accent-copper)]"
        />
        <span className="text-sm text-[var(--text-secondary)] leading-relaxed">
          You may publish my review on this website with my first name and last initial.
        </span>
      </label>

      {errors.submit && (
        <p className="text-sm text-red-600 flex items-center gap-2" role="alert">
          <AlertCircle size={16} /> {errors.submit}
        </p>
      )}

      <Button
        type="submit"
        disabled={status === 'sending'}
        className="w-full bg-[var(--accent-copper)] text-[var(--primary-light)] hover:bg-[var(--accent-copper-dark)] font-semibold py-3 h-auto disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending...' : 'Submit review'}
      </Button>
    </form>
  );
}

export default function Reviews() {
  return (
    <main id="main-content" className="min-h-screen">
      {/* Hero */}
      <section className="bg-[var(--primary-dark)] text-[var(--text-light)] py-16 md:py-24">
        <div className="container">
          <div className="h-1 w-16 bg-[var(--accent-copper)] mb-6" />
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">Customer Reviews</h1>
          <p className="text-lg text-gray-300 max-w-2xl">
            Every review on this page comes from a homeowner Peter has worked for, posted with their permission.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Published reviews */}
          <div className="lg:col-span-3">
            <div className="h-1 w-16 bg-[var(--accent-copper)] mb-6" />
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[var(--text-primary)] mb-8">
              {reviews.length > 0 ? `${reviews.length} review${reviews.length === 1 ? '' : 's'}` : 'No reviews yet'}
            </h2>
            {reviews.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {reviews.map((r, i) => (
                  <ReviewCard key={i} review={r} />
                ))}
              </div>
            ) : (
              <div className="border border-dashed border-[#d4d4d4] rounded-sm p-8 md:p-10">
                <p className="text-lg text-[var(--text-primary)] mb-2 font-serif">We&rsquo;re new online.</p>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  Rather than fill this page with made-up quotes, we&rsquo;re waiting for real ones. If Peter has
                  worked on your home, your review would mean a lot to a small family business.
                </p>
              </div>
            )}
          </div>

          {/* Leave a review */}
          <aside id="leave-a-review" className="lg:col-span-2 lg:sticky lg:top-28 bg-white border border-[#e5e5e5] rounded-sm shadow-sm">
            <div className="h-1 bg-[var(--accent-copper)]" />
            <div className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-[var(--text-primary)] mb-2">Leave a review</h2>
              <p className="text-sm text-[var(--text-secondary)] mb-8">
                Looking for a quote instead?{' '}
                <Link href="/contact" className="text-[var(--accent-copper)] font-semibold hover:text-[var(--accent-copper-dark)]">
                  Request a free estimate
                </Link>
                .
              </p>
              <ReviewForm />
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
