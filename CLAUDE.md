cat > CLAUDE.md << 'EOF'
# YG-Tech Business Landing Page

## Business Info
- **Business Type:** Computers, Piso WiFi & IT Products
- **Store Name:** YG-Tech
- **Location:** Lapu-lapu City, Cebu
- **Contact:** 09075388018
- **Facebook:** https://www.facebook.com/profile.php?id=61578299602971

## Services Offered
1. **Computers**
   - Desktop PC (gaming, office, school)
   - Laptop sales
   - PC assembly/build

2. **Piso WiFi**
   - Piso WiFi vending machines
   - Piso WiFi setup & installation
   - Piso WiFi business package

3. **IT Products**
   - Computer accessories (mouse, keyboard, headset)
   - Networking equipment (router, cables)
   - Printers, ink, supplies
   - CCTV installation

4. **Services**
   - Computer repair
   - Laptop repair
   - Phone repair
   - Software installation
   - Data recovery

## Tech Stack
- **Framework:** React 19 (latest)
- **Build Tool:** Vite 6 (latest)
- **Styling:** Tailwind CSS 4 (latest)
- **Language:** JavaScript/JSX
- **Icons:** Lucide React or React Icons
- **Animations:** Framer Motion (optional)

## Project Setup Commands
```bash
npm create vite@latest yg-tech -- --template react
cd yg-tech
npm install
npm install tailwindcss @tailwindcss/vite
npm install lucide-react
npm run dev
```

## Tailwind CSS 4 Setup
In vite.config.js:
```javascript
import tailwindcss from '@tailwindcss/vite'
export default {
  plugins: [tailwindcss()]
}
```

In src/index.css:
```css
@import "tailwindcss";
```

## Landing Page Sections
1. **Navbar** - Logo, navigation links, mobile menu
2. **Hero** - Business name, tagline, CTA buttons
3. **Services** - Computers, Piso WiFi, IT Products, Repairs
4. **Products** - Featured products with prices
5. **Piso WiFi Packages** - Rates, business packages
6. **Why Choose Us** - Affordable, quality, warranty, fast service
7. **Testimonials** - Customer reviews
8. **Location** - Address, Google Maps embed, store hours
9. **Contact** - Phone, FB, Messenger, inquiry form
10. **Footer** - Links, social media, copyright

## Design Style

### Modern Design Features (2026)
- **Design System:** Modern, clean, and professional
- **Primary Color:** Blue (#2563eb) - Trust and technology
- **Accent Color:** Orange (#f97316) - Energy and call-to-action
- **Background:** White/Light gray gradients
- **Text:** Dark gray (#1f2937)

### Key Design Elements
✨ **Modern UI Components:**
- Gradient backgrounds with animated blur effects
- Glass morphism (backdrop blur) effects
- Card-based layouts with hover animations
- Smooth transitions and transforms
- Rounded corners (2xl) for modern feel
- Shadow layers for depth

🎨 **Visual Enhancements:**
- Gradient text with bg-clip-text
- Icon animations on hover
- Scale and translate transforms
- Border gradients and glows
- Background overlays with opacity
- Trust indicators and badges

📱 **Responsive Design:**
- Mobile-first approach
- Adaptive grid layouts
- Touch-friendly button sizes
- Optimized spacing for all screens
- Smooth animations across devices

🚀 **Interactive Features:**
- Hover effects with scale/translate
- Smooth color transitions
- Animated background elements
- Progress indicators
- Floating contact buttons
- Smooth scroll behavior

💡 **User Experience:**
- Clear call-to-action buttons
- Easy navigation structure
- Visual hierarchy with typography
- Product cards with pricing
- Service cards with icons
- Package comparison layout

## Responsive Breakpoints
- **Mobile:** < 640px (sm)
- **Tablet:** 640px - 1024px (md, lg)
- **Desktop:** > 1024px (xl, 2xl)

## Project Structure (Full Stack)

```
yg-tech-landing/
├── frontend/               📱 React App (Vite + Tailwind CSS 4)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx          - Sticky navigation with mobile menu
│   │   │   ├── Hero.jsx            - Gradient hero with animated elements
│   │   │   ├── Services.jsx        - Modern service cards with hover effects
│   │   │   ├── Products.jsx        - Product showcase with pricing
│   │   │   ├── PisoWifi.jsx        - Package comparison cards
│   │   │   ├── WhyChooseUs.jsx     - Feature highlights
│   │   │   ├── Testimonials.jsx    - Customer reviews
│   │   │   ├── Location.jsx        - Store information and map
│   │   │   ├── Contact.jsx         - Contact form with API integration
│   │   │   ├── Footer.jsx          - Footer links and social media
│   │   │   └── FloatingButtons.jsx - Fixed messenger/viber buttons
│   │   ├── App.jsx                 - Main app component
│   │   ├── index.css               - Tailwind CSS imports
│   │   └── main.jsx                - React entry point
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── .gitignore
│
├── backend/                🔧 Node.js API (Express + Nodemailer)
│   ├── server.js           - Express server with email API
│   ├── .env.example        - Environment variables template
│   ├── package.json
│   └── .gitignore
│
├── package.json            - Root package.json with workspace scripts
├── README.md
├── CLAUDE.md
└── .gitignore
```

## Backend API Endpoints

### Health Check
```
GET /api/health
Response: { status: 'OK', message: 'Server is running' }
```

### Contact Form Submission
```
POST /api/contact
Body: {
  name: string (required)
  phone: string (required)
  email: string (optional)
  service: string (optional)
  message: string (required)
}
Response: { success: boolean, message: string }
```

## Environment Variables (Backend)

Create `backend/.env` file:
```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# Email Configuration
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
BUSINESS_EMAIL=your-business-email@gmail.com
```

## Running the Project

### Install All Dependencies
```bash
npm run install:all
```

### Development (Both Frontend + Backend)
```bash
npm run dev
```

### Frontend Only
```bash
npm run frontend
# or
cd frontend && npm run dev
```

### Backend Only
```bash
npm run backend
# or
cd backend && npm run dev
```

### Build for Production
```bash
npm run build
```

## Modern Design Techniques Used
1. **Gradient Backgrounds** - Multi-layer gradients with blur effects
2. **Card Hover Effects** - Scale, translate, and shadow animations
3. **Glass Morphism** - Backdrop blur with transparency
4. **Animated Elements** - Pulse animations and transitions
5. **Badge Components** - Rounded pills for labels and tags
6. **Trust Indicators** - Statistics and social proof elements
7. **Icon Integration** - SVG icons with animations
8. **Typography Scale** - From 4xl to 7xl for hierarchy
9. **Color Gradients** - Text and background gradients
10. **Responsive Grid** - Auto-fit grids for all screen sizes

## Call-to-Action Ideas
- "Quality Computers, Affordable Prices!"
- "Start Your Piso WiFi Business Today!"
- "Free Consultation - Contact Us!"
- "Visit Our Store in Lapu-lapu City!"
- "Message Us on Facebook!"
EOF