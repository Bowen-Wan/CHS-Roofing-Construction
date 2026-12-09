/**
 * TEMPORARY placeholder photos.
 * Free stock photos under the Unsplash License (commercial use allowed, no attribution required),
 * hotlinked from Unsplash's CDN. Each was checked by eye: none show company names, logos or signage.
 * They are NOT CHS jobs: never caption them as "our work". Replace each `src`
 * with a real CHS project photo as soon as one is available.
 *
 * Sources:
 *  heroRoof    https://unsplash.com/photos/a-close-up-of-a-roof-with-a-blue-sky-in-the-background-I7kr_keJF8Y  (Adrian Hernandez)
 *  house       https://unsplash.com/photos/a-white-house-with-red-shutters-and-a-chimney-eHSXVPHjNnE              (Koy Gregerson)
 *  roofTexture https://unsplash.com/photos/grey-roof-m_vEaZizd2s                                                 (Michael Jasmund)
 */

const cdn = (id: string, w: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

export const PLACEHOLDER_PHOTOS = {
  heroRoof: { src: cdn('photo-1635958854453-214b7af60fb5', 1920), alt: 'Close-up of a dark shingle roof and gutter' },
  house: { src: cdn('photo-1716175005414-cc86be72ed82', 900), alt: 'House with a dark shingle roof, dormer windows and a brick chimney' },
  roofTexture: { src: cdn('photo-1518736346281-76873166a64a', 1920), alt: 'Grey roof tiles' },
} as const;
