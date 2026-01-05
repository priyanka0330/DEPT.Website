# DEPT Agency - Responsive Website

A modern, fully responsive website for a creative agency built with **React**, **TypeScript**, and **Vite**. Designed with a mobile-first approach and optimized for all screen sizes.

## 🚀 Quick Start

### Requirements
- **Node.js** v18+ 
- **npm** v9+

### Installation & Run

```bash
# Clone repository
git clone <your-repo-url>
cd react_dept

# Install dependencies
npm install

# Start development server (runs on http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📐 Design & Responsive Breakpoints

The design is fully responsive with carefully chosen breakpoints:

| Breakpoint | Device Type | Grid Columns |
|-----------|-------------|--------------|
| 320px–520px | Mobile phones | 1–2 columns |
| 521px–900px | Tablets | 2 columns |
| 900px+ | Desktop | 3 columns |

### Key Responsive Features
- **Header**: Fixed nav on desktop → hamburger menu on mobile with full-screen overlay
- **Hero**: Scales height and typography based on viewport
- **Gallery**: 2-column desktop grid → 1 column on mobile
- **Clients Grid**: 3-column → 2-column → 2-column centered on mobile
- **Contact Form**: 2-column layout → single-column stacked on mobile
- **Footer**: Desktop row layout → 2-column left/right split on mobile

## ✨ Visual Features & UX

### Animations & Transitions
- ✅ Smooth menu open/close with backdrop fade
- ✅ Button hover states and transitions
- ✅ Component fade-in on page load
- ✅ Touch-friendly spacing and hit targets

### Accessibility
- ✅ Semantic HTML with proper heading hierarchy
- ✅ ARIA labels for interactive elements
- ✅ Full keyboard navigation (menu, form, links)
- ✅ WCAG AA color contrast compliance
- ✅ Focus indicators for keyboard users
- ✅ Form validation with error messaging

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Header.tsx              # Top nav + mobile hamburger menu
│   ├── Hero.tsx                # Hero banner section
│   ├── Gallery.tsx             # Portfolio grid
│   ├── ClientList.tsx          # Client logos grid
│   ├── ClientQuote.tsx         # Testimonial/quote
│   ├── ContactForm.tsx         # Contact form
│   ├── Footer.tsx              # Footer with nav & social
│   ├── Gallery.css             # Gallery & clients styling
│   └── __tests__/              # Component tests
├── assets/                     # Images, icons, social media
├── App.tsx                     # Root component
├── App.css                     # Global styles
└── main.tsx                    # React entry

public/                         # Static assets
```

## 🔧 Tech Stack

- **React** 19.2.0 – UI framework
- **TypeScript** 5.9.3 – Type safety
- **Vite** 7.2.4 – Build tool & dev server
- **CSS Grid & Flexbox** – No CSS framework (custom CSS)
- **Jest** – Testing framework

## 📋 Features & Checklist

### ✅ Implemented
- [x] Fully responsive mobile-first design
- [x] Mobile hamburger menu (full-screen overlay)
- [x] Semantic HTML & ARIA attributes
- [x] Social media icons in footer
- [x] Dark theme design system
- [x] Proper heading hierarchy
- [x] Keyboard navigation support
- [x] CSS Grid + Flexbox layouts

### 🎯 Optional Enhancements Available
- [ ] Form validation & error states
- [ ] Form submission to backend
- [ ] Lazy loading images
- [ ] PWA (Progressive Web App)
- [ ] Unit/Integration tests
- [ ] Dynamic data from API
- [ ] Case filtering by industry
- [ ] Project list/grid toggle

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (Chrome, Safari iOS)

## 📝 Development Scripts

```bash
npm run dev       # Start dev server with HMR
npm run build     # Production build
npm run preview   # Preview production build
npm run lint      # Run ESLint
npm test          # Run Jest tests
```

## 🎨 Design Notes

### Color Scheme
- Primary: `#111111` (dark backgrounds)
- Accent: `#29a3ff` (blue dot/highlights)
- Text: `#ffffff` (white on dark)
- Muted: `rgba(255,255,255,0.9)` / `rgba(255,255,255,0.55)`

### Typography
- Headers: Bold, high contrast
- Body: Light weight, readable line-height
- Responsive: Scales between mobile and desktop

### Spacing System
- Mobile padding: 16px–32px
- Desktop padding: 40px–60px
- Consistent gap spacing in grids

## 🚀 Deploy

Build and deploy to your platform of choice:

```bash
npm run build  # Creates dist/ folder
```

Compatible with:
- Vercel
- Netlify
- GitHub Pages
- Any static host (AWS S3, Azure, etc.)

## 📖 See Also

For detailed setup and feature information, see [SETUP.md](./SETUP.md)
