# YG-Tech - React Landing Page

Modern, responsive landing page for YG-Tech computer, Piso WiFi, and IT products business in Lapu-lapu City, Cebu.

## Business Information

- **Store Name:** YG-Tech
- **Location:** Lapu-lapu City, Cebu
- **Contact:** 09075388018
- **Facebook:** https://www.facebook.com/profile.php?id=61578299602971

## Tech Stack

- ⚛️ **React 19** - Latest React version
- ⚡ **Vite 6** - Ultra-fast build tool
- 🎨 **Tailwind CSS 4** - Latest utility-first CSS
- 🎯 **Lucide React** - Beautiful icon library
- 📱 **Mobile-First** - Responsive design

## Features

- ✨ Modern React 19 with hooks
- 🎨 Tailwind CSS 4 with Vite plugin
- 📱 Fully responsive mobile-first design
- 🎭 Smooth scroll animations
- 💬 Floating Messenger & Viber buttons
- 📝 Contact form with state management
- 🎯 Complete sections: Hero, Services, Products, Piso WiFi Packages, Testimonials, Location, Contact

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Your site will be at `http://localhost:5173`

### 3. Build for Production

```bash
npm run build
```

### 4. Preview Production Build

```bash
npm run preview
```

## Project Structure

```
yg-tech/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation with mobile menu
│   │   ├── Hero.jsx            # Hero section with CTAs
│   │   ├── Services.jsx        # 4 service cards
│   │   ├── Products.jsx        # Featured products
│   │   ├── PisoWifi.jsx        # Pricing packages
│   │   ├── WhyChooseUs.jsx     # Benefits section
│   │   ├── Testimonials.jsx    # Customer reviews
│   │   ├── Location.jsx        # Store info & map
│   │   ├── Contact.jsx         # Contact form
│   │   ├── Footer.jsx          # Footer links
│   │   └── FloatingButtons.jsx # Messenger/Viber
│   ├── App.jsx                 # Main component
│   ├── main.jsx                # Entry point
│   └── index.css               # Tailwind import
├── index.html                  # HTML entry
├── vite.config.js              # Vite + Tailwind config
└── package.json                # Dependencies
```

## Customization

### Update Products & Prices

1. **Products:** Edit `src/components/Products.jsx`
2. **Piso WiFi Packages:** Edit `src/components/PisoWifi.jsx`
3. **Services:** Edit `src/components/Services.jsx`

### Update Contact Information

All contact info is already set to YG-Tech details:
- Location: Lapu-lapu City, Cebu
- Phone: 09075388018
- Facebook: Profile ID 61578299602971
- Messenger: https://m.me/61578299602971
- Viber: viber://chat?number=639075388018

### Customize Colors

Tailwind CSS 4 uses CSS variables. Edit `src/index.css`:

```css
@theme {
  --color-primary-blue: #2563eb;
  --color-accent-orange: #f97316;
}
```

## Tailwind CSS 4 Setup

This project uses the latest Tailwind CSS 4 with the Vite plugin:

**vite.config.js:**
```js
import tailwindcss from '@tailwindcss/vite'
export default {
  plugins: [react(), tailwindcss()]
}
```

**src/index.css:**
```css
@import "tailwindcss";
```

No `tailwind.config.js` or `postcss.config.js` needed!

## Deployment

### Build the project:
```bash
npm run build
```

The `dist/` folder is ready to deploy to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## License

© 2026 YG-Tech. All rights reserved.
