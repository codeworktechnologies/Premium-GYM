# FitZone Gym - Modern Responsive Fitness Website

A beautiful, modern, and fully responsive gym website built with React, Vite, Tailwind CSS, and Framer Motion animations.

## Features

✨ **Modern Design**
- Dark theme with accent colors
- Beautiful gradient backgrounds
- Smooth animations and transitions
- Fully responsive (mobile, tablet, desktop)

🎯 **Key Sections**
1. **Navbar** - Sticky navigation with mobile hamburger menu
2. **Hero Section** - Full-screen hero with call-to-action
3. **Training Programs** - Interactive cards with hover effects
4. **About Section** - Gym information with features list
5. **Gallery** - Grid of gym facilities with zoom effects
6. **Contact Form** - Working form with validation
7. **Footer** - Social links and quick navigation

🎬 **Animations**
- Scroll-triggered animations using Framer Motion
- Smooth page transitions
- Hover effects on cards and buttons
- Floating elements and parallax effects

## Tech Stack

- **Framework**: [React 18](https://react.dev) - Library for building user interfaces
- **Build Tool**: [Vite](https://vitejs.dev) - Next generation frontend tooling
- **Styling**: [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS framework
- **Animations**: [Framer Motion](https://www.framer.com/motion) - Motion library for React
- **Icons**: [Lucide React](https://lucide.dev) - Beautiful icon library

## Project Structure

```
fitzone-gym/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Navigation component
│   │   └── Footer.jsx        # Footer component
│   ├── sections/
│   │   ├── Hero.jsx          # Hero section
│   │   ├── Training.jsx      # Training programs section
│   │   ├── About.jsx         # About section
│   │   ├── Gallery.jsx       # Gallery section
│   │   └── Contact.jsx       # Contact form section
│   ├── App.jsx               # Main app component
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── public/                   # Static assets
├── index.html               # HTML template
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind configuration
├── postcss.config.js       # PostCSS configuration
└── package.json            # Project dependencies
```

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fitzone-gym
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```
   The site will open at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   # or
   yarn build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   # or
   yarn preview
   ```

## Customization

### Colors
Edit `tailwind.config.js` to change the color scheme:
```javascript
colors: {
  dark: '#0f0f0f',        // Main background
  'dark-light': '#1a1a1a', // Secondary background
  accent: '#fbbf24',       // Primary accent (yellow)
  'accent-dark': '#f59e0b', // Darker accent
}
```

### Animations
Customize animations in Framer Motion components by modifying:
- `duration` - Animation speed
- `delay` - Animation start delay
- `transition` - Animation type and easing

### Images
Replace placeholder images from Unsplash with your own:
1. Update image URLs in Hero, About, Gallery, and Contact sections
2. Optimize images for web performance

### Contact Information
Update contact details in the Contact section:
- Phone number
- Email address
- Physical address
- Social media links

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized bundle size with Vite
- Lazy loading with scroll triggers
- Responsive images
- CSS optimization with Tailwind

## SEO Optimization

- Meta tags in `index.html`
- Semantic HTML structure
- Proper heading hierarchy
- Schema markup ready

## License

This project is open source under the MIT License.

## Support

For questions or issues, please refer to the documentation or create an issue in the repository.

## Future Enhancements

- [ ] Membership booking system
- [ ] Class schedule integration
- [ ] Trainer profiles
- [ ] Blog section
- [ ] Member testimonials
- [ ] Advanced contact form with email integration
- [ ] Multi-language support

---

**Made with ❤️ using React, Vite, and Tailwind CSS**
