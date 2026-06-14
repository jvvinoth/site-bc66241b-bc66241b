# பேக்கரி - Tamil Bakery Website

A beautiful, production-ready marketing website for a traditional Tamil bakery. Built with modern web technologies and designed with warmth, tradition, and accessibility in mind.

## 🎨 Design Philosophy

**Warm Friendly + Editorial Typography** — This bakery design uses a warm cream palette with soft terracotta accents, approachable rounded shapes, and a classic Tamil editorial feel. The aesthetic balances traditional trust (serif display headings) with modern warmth (soft colors, generous whitespace).

### Color Palette
- **Primary:** #8B4513 (warm saddle brown — traditional, earthy, bakery warmth)
- **Secondary:** #D2691E (chocolate terracotta — supporting accent)
- **Accent:** #FF6B35 (vibrant coral-orange — CTAs, highlights)
- **Background:** #FFF8F0 (warm cream — dominant, soft bakery feel)
- **Surface:** #F5E6D3 (light biscuit beige — cards, alt-sections)
- **Text:** #2C1810 (deep coffee brown — body text)

### Typography
- **Headings:** Crimson Text (Tamil-friendly serif with strong character)
- **Body:** Hind Madurai (designed specifically for Tamil script)
- **Scale:** Fluid responsive typography from mobile to desktop

## 🚀 Features

- ⚡️ **Lightning Fast** - Built with Vite for optimal performance
- 📱 **Fully Responsive** - Beautiful on all devices from mobile to desktop
- ♿️ **Accessible** - WCAG AA compliant with semantic HTML
- 🎭 **Smooth Animations** - Scroll-triggered reveal animations
- 🌐 **Tamil Language** - Primary content in Tamil with full Unicode support
- 🎨 **Modern Design** - Warm, welcoming aesthetic that avoids AI clichés
- 📦 **Zero Runtime Dependencies** - Only React, TypeScript, and Tailwind

## 📦 Installation

```bash
npm install
```

## 🛠️ Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 🏗️ Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # React components for each section
│   ├── Header.tsx      # Sticky navigation with mobile menu
│   ├── HeroSection.tsx # Hero with asymmetric split layout
│   ├── AboutSection.tsx # About with centered content
│   ├── MenuSection.tsx # Filterable menu grid
│   ├── WhyUsSection.tsx # Three-column features
│   ├── ContactSection.tsx # Location, hours & WhatsApp CTA
│   └── Footer.tsx      # Footer with social links
├── lib/
│   └── siteContent.ts  # All site copy and data (typed)
├── App.tsx             # Main app component
├── main.tsx            # Application entry point
└── index.css           # Global styles with design tokens
```

## 🎯 Key Sections

1. **Header** — Sticky navigation with smooth scroll, mobile hamburger menu
2. **Hero** — Asymmetric split layout with headline, CTA, and hero image
3. **About** — Centered content with decorative wheat icon
4. **Menu Showcase** — Filterable grid of bakery items by category
5. **Why Choose Us** — Three feature cards with icons
6. **Contact** — Location, hours, and prominent WhatsApp CTA
7. **Footer** — Simple footer with social links and back-to-top

## 🎨 Design System

### Spacing
- Section padding: `py-16 md:py-24`
- Container: `max-w-7xl mx-auto px-4 md:px-8`
- Grid gaps: `gap-6 md:gap-8`

### Border Radius
- Cards: `rounded-3xl` (very soft, approachable)
- Buttons: `rounded-full` (pill shape for CTAs)
- Images: `rounded-2xl`

### Shadows
- Cards: Custom soft shadows with brand color tint
- Hover: Elevated shadow with transform

### Animations
- Scroll-triggered reveals using IntersectionObserver
- Staggered animations on grids
- Smooth transitions on interactive elements

## 🌐 Customization

### Update Content
All content is centralized in `src/lib/siteContent.ts`. Update this file to change:
- Menu items and categories
- Feature descriptions
- Contact information
- Hero messaging

### Update Colors
Colors are defined in two places:
1. `src/index.css` — CSS custom properties
2. `tailwind.config.js` — Tailwind theme extension

### Update Images
Replace Unsplash URLs in `siteContent.ts` with your own image URLs.

## 📱 Mobile-First Design

The site is built mobile-first with responsive breakpoints:
- `sm:` — 640px
- `md:` — 768px
- `lg:` — 1024px

All components adapt gracefully across screen sizes.

## ♿️ Accessibility

- Semantic HTML5 elements (`header`, `nav`, `main`, `section`, `footer`)
- ARIA labels on icon-only buttons
- Sufficient color contrast (WCAG AA)
- Keyboard navigation support
- Screen reader friendly

## 🚀 Deployment

This site is ready to deploy on Vercel, Netlify, or any static hosting:

1. Build: `npm run build`
2. Deploy the `dist/` folder
3. Configure as a single-page application

### Vercel
```bash
vercel
```

## 📝 License

MIT License - feel free to use this template for your projects.

---

**Built with care for பேக்கரி** 🍰
