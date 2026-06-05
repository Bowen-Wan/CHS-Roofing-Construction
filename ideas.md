# CHS Roofing & Construction — Design Brainstorm

## Scene Sentence (Context)
A homeowner in Surrey stands in their kitchen looking out at a gray November sky, watching rain hit their roof. They need someone reliable, someone who actually shows up, and someone their parents (who speak Mandarin) can also talk to.

---

## Design Direction 1: Pacific Northwest Industrial Minimalism
**Probability: 0.08**

### Design Movement
Inspired by Scandinavian functionalism meets Pacific Northwest industrial heritage—think raw concrete, weathered steel, and the honest materiality of working buildings.

### Core Principles
1. **Quiet Authority**: No shouting. Let the work speak. Confidence through restraint.
2. **Materiality First**: Textures and surfaces matter more than decoration. Concrete, slate, weathered wood.
3. **Functional Beauty**: Every visual element serves a purpose. No ornament for its own sake.
4. **Timeless Craft**: Emphasize the permanence and reliability of quality workmanship.

### Color Philosophy
- **Primary**: Deep charcoal (`#2a2a2a`) — the color of slate roofing and storm clouds
- **Accent**: Warm copper (`#b87333`) — oxidized metal, gutters, flashing, the material detail that matters
- **Secondary**: Off-white (`#f5f3f0`) — clean, not sterile
- **Tertiary**: Soft gray (`#8b8b8b`) — concrete, weathered surfaces
- **Reasoning**: This palette evokes durability, craftsmanship, and the Pacific Northwest landscape without resorting to clichés. Copper is the signal color—it's what you see on a well-maintained roof.

### Layout Paradigm
- **Asymmetric grid**: Hero section spans full width with a dramatic diagonal cut (SVG divider). Content below uses a 3-column grid that breaks into 2-column on tablet and 1-column on mobile, but NOT uniform card sizes.
- **Breathing room**: Generous whitespace. Sections are separated by 6–8rem vertical spacing.
- **Left-aligned text**: Headings and body copy align left, creating a strong vertical rhythm.
- **Offset imagery**: When SVG illustrations appear, they're positioned off-center, creating visual tension and interest.

### Signature Elements
1. **Slate texture overlay**: Subtle noise/grain on backgrounds to evoke the material reality of roofing.
2. **Copper accent lines**: Thin horizontal rules (1–2px) in copper that separate sections and frame key content.
3. **Diagonal SVG dividers**: Angled section breaks (not wavy, not curved—clean diagonals at 8–12 degrees) that suggest rooflines and movement.

### Interaction Philosophy
- **Restrained motion**: Hover states are subtle—a slight scale (1.02) and a soft shadow deepening. No flashy transitions.
- **Purposeful reveals**: Page load animations use a staggered fade-in with a slow ease-out (300ms per element, 50ms stagger).
- **Focus states**: Visible focus rings in copper, 3px, with a subtle glow.

### Animation
- **Page load**: Hero headline fades in over 400ms (ease-out-expo), then trust bar items cascade in at 100ms intervals.
- **Scroll triggers**: Service cards fade in and slide up 20px as they enter viewport (300ms, ease-out).
- **Hover states**: CTA buttons scale to 1.02 and deepen shadow over 150ms. No color change—let the scale and shadow do the work.
- **Respect prefers-reduced-motion**: All animations disabled if user has set this preference.

### Typography System
- **Display Font**: Fraunces (serif, bold, architectural weight) — conveys craftsmanship and permanence
- **Body Font**: IBM Plex Sans (clean, legible, professional) — readable at all sizes
- **Heading Hierarchy**:
  - H1: Fraunces, 56px (desktop), 40px (mobile), weight 700, letter-spacing -0.02em
  - H2: Fraunces, 40px (desktop), 28px (mobile), weight 600
  - H3: Fraunces, 28px (desktop), 20px (mobile), weight 600
  - Body: IBM Plex Sans, 16px, weight 400, line-height 1.6, max-width 70ch
  - Caption: IBM Plex Sans, 14px, weight 500, color muted-foreground

---

## Design Direction 2: Warm Materiality with Copper Warmth
**Probability: 0.07**

### Design Movement
Contemporary craft aesthetic inspired by Japanese minimalism and warm industrial design—celebrating the beauty of materials and the skill of the maker.

### Core Principles
1. **Material Honesty**: Celebrate what things are made of. Copper, slate, wood, concrete.
2. **Warmth Through Restraint**: A single warm accent color carries the emotional weight.
3. **Maker's Mark**: Emphasize Peter's personal presence and hands-on approach.
4. **Timeless Over Trendy**: Design that will feel relevant in 5 years.

### Color Philosophy
- **Primary**: Warm charcoal (`#3d3d3d`) — slightly warmer than pure gray
- **Accent**: Rich copper (`#c97a3a`) — warm, oxidized, the color of quality gutters and flashing
- **Secondary**: Cream (`#faf8f5`) — warm white, not sterile
- **Tertiary**: Warm taupe (`#9d8b7e`) — earth tones
- **Reasoning**: This palette is warmer than pure industrial. Copper becomes the hero color, appearing in 40–50% of the interface. It signals quality and warmth simultaneously.

### Layout Paradigm
- **Modular but varied**: Services displayed in a 2-1-2 grid (large card, then two smaller cards, then two more). This breaks the monotony of identical cards.
- **Generous margins**: 4–6rem between sections.
- **Centered hero with asymmetric content**: Hero is centered, but content below is left-aligned with a 60/40 split (text on left, visual on right).
- **Vertical rhythm**: Every spacing decision is a multiple of 8px (8dp grid).

### Signature Elements
1. **Copper divider lines**: Horizontal rules in copper that frame key sections.
2. **Subtle texture**: A barely-visible linen texture on the background to add warmth.
3. **Handwritten accent font**: A single script font (e.g., Caveat or Brush Script) used sparingly for emphasis or testimonials.

### Interaction Philosophy
- **Warm hover states**: Buttons and cards warm slightly on hover (background color shifts toward copper).
- **Smooth transitions**: All interactions use a 200ms ease-out curve.
- **Tactile feedback**: Buttons have a subtle 3D effect (slight inset shadow on press).

### Animation
- **Page load**: Hero fades in with a 500ms ease-out. Subheading appears 200ms later.
- **Scroll reveals**: Service cards slide in from the left (40px offset) over 300ms as they enter viewport.
- **Hover effects**: CTA buttons shift background color toward copper over 150ms. Shadow deepens.
- **Testimonial carousel**: If used, slides transition with a soft fade (200ms).

### Typography System
- **Display Font**: Canela (serif, warm, elegant) — feels crafted and premium
- **Body Font**: Lato (clean, warm, readable) — professional without being sterile
- **Heading Hierarchy**:
  - H1: Canela, 52px (desktop), 36px (mobile), weight 700, letter-spacing -0.01em
  - H2: Canela, 36px (desktop), 24px (mobile), weight 600
  - H3: Canela, 24px (desktop), 18px (mobile), weight 600
  - Body: Lato, 16px, weight 400, line-height 1.6, max-width 70ch
  - Accent: Caveat, 18px (for testimonials or emphasis)

---

## Design Direction 3: Dark, Sophisticated, Copper-Forward
**Probability: 0.06**

### Design Movement
Contemporary luxury meets industrial craft—dark, moody, and unapologetically premium. Think high-end architecture firms and craft-focused luxury brands.

### Core Principles
1. **Dark Sophistication**: Dark backgrounds convey premium quality and focus.
2. **Copper as the Star**: Copper accent color carries 50%+ of the visual weight.
3. **Contrast and Clarity**: High contrast between dark backgrounds and light text/accents.
4. **Luxury Through Simplicity**: Fewer elements, more intentional, more premium.

### Color Philosophy
- **Primary**: Very dark charcoal (`#1a1a1a`) — almost black, but with warmth
- **Accent**: Bright copper (`#d4a574`) — luminous against dark backgrounds
- **Secondary**: Off-white (`#f0ede8`) — warm white for text
- **Tertiary**: Deep slate (`#2d2d2d`) — for cards and sections
- **Reasoning**: Dark backgrounds make copper glow. This creates a premium, high-end feel. The contrast is striking and professional.

### Layout Paradigm
- **Hero dominates**: Full-bleed dark hero with a single copper accent (a line, a shape, or a word in copper).
- **Card-based sections**: Services and testimonials in dark cards with copper borders or copper text.
- **Centered, symmetrical**: More formal than asymmetric. Emphasizes stability and authority.
- **Generous padding**: Cards and sections have 2–3rem padding internally.

### Signature Elements
1. **Copper borders**: Thin (2px) copper borders on key cards and sections.
2. **Copper typography**: Key words or phrases in copper (not entire paragraphs—just accents).
3. **Geometric shapes**: Subtle copper lines or shapes (circles, rectangles) that frame content.

### Interaction Philosophy
- **Glowing accents**: Hover states reveal a subtle glow around copper elements.
- **Smooth, luxurious motion**: All transitions use a 250ms ease-in-out curve.
- **Depth through shadows**: Dark backgrounds allow for deeper shadows, creating a 3D effect.

### Animation
- **Page load**: Hero title appears with a fade-in (400ms ease-out). Copper accent line grows from left to right (500ms ease-out-expo).
- **Scroll reveals**: Cards fade in with a slight scale (0.95 → 1.0) over 300ms.
- **Hover effects**: Copper borders glow with a subtle box-shadow over 200ms. Text may shift color toward copper.
- **CTA buttons**: On hover, background brightens and copper glow intensifies.

### Typography System
- **Display Font**: Playfair Display (serif, elegant, high-end) — conveys luxury and sophistication
- **Body Font**: Source Serif 4 (readable serif, professional) — warm and refined
- **Heading Hierarchy**:
  - H1: Playfair Display, 60px (desktop), 42px (mobile), weight 700, letter-spacing -0.02em
  - H2: Playfair Display, 42px (desktop), 28px (mobile), weight 600
  - H3: Playfair Display, 28px (desktop), 20px (mobile), weight 600
  - Body: Source Serif 4, 16px, weight 400, line-height 1.6, max-width 70ch
  - Caption: Source Serif 4, 14px, weight 500, color muted-foreground

---

## Design Choice: **Direction 1 — Pacific Northwest Industrial Minimalism**

### Rationale
This direction best serves the brief's core requirement: **quiet authority** and **materiality without stock photography**. The charcoal + copper palette is distinctive, avoids clichés, and feels grounded in the Pacific Northwest landscape. The asymmetric layout and diagonal dividers create visual interest without decoration. Fraunces + IBM Plex Sans is a powerful pairing that conveys craftsmanship and professionalism.

The design will feel like it was art-directed by a human designer who understands the roofing industry and the brand's values: reliability, personal attention, and quality workmanship.

### Design System Specifications (to be applied throughout)

**Color Tokens:**
- `--primary-dark`: `#2a2a2a` (charcoal, primary background)
- `--primary-light`: `#f5f3f0` (off-white, secondary background)
- `--accent-copper`: `#b87333` (warm copper, signal color)
- `--accent-copper-dark`: `#a0622c` (darker copper for hover states)
- `--text-primary`: `#2a2a2a` (on light backgrounds)
- `--text-secondary`: `#8b8b8b` (muted text)
- `--text-light`: `#f5f3f0` (on dark backgrounds)
- `--border-copper`: `#b87333` (1–2px copper rules)

**Typography:**
- **Display**: Fraunces (Google Fonts), weights 600–700
- **Body**: IBM Plex Sans (Google Fonts), weights 400–600
- **Heading Scale**: 1.4 ratio minimum between levels

**Spacing (8dp grid):**
- Sections: 6–8rem vertical spacing
- Cards: 2–3rem padding
- Text: 1.5–2rem margin between elements

**Motion:**
- Page load: 300–400ms ease-out-expo
- Hover states: 150–200ms ease-out
- Scroll reveals: 300ms ease-out
- Stagger: 50–100ms between cascading elements

**Accessibility:**
- Contrast ratio: 4.5:1 minimum (WCAG AA)
- Focus rings: 3px copper with subtle glow
- Touch targets: 44×44px minimum
- Skip link on every page

---

## Next Steps
1. Implement design tokens in `client/src/index.css` (colors, fonts, spacing, motion)
2. Create layout components (Header, Footer, Section dividers with diagonal SVG)
3. Build Home page with hero, trust bar, services overview
4. Build remaining pages (Services, About, Areas, Contact)
5. Integrate Formspree contact form
6. Accessibility audit and responsive testing
7. Bundle into single `bundle.html`
