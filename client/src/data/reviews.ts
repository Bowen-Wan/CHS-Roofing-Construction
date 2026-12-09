/**
 * Customer reviews
 *
 * Only add reviews from real customers, with their permission, copied word for word.
 * Leave this list empty until then: the Reviews section shows a
 * "be one of our first reviews" prompt while it is empty.
 *
 * Example entry:
 * {
 *   quote: 'Exact words from the customer.',
 *   name: 'First name + last initial',
 *   area: 'Richmond',
 *   job: 'Torch-on re-roof',
 *   date: '2026-11',
 *   source: 'Google',              // where the review was posted, if anywhere
 *   sourceUrl: 'https://...',      // link to the original review, if public
 *   lang: 'zh',                    // set for a review written in Mandarin
 *   translation: 'English translation shown on toggle',
 *   photo: 'https://...',          // optional photo of that job
 * }
 */

export type Review = {
  quote: string;
  name: string;
  area: string;
  job: string;
  date: string; // YYYY-MM
  source?: string;
  sourceUrl?: string;
  lang?: 'en' | 'zh';
  translation?: string;
  photo?: string;
};

export const reviews: Review[] = [];

/** Set to the Google Business Profile "write a review" link once it exists. */
export const REVIEW_LINK: string | null = null;
