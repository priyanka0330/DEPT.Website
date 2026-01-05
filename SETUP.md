# DEPT Agency - React + TypeScript + Vite

A modern, fully responsive website for a creative agency built with React, TypeScript, Vite, and CSS. The design is mobile-first and optimized for all screen sizes.

## Project Overview

This is a responsive website replicating a modern design agency layout with:
- **Hero section** with full-width imagery and overlay
- **Gallery** with responsive grid layout
- **Client showcase** with logo grid (responsive: 3 cols → 2 cols → 2 cols)
- **Contact form** with validation and responsive card layout
- **Testimonial section** with centered quote
- **Footer** with navigation, social icons, and company info
- **Mobile menu** with full-screen overlay
- **Accessibility features** including keyboard navigation and ARIA labels

## Requirements

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher (comes with Node)

## Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd react_dept
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The app will open at `http://localhost:5173` by default.

## Available Scripts

- **`npm run dev`** — Start development server with hot module replacement
- **`npm run build`** — Build for production (outputs to `dist/`)
- **`npm run preview`** — Preview production build locally
- **`npm run lint`** — Run ESLint to check code quality
- **`npm test`** — Run Jest tests

## Responsive Design

### Breakpoints Used

- **320px – 520px**: Mobile phones (portrait)
- **521px – 900px**: Tablets and small landscapes
- **900px+**: Desktop and larger screens

Each breakpoint is carefully chosen to ensure:
- Typography scales appropriately
- Images and grids adapt fluidly
- Touch targets remain accessible
- Navigation remains usable

### Key Responsive Features

- **Header**: Fixed top nav hides on mobile, replaced with hamburger menu
- **Hero**: Height adjusts, text scales down
- **Gallery Grid**: 2 cols on desktop → 1 col on mobile
- **Client Grid**: 3 cols → 2 cols → 2 cols (mobile centered)
- **Contact Form**: 2-column layout → 1 column stacked on mobile
- **Footer**: Row layout → 2-column split (nav left, social right) on small screens

## Visual Features

### Animations & Transitions

- **Menu open/close**: Smooth opacity fade with backdrop
- **Button hover states**: Subtle transitions
- **Scroll effects**: Components fade in on page load
- **Touch-friendly**: Proper padding and spacing for mobile

### Accessibility

- ✅ Semantic HTML with proper heading hierarchy
- ✅ ARIA labels on interactive elements
- ✅ Keyboard navigation support for menu and form
- ✅ Color contrast meets WCAG AA standards
- ✅ Focus indicators visible for keyboard users
- ✅ Form validation with error messages

## Project Structure

```
src/
├── components/
│   ├── Header.tsx          # Navigation header with mobile menu toggle
│   ├── Hero.tsx            # Hero section with background image
│   ├── Gallery.tsx         # Portfolio/projects gallery
│   ├── ClientList.tsx      # Client logos grid
│   ├── ClientQuote.tsx     # Testimonial section
│   ├── ContactForm.tsx     # Contact form with validation
│   ├── Footer.tsx          # Footer with nav, social, and info
│   ├── Gallery.css         # Gallery & client styles
│   └── __tests__/          # Component tests
├── assets/                 # Images and icons
├── App.tsx                 # Main app component
├── App.css                 # Global styles and responsive rules
├── main.tsx                # React entry point
└── setupTests.ts           # Jest configuration

public/                     # Static files
├── favicon.svg
└── vite.svg
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Version Info

- **React**: 19.2.0
- **TypeScript**: 5.9.3
- **Vite**: 7.2.4
- **Tailwind CSS**: Not used (custom CSS)
- **Styling**: Plain CSS with CSS Grid and Flexbox

## Features

### ✨ Completed

- [x] Fully responsive design (mobile-first)
- [x] Mobile hamburger menu with full-screen overlay
- [x] Semantic HTML and accessibility features
- [x] Social media icons in footer
- [x] Contact form with basic structure
- [x] Dark theme design system
- [x] CSS Grid and Flexbox layouts

### 🚀 Optional Enhancements (Future)

- [ ] Form validation with error states
- [ ] Contact form submission
- [ ] Lazy loading for images
- [ ] PWA support (service worker, manifest)
- [ ] Unit tests for all components
- [ ] Dynamic client data from JSON/API
- [ ] Case studies filtering by category
- [ ] List/Grid toggle for projects
- [ ] Analytics integration

## Development Notes

### CSS Organization

- **Global styles**: `App.css` (header, hero, contact, footer, mobile menu)
- **Component-specific**: `Gallery.css` (gallery, clients grid)
- **Responsive overrides**: Media queries inside each CSS file

### Component Lifecycle

- Mobile menu state managed with `useState` in Header component
- Body scroll lock applied when menu opens
- All interactive elements have proper ARIA attributes

### Performance Considerations

- Minimal dependencies (React, React-DOM)
- Fast build times with Vite
- No heavy frameworks or bloat
- Optimized CSS selectors

## Troubleshooting

### Port Already in Use
If port 5173 is busy:
```bash
npm run dev -- --port 3000
```

### Build Errors
Clear cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Hot Module Replacement Not Working
Restart the dev server:
```bash
npm run dev
```

## Deploy

Build for production:
```bash
npm run build
```

The `dist/` folder contains the static files ready for deployment to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

## Contributing

When making changes:
1. Maintain responsive design across all breakpoints
2. Test on mobile and desktop
3. Follow the existing CSS naming conventions
4. Keep accessibility in mind (keyboard nav, ARIA labels)
5. Run linter before committing: `npm run lint`

## License

This project is provided as-is for evaluation purposes.

---

**Last Updated**: January 4, 2026
**Status**: Production Ready
