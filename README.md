# NeuroLens Landing Page

A modern, animated landing page built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- 🎨 Modern glassmorphism design with animated gradients
- ⚡ Lightning-fast performance with Next.js 15
- 🎭 Smooth animations using Framer Motion
- 📱 Fully responsive design
- ♿ Accessibility-focused (ARIA labels, keyboard navigation)
- 🔍 SEO optimized with Open Graph tags
- 🎯 Conversion-focused CTA placements

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** SVG icons

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/
│   ├── Container.tsx      # Reusable container component
│   ├── Section.tsx        # Reusable section component
│   └── sections/          # Page sections
│       ├── Hero.tsx       # Hero section
│       ├── Features.tsx   # Features section
│       ├── Demo.tsx       # Demo section
│       ├── Testimonials.tsx # Testimonials carousel
│       ├── Pricing.tsx    # Pricing section
│       ├── FAQ.tsx        # FAQ accordion
│       └── Footer.tsx     # Footer
├── lib/
│   ├── utils.ts           # Utility functions
│   └── animations.ts      # Framer Motion animation variants
└── public/                # Static assets

```

## Page Sections

1. **Hero** - Eye-catching header with animated gradient, floating particles, and primary CTAs
2. **Features** - Three feature cards with hover animations
3. **Demo** - Interactive demo section with video placeholder
4. **Testimonials** - Auto-advancing carousel with testimonials
5. **Pricing** - Two-tier pricing with feature comparison
6. **FAQ** - Accordion-style FAQ section
7. **Footer** - Company info, links, and social media

## Build for Production

```bash
npm run build
npm start
```

## Analytics Integration

The landing page includes event tracking hooks for key CTAs:
- `cta_hero_try_demo` - Hero "Try the Demo" button
- `cta_demo_launch` - "Launch the Interactive Demo" button
- `cta_pricing_upgrade` - Pricing "Upgrade to Pro" button

Replace `console.log` calls with your analytics service (e.g., Google Analytics, Mixpanel).

## Customization

### Colors

Edit `tailwind.config.ts` to customize the color palette:

```ts
colors: {
  neon: {
    teal: "#06b6d4",
    purple: "#a855f7",
  },
}
```

### Animations

Modify animation variants in `lib/animations.ts` to adjust timing and effects.

### Content

Update section content in their respective component files under `components/sections/`.

## License

MIT License - feel free to use this for your projects!

## Credits

Built with Next.js, Tailwind CSS, and Framer Motion.
