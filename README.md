# YG-Tech Landing Page - Full Stack

Modern, responsive landing page for YG-Tech computer, Piso WiFi, and IT products business in Lapu-lapu City, Cebu.

## 🏗️ Architecture

**Frontend:** React 19 + Vite 6 + Tailwind CSS 4
**Backend:** Node.js + Express + Nodemailer
**Deployment:** Vercel (Frontend) + Vercel Serverless (Backend)

## 📁 Project Structure

```
yg-tech-landing/
├── frontend/          # React application
├── backend/           # Express API server
└── package.json       # Root scripts
```

## 🚀 Quick Start

### 1. Install All Dependencies

```bash
npm run install:all
```

### 2. Configure Backend Environment

```bash
cd backend
cp .env.example .env
# Edit .env with your email credentials
```

**Gmail App Password Setup:**
1. Go to [Google Account](https://myaccount.google.com/)
2. Security → 2-Step Verification → App passwords
3. Generate app password
4. Use it in `.env` as `EMAIL_PASSWORD`

### 3. Run Development Servers

**Both frontend and backend:**
```bash
npm run dev
```

**Or run separately:**
```bash
# Frontend only (port 5173)
npm run frontend

# Backend only (port 3001)
npm run backend
```

## 🔧 Backend API

### Endpoints

**Health Check:**
```
GET http://localhost:3001/api/health
```

**Contact Form:**
```
POST http://localhost:3001/api/contact
Content-Type: application/json

{
  "name": "John Doe",
  "phone": "09123456789",
  "email": "john@example.com",
  "service": "computers",
  "message": "I'm interested in..."
}
```

## 🎨 Frontend Features

- ✨ Modern React 19 with hooks
- 🎨 Tailwind CSS 4 with Vite plugin
- 📱 Fully responsive mobile-first design
- 🎭 Smooth scroll animations & hover effects
- 💬 Floating Messenger & Viber buttons
- 📝 Contact form with backend integration
- 🔄 Loading states & error handling

## 📧 Email Features

- ✅ Automated email notifications to business
- ✅ Auto-reply confirmation to customers
- ✅ Beautiful HTML email templates
- ✅ Gmail/SMTP support

## 🏢 Business Information

- **Store Name:** YG-Tech
- **Location:** Lapu-lapu City, Cebu
- **Contact:** 09075388018
- **Facebook:** [YG-Tech Facebook](https://www.facebook.com/profile.php?id=61578299602971)

## 🛠️ Development

### Frontend Development

```bash
cd frontend
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
```

### Backend Development

```bash
cd backend
npm run dev          # Start with auto-reload
npm start            # Start production server
```

### Environment Variables

**Backend `.env`:**
```env
PORT=3001
FRONTEND_URL=http://localhost:5173
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
BUSINESS_EMAIL=business@example.com
```

## 📦 Production Build

```bash
npm run build
```

Builds the frontend to `frontend/dist/`

## 🚀 Deployment

### Frontend (Vercel)

1. Connect GitHub repository
2. Framework: Vite
3. Root Directory: `frontend`
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Deploy!

### Backend (Vercel Serverless)

1. Add `vercel.json` in backend/
2. Configure environment variables in Vercel
3. Deploy backend separately or as API routes

**Or use any Node.js hosting:**
- Heroku
- Railway
- Render
- DigitalOcean

## 📝 Customization

### Update Business Info

Edit these components in `frontend/src/components/`:
- `Navbar.jsx` - Store name
- `Hero.jsx` - Tagline
- `Footer.jsx` - Contact info
- `Location.jsx` - Address, hours
- `FloatingButtons.jsx` - Social links

### Update Products & Prices

- `Products.jsx` - Product catalog
- `PisoWifi.jsx` - Package pricing
- `Services.jsx` - Service offerings

### Customize Colors

Edit `frontend/src/index.css`:
```css
@theme {
  --color-primary-blue: #2563eb;
  --color-accent-orange: #f97316;
}
```

## 🔐 Security Notes

- ✅ CORS configured for frontend URL
- ✅ Environment variables for sensitive data
- ✅ Input validation on backend
- ✅ Rate limiting recommended for production
- ❌ Never commit `.env` files

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS/Android)

## 📄 License

© 2026 YG-Tech. All rights reserved.

## 🆘 Support

**Issues?** Contact: 09075388018
**GitHub:** https://github.com/giesongacho/yg-tech-landing
