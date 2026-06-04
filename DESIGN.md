# Design System: Gourmet Motion Delivery (Epicurean Noir)

This design system is a premium, dark-mode luxury framework designed for high-end digital culinary experiences. It combines **Minimalism** with **Glassmorphism**, mimicking the intimate, exclusive atmosphere of a dimly lit Michelin-starred bistro. Generous whitespace and high-fidelity food photography are treated as the central focus of the interface.

---

## 1. Visual Identity & Creative North Star

- **Aesthetic:** Dark Mode Luxury / Epicurean Noir.
- **Atmosphere:** Dimly lit, modern, intimate, and polished.
- **Glassmorphism:** Generous usage of blurred background overlays (`backdrop-filter: blur(20px)`) with white inner strokes at 10% opacity, rather than traditional drop shadows.
- **Layout Rhythm:** Generous desktop margins (64px) and whitespace sections to let the visual elements breathe.
- **Shape Language:** Soft geometric contours—16px container and image radius driving the card layouts, paired with fully rounded pill shapes for chips and tag elements.

---

## 2. Color Palette (Chiaroscuro)

The color palette centers around dramatic contrast between rich dark surfaces and vibrant culinary accent triggers.

| Token Name | Hex Code | Purpose / Usage |
| :--- | :--- | :--- |
| `background` / `surface` | `#131313` | The primary canvas. Deep charcoal that recedes to let imagery shine. |
| `surface-low` | `#1C1B1B` | Secondary content blocks and subtle container elevations. |
| `surface-medium` | `#20201F` | Default card surfaces and search container background. |
| `surface-high` | `#2A2A2A` | Elevated list items, drawer sheets, or interactive hover surfaces. |
| `surface-highest` | `#353535` | Floating active cards, modals, or menu filters. |
| `on-surface` | `#E5E2E1` | Main text color. A soft cream-white that avoids the harshness of pure white. |
| `on-surface-variant` | `#E1BFB5` | Secondary text, subtitles, and labels. |
| `primary` (Zesty Orange) | `#FF6B35` | Primary action buttons, active states, price highlights, and focus rings. |
| `primary-hover` / `tint` | `#FFB59D` | Soft hover active glows and active item indicators. |
| `on-primary` | `#5D1900` | High-contrast dark text inside solid primary orange buttons. |
| `tertiary` (Fresh Mint) | `#4ECDC4` | Success indicators, healthy tagging (organic/vegan), and order tracking. |
| `tertiary-hover` | `#5DD9D0` | Glowing mint active state for maps and fluid tracking lines. |
| `on-tertiary` | `#003734` | Text inside solid tertiary mint labels. |
| `outline` | `#A98A80` | Subtle border elements, soft lines, or input containers. |
| `outline-variant` | `#594139` | Minimal divider grids and low-visibility borders. |

---

## 3. Typography (Editorial Authority)

We use a high-contrast pairing of an elegant, serif print-menu heading font with an exceptionally legible, modern sans-serif body font.

- **Headings Font:** **Playfair Display** (Google Font)
- **UI & Body Font:** **Inter** (Google Font)

### Typographic Scale

```css
/* Headings (Playfair Display) */
.display-lg {
  font-family: 'Playfair Display', serif;
  font-size: 64px;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.headline-lg {
  font-family: 'Playfair Display', serif;
  font-size: 48px;
  font-weight: 600;
  line-height: 1.2;
}

.headline-md {
  font-family: 'Playfair Display', serif;
  font-size: 32px;
  font-weight: 600;
  line-height: 1.3;
}

.headline-sm {
  font-family: 'Playfair Display', serif;
  font-size: 24px;
  font-weight: 500;
  line-height: 1.4;
}

/* UI & Body (Inter) */
.body-lg {
  font-family: 'Inter', sans-serif;
  font-size: 18px;
  font-weight: 400;
  line-height: 1.6;
}

.body-md {
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  font-weight: 400;
  line-height: 1.6;
}

.label-md {
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.05em;
}

.label-sm {
  font-family: 'Inter', sans-serif;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
}
```

---

## 4. CSS Variable Implementation

To use these design tokens in standard CSS throughout the applications, implement this base root system in `/packages/ui/src/index.css` and apps:

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400&display=swap');

:root {
  /* Color Canvas */
  --color-bg: #131313;
  --color-surface: #131313;
  --color-surface-low: #1c1b1b;
  --color-surface-medium: #20201f;
  --color-surface-high: #2a2a2a;
  --color-surface-highest: #353535;
  
  /* Text */
  --color-on-surface: #e5e2e1;
  --color-on-surface-variant: #e1bfb5;
  
  /* Primary Action Spark (Orange) */
  --color-primary: #ff6b35;
  --color-primary-dim: #ffb59d;
  --color-on-primary: #5d1900;
  --color-primary-container: #ff6b35;
  
  /* Tertiary Progress Spark (Mint) */
  --color-tertiary: #4ecdc4;
  --color-tertiary-dim: #5dd9d0;
  --color-on-tertiary: #003734;

  /* Borders & Details */
  --color-outline: #a98a80;
  --color-outline-variant: #594139;
  
  /* Shapes */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;
  --radius-full: 9999px;
  
  /* Spacing */
  --space-unit: 8px;
  --space-sm: 16px;
  --space-md: 32px;
  --space-lg: 64px;
  --grid-max: 1280px;
}
```

---

## 5. UI Component Guidelines

### A. The Culinary Food Card
- Soft `var(--radius-lg)` corners on images and card bodies.
- Image takes up 70% of the card height.
- Price displayed as a glassmorphic pill (`backdrop-filter: blur(10px)`) overlaid in the top-right.
- Hover animation: Scale up slightly (`transform: scale(1.02)`) with a warm, soft orange active glow (`box-shadow: 0 12px 30px rgba(255, 107, 53, 0.15)`).

### B. "Quick Discovery" Search Bar
- Centered on the landing page, glassmorphic styling.
- On input focus, expand slightly and dim the surrounding background overlay to 70% opacity to highlight focus.
- Pill tags positioned below the search input for immediate cuisine selection.

### C. Action Buttons
- **Primary:** Solid `#FF6B35` (Zesty Orange) with `#5D1900` text, `var(--radius-md)` corners.
- **Secondary:** Transparent background with 2px Clean Cream (`#E5E2E1`) borders.
- **Ghost:** Text-only with a bottom-stroke underline that animates to expand horizontally on hover.

### D. Delivery Progress Flow
- Dynamic ordering screen showing the restaurant-to-customer path.
- Drawn as a fluid, animated line that glows in Fresh Mint (`#4ECDC4`), tracing the live courier location.
