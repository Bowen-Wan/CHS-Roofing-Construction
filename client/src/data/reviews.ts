/**
 * Published customer reviews.
 *
 * Only add reviews that real customers sent in (through the form on /reviews or elsewhere)
 * and agreed to have published. Copy their words exactly.
 *
 * Example:
 * {
 *   name: 'Sarah M.',          // first name + last initial
 *   area: 'Surrey',
 *   job: 'Asphalt shingle re-roof',
 *   rating: 5,
 *   text: 'Their exact words.',
 *   date: '2026-11',           // YYYY-MM
 * }
 */

export type Review = {
  name: string;
  area: string;
  job: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  date: string;
};

export const reviews: Review[] = [];
