/**
 * RoofLayers: scroll-driven exploded view of an asphalt shingle roof.
 * "Fake 3D": flat layers stacked in a CSS perspective transform and pulled apart
 * with framer-motion as the section scrolls. No WebGL, so it stays light on phones.
 * With prefers-reduced-motion the layers are shown already separated, with no scroll motion.
 */

import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';

type Layer = {
  name: string;
  detail: string;
  /** CSS background for the layer face */
  surface: string;
};

// Listed bottom to top.
const LAYERS: Layer[] = [
  {
    name: 'Roof deck',
    detail: 'Plywood or OSB sheathing over the rafters. It should be checked for rot and soft spots before anything goes on top.',
    surface:
      'repeating-linear-gradient(90deg, #c9a46c 0 2px, #d8b67f 2px 38px), linear-gradient(#d4b07a, #c69c62)',
  },
  {
    name: 'Ice & water shield',
    detail: 'Self-sealing membrane at the eaves, valleys and around penetrations, where water backs up first.',
    surface: 'linear-gradient(135deg, #2f3438, #3d4348 60%, #2f3438)',
  },
  {
    name: 'Underlayment',
    detail: 'A synthetic water-resistant layer across the whole deck: the backup if a shingle ever lifts.',
    surface:
      'repeating-linear-gradient(0deg, transparent 0 46px, rgba(255,255,255,0.35) 46px 48px), linear-gradient(#9aa3a8, #8a9398)',
  },
  {
    name: 'Shingles & flashing',
    detail: 'Asphalt shingles nailed in staggered courses, with metal flashing at walls, chimneys and skylights.',
    surface:
      'repeating-linear-gradient(0deg, #3a3a3a 0 3px, transparent 3px 34px), repeating-linear-gradient(90deg, #4a4a4a 0 2px, transparent 2px 44px), linear-gradient(#555, #474747)',
  },
  {
    name: 'Ridge vent & cap',
    detail: 'Lets warm, moist attic air escape along the peak, then gets capped with shingles to shed rain.',
    surface: 'linear-gradient(90deg, #444 0 10%, #b87333 10% 12%, #3c3c3c 12% 88%, #b87333 88% 90%, #444 90%)',
  },
];

const MAX_GAP = 64; // px between layers when fully exploded

function LayerSlab({ index, gap, active, isRidge }: { index: number; gap: MotionValue<number>; active: boolean; isRidge: boolean }) {
  const z = useTransform(gap, (g) => index * g);
  const layer = LAYERS[index];
  return (
    <motion.div
      className="absolute left-1/2 top-1/2 rounded-[2px]"
      style={{
        width: 260,
        height: isRidge ? 46 : 260,
        marginLeft: -130,
        marginTop: isRidge ? -23 : -130,
        background: layer.surface,
        translateZ: z,
        boxShadow: active
          ? '0 0 0 2px var(--accent-copper), 0 18px 30px rgba(0,0,0,0.35)'
          : '0 0 0 1px rgba(0,0,0,0.25), 0 10px 20px rgba(0,0,0,0.25)',
        transition: 'box-shadow 200ms ease-out',
      }}
    >
    </motion.div>
  );
}

function Badge({ n, on }: { n: number; on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`shrink-0 grid place-items-center w-7 h-7 rounded-full text-xs font-bold transition-colors duration-200 ${
        on ? 'bg-[var(--accent-copper-strong)] text-white' : 'bg-white/15 text-white'
      }`}
    >
      {n}
    </span>
  );
}

export function RoofLayers() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  // 0 to 0.15: closed; 0.15 to 0.55: pull apart; then step through layers.
  const animatedGap = useTransform(scrollYProgress, [0.1, 0.5], [4, MAX_GAP], { clamp: true });
  const staticGap = useTransform(scrollYProgress, () => MAX_GAP);
  const gap = reduce ? staticGap : animatedGap;
  const spin = useTransform(scrollYProgress, [0, 1], [-48, -32]);

  const order = LAYERS.map((_, idx) => LAYERS.length - 1 - idx); // top layer first
  const [active, setActive] = useState(-1);
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (reduce) return;
    if (p < 0.45) setActive(-1);
    else setActive(Math.min(LAYERS.length - 1, Math.floor(((p - 0.45) / 0.5) * LAYERS.length)));
  });

  return (
    <section
      ref={ref}
      aria-labelledby="layers-heading"
      className="relative bg-[var(--primary-dark)] text-[var(--text-light)]"
      style={{ height: reduce ? 'auto' : '320vh' }}
    >
      <div
        className={`${reduce ? 'py-16 md:py-24' : 'sticky top-20 h-[calc(100dvh-5rem)]'} flex items-center overflow-hidden`}
      >
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="h-1 w-16 bg-[var(--accent-copper)] mb-4 lg:mb-6" />
            <h2 id="layers-heading" className="text-3xl md:text-5xl font-serif font-bold mb-3 lg:mb-4">
              What&rsquo;s inside a roof
            </h2>
            <p className="text-base md:text-lg text-gray-300 mb-6 max-w-xl">
              A new shingle roof is five layers working together. When one is skipped, it&rsquo;s usually the one you
              can&rsquo;t see.{!reduce && ' Scroll to take it apart.'}
            </p>

            {reduce ? (
              <ol className="space-y-3">
                {order.map((i) => (
                  <li key={i} className="flex gap-4 p-4 rounded-sm border border-white/10">
                    <Badge n={i + 1} on />
                    <div>
                      <p className="font-semibold">{LAYERS[i].name}</p>
                      <p className="text-sm text-gray-300 leading-relaxed">{LAYERS[i].detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <>
                {/* Layer index: names only, desktop */}
                <ol className="hidden lg:flex flex-col gap-1 mb-6" aria-label="Roof layers, top to bottom">
                  {order.map((i) => (
                    <li
                      key={i}
                      aria-current={active === i ? 'step' : undefined}
                      className={`flex items-center gap-3 py-1.5 transition-opacity duration-200 ${active === i ? 'opacity-100' : 'opacity-50'}`}
                    >
                      <Badge n={i + 1} on={active === i} />
                      <span className="font-semibold">{LAYERS[i].name}</span>
                    </li>
                  ))}
                </ol>
                {/* Progress dots, mobile */}
                <div className="flex lg:hidden gap-2 mb-4" aria-hidden="true">
                  {LAYERS.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 flex-1 rounded-full transition-colors duration-200 ${i <= active ? 'bg-[var(--accent-copper)]' : 'bg-white/15'}`}
                    />
                  ))}
                </div>
                {/* Active layer detail */}
                <div aria-live="polite" className="min-h-[7.5rem] p-5 rounded-sm border border-[var(--accent-copper)]/60 bg-white/5">
                  {active >= 0 ? (
                    <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, ease: 'easeOut' }}>
                      <p className="text-xs uppercase tracking-widest text-[var(--accent-copper-light)] font-semibold mb-1">
                        Layer {active + 1} of {LAYERS.length}
                      </p>
                      <p className="font-semibold text-lg mb-1">{LAYERS[active].name}</p>
                      <p className="text-sm text-gray-300 leading-relaxed">{LAYERS[active].detail}</p>
                    </motion.div>
                  ) : (
                    <p className="text-sm text-gray-300 leading-relaxed">
                      Keep scrolling. Each layer lights up as the roof comes apart, from the deck up to the ridge.
                    </p>
                  )}
                </div>
              </>
            )}
          </div>

          <div
            className="order-1 lg:order-2 h-[230px] md:h-[440px] grid place-items-center"
            aria-hidden="true"
            style={{ perspective: 1100 }}
          >
            <div className="scale-[0.62] md:scale-100" style={{ transformStyle: 'preserve-3d' }}>
              <motion.div
                className="relative w-[300px] h-[300px]"
                style={{ transformStyle: 'preserve-3d', rotateX: 58, rotateZ: reduce ? -40 : spin }}
              >
                {LAYERS.map((_, i) => (
                  <LayerSlab key={i} index={i} gap={gap} active={active === i} isRidge={i === LAYERS.length - 1} />
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
