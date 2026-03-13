# 🌿 VanaYatra — Smart Digital Platform for Eco & Cultural Tourism

> **B.Tech 4th Year Final Year Project** | Full-Stack Web Application

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://reactjs.org)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb)](https://mongodb.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?logo=tailwindcss)](https://tailwindcss.com)

---

## 📋 Project Abstract

VanaYatra is a comprehensive smart digital platform designed to promote eco-tourism and cultural tourism across India. The platform connects conscious travelers with eco-friendly destinations, cultural heritage sites, and local communities through an AI-powered recommendation engine, interactive maps, and a sustainable tourism scoring system.

The platform addresses the growing need for responsible travel options in India by providing a curated digital marketplace where tourists can discover verified eco destinations, book experiences with certified local guides, and track their environmental impact in real time.

---

## 🎯 Problem Statement

India possesses extraordinary biodiversity, cultural heritage, and natural landscapes, yet:

- **72%** of eco-tourism potential remains undiscovered by mainstream travelers
- Local guide communities lack digital tools to reach global audiences
- Travelers have no standardized way to evaluate the sustainability of destinations
- Cultural events and indigenous experiences are poorly documented online
- Carbon footprint of travel choices is invisible to tourists

VanaYatra solves all of these by creating a unified, intelligent digital platform.

---

## 🏗 System Architecture

```
┌──────────────────────────────────────────────────────────┐
│                     CLIENT LAYER                          │
│  React.js + Tailwind CSS + Framer Motion + Leaflet Maps  │
└─────────────────────────┬────────────────────────────────┘
                          │ REST API (HTTP/JSON)
                          │ JWT Authentication
┌─────────────────────────▼────────────────────────────────┐
│                    SERVER LAYER                           │
│         Node.js + Express.js (RESTful API)               │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐   │
│  │   Auth   │ │  Dest.   │ │ Booking  │ │  Guide   │   │
│  │ Controller│ │Controller│ │Controller│ │Controller│   │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘   │
│  ┌─────────────────────────────────────────────────┐     │
│  │         JWT Middleware + Role Authorization     │     │
│  └─────────────────────────────────────────────────┘     │
└─────────────────────────┬────────────────────────────────┘
                          │ Mongoose ODM
┌─────────────────────────▼────────────────────────────────┐
│                    DATA LAYER                             │
│                  MongoDB Atlas                            │
│  ┌────────┐ ┌──────────┐ ┌─────────┐ ┌────────────┐    │
│  │ Users  │ │ Dest.    │ │ Guides  │ │  Bookings  │    │
│  └────────┘ └──────────┘ └─────────┘ └────────────┘    │
│  ┌─────────┐ ┌──────────┐                                │
│  │ Reviews │ │ EcoScores│                                │
│  └─────────┘ └──────────┘                                │
└──────────────────────────────────────────────────────────┘
```

---

## ✨ Key Features

### 🧭 Tourist Side
| Feature | Description |
|---------|-------------|
| AI Recommendations | Personalized destination suggestions based on interests |
| Eco Score | 0–100 sustainability rating for every destination |
| Carbon Footprint | Estimated CO₂ emissions per journey |
| Interactive Map | OpenStreetMap-powered visualization of all destinations |
| Wishlist | Save favorite destinations |
| Reviews & Ratings | Verified user reviews with 5-star ratings |
| Booking System | Multi-step booking with UPI/card/net banking |

### 🗺 Local Guide Panel
| Feature | Description |
|---------|-------------|
| Guide Registration | Multi-step application with verification |
| Experience Listings | Create, manage, and price custom experiences |
| Booking Management | View and manage tourist bookings |
| Earnings Dashboard | Track total revenue and booking analytics |

### ⚙️ Admin Panel
| Feature | Description |
|---------|-------------|
| User Management | View, deactivate, and manage all users |
| Guide Approval | Review and approve/reject guide applications |
| Destination Management | Add, edit, approve destinations |
| Analytics Dashboard | Platform-wide bookings, revenue, and eco-impact charts |

---

## 🤖 Smart Features

### 1. AI Travel Recommendation Engine
The recommendation system uses a scoring algorithm that:
- Takes user-selected interests (wildlife, trekking, culture, etc.)
- Matches interests against destination tags, categories, subcategories, and highlights
- Weights by existing rating and eco score
- Returns top-6 personalized matches

**API Endpoint:** `POST /api/destinations/recommend`
```json
// Request
{ "interests": ["trekking", "wildlife", "mountains"] }

// Response
{ "success": true, "data": [/* top matched destinations */] }
```

### 2. Carbon Footprint Awareness
Every destination displays:
- Estimated CO₂ equivalent per person (in kg)
- Visual progress meter (green = low, red = high)
- Comparison with average flight emissions
- Suggestion to use public transport

### 3. Eco Score System (0–100)
Multi-dimensional sustainability rating:
| Criterion | Weight |
|-----------|--------|
| Biodiversity Conservation | 25% |
| Water Conservation | 25% |
| Community Economic Impact | 25% |
| Low Carbon Emissions | 25% |

### 4. Interactive Map
- OpenStreetMap with custom markers (🌿 eco, 🏛 cultural)
- Clickable popup cards with destination preview
- Filter by category
- India-centered with zoom to state level

---

## 📁 Project Structure

```
college_project/
├── frontend/                    # React.js Application
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.jsx   # Responsive navigation bar
│   │   │   │   └── Footer.jsx   # Footer with links
│   │   │   └── ui/
│   │   │       ├── DestinationCard.jsx  # Reusable destination card
│   │   │       ├── StarRating.jsx       # Star rating component
│   │   │       ├── CarbonMeter.jsx      # CO₂ footprint visualizer
│   │   │       └── EcoScoreWidget.jsx   # Eco score dashboard widget
│   │   ├── context/
│   │   │   └── AuthContext.jsx  # Global auth state management
│   │   ├── data/
│   │   │   └── mockData.js      # Sample data for demo
│   │   ├── pages/
│   │   │   ├── HomePage.jsx          # Landing page with hero
│   │   │   ├── ExplorePage.jsx       # Search & filter destinations
│   │   │   ├── DestinationDetailPage.jsx  # Individual destination
│   │   │   ├── BookingPage.jsx       # Multi-step booking flow
│   │   │   ├── AuthPage.jsx          # Login & Register
│   │   │   ├── UserDashboard.jsx     # Traveler dashboard
│   │   │   ├── GuideDashboard.jsx    # Guide management panel
│   │   │   ├── AdminDashboard.jsx    # Admin control panel
│   │   │   ├── GuidesPage.jsx        # Browse local guides
│   │   │   ├── EventsPage.jsx        # Cultural events calendar
│   │   │   ├── MapPage.jsx           # Interactive map view
│   │   │   └── GuideRegisterPage.jsx # Guide application form
│   │   ├── services/
│   │   │   └── api.js           # Axios API service layer
│   │   ├── App.jsx              # Router configuration
│   │   ├── main.jsx             # App entry point
│   │   └── index.css            # Global styles & design tokens
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── backend/                     # Node.js + Express API
│   ├── config/
│   │   └── db.js                # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js    # Auth logic (register/login)
│   │   ├── destinationController.js  # CRUD + AI recommend
│   │   ├── bookingController.js # Booking management
│   │   ├── guideController.js   # Guide operations
│   │   ├── reviewController.js  # Reviews & ratings
│   │   └── adminController.js   # Admin operations
│   ├── middleware/
│   │   └── auth.js              # JWT + role authorization
│   ├── models/
│   │   ├── User.js              # User schema
│   │   ├── Destination.js       # Destination schema
│   │   ├── Guide.js             # Guide profile schema
│   │   ├── Booking.js           # Booking schema
│   │   └── Review.js            # Review schema
│   ├── routes/
│   │   └── index.js             # All API routes
│   ├── server.js                # Express app entry point
│   ├── .env.example             # Environment variables template
│   └── package.json
│
└── README.md                    # This file
```

---

## 🗄 Database Schema (MongoDB)

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,           // Full name
  email: String,          // Unique email
  password: String,       // Bcrypt hashed (select: false)
  phone: String,
  role: "tourist" | "guide" | "admin",
  avatar: String,         // Image URL
  bio: String,
  wishlist: [ObjectId],   // Ref: Destination
  treesPlanted: Number,   // Eco impact counter
  carbonOffset: Number,   // kg CO₂ offset
  isActive: Boolean,
  createdAt: Date
}
```

### Destinations Collection
```javascript
{
  _id: ObjectId,
  name: String,
  state: String,
  category: "eco" | "cultural" | "wildlife" | "adventure",
  subcategory: String,
  description: String,
  shortDesc: String,
  images: [String],
  location: { lat: Number, lng: Number, address: String },
  ecoScore: Number,       // 0-100
  ecoBreakdown: {
    biodiversity: Number,
    water: Number,
    community: Number,
    emissions: Number
  },
  rating: Number,
  reviewCount: Number,
  price: Number,
  duration: String,
  carbonFootprint: Number, // kg CO₂ per person
  tags: [String],
  bestTime: String,
  difficulty: "Easy" | "Moderate" | "Challenging",
  highlights: [String],
  guide: ObjectId,         // Ref: Guide
  approved: Boolean,
  featured: Boolean
}
```

### Bookings Collection
```javascript
{
  _id: ObjectId,
  bookingId: String,       // Auto-generated e.g. VY12345678
  user: ObjectId,          // Ref: User
  destination: ObjectId,   // Ref: Destination
  guide: ObjectId,         // Ref: Guide (optional)
  firstName: String,
  lastName: String,
  email: String,
  phone: String,
  travelDate: Date,
  guests: Number,
  specialRequests: String,
  pricing: {
    basePrice: Number,
    serviceFee: Number,
    total: Number
  },
  payment: {
    method: "upi" | "card" | "netbanking",
    status: "pending" | "completed" | "failed" | "refunded",
    transactionId: String
  },
  status: "pending" | "confirmed" | "completed" | "cancelled",
  ecoImpact: {
    treesPlanted: Number,
    carbonOffset: Number
  }
}
```

### Guides Collection
```javascript
{
  _id: ObjectId,
  user: ObjectId,          // Ref: User
  name: String,
  state: String,
  city: String,
  bio: String,
  specializations: [String],
  languages: [String],
  experience: String,
  pricePerDay: Number,
  rating: Number,
  reviewCount: Number,
  verified: Boolean,
  status: "pending" | "approved" | "rejected",
  experiences: [{
    title: String,
    category: String,
    price: Number,
    duration: String,
    maxGroupSize: Number,
    images: [String]
  }]
}
```

---

## 🔌 API Documentation

### Authentication APIs
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/profile` | Get user profile | JWT |
| PUT | `/api/auth/profile` | Update profile | JWT |

**Register Request:**
```json
{
  "name": "Arjun Mehta",
  "email": "arjun@example.com",
  "password": "securepass123",
  "phone": "+91 98765 43210",
  "role": "tourist"
}
```

**Login Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "65f1234567890",
    "name": "Arjun Mehta",
    "email": "arjun@example.com",
    "role": "tourist"
  }
}
```

### Destination APIs
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/destinations` | List with filters | No |
| GET | `/api/destinations/featured` | Featured destinations | No |
| GET | `/api/destinations/:id` | Destination details | No |
| POST | `/api/destinations` | Create destination | Admin/Guide |
| PUT | `/api/destinations/:id` | Update destination | Admin |
| DELETE | `/api/destinations/:id` | Delete destination | Admin |
| POST | `/api/destinations/recommend` | AI recommendations | No |

**Query Parameters:** `?q=hampi&state=Karnataka&category=cultural&sort=ecoscore&page=1&limit=12`

### Booking APIs
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/bookings` | Create booking | JWT |
| GET | `/api/bookings/my` | My bookings | JWT |
| GET | `/api/bookings/:id` | Booking details | JWT |
| PUT | `/api/bookings/:id/cancel` | Cancel booking | JWT |
| GET | `/api/bookings` | All bookings | Admin |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- npm 9+

### 1. Clone & Install

```bash
# Frontend
cd frontend
npm install
npm run dev        # → http://localhost:5173

# Backend (new terminal)
cd backend
cp .env.example .env   # Edit with your values
npm install
npm run dev        # → http://localhost:5000
```

### 2. Demo Login Accounts

| Role | Email | Password |
|------|-------|----------|
| Tourist | tourist@demo.com | demo123 |
| Guide | guide@demo.com | demo123 |
| Admin | admin@demo.com | demo123 |

Or use the **Quick Demo Access** buttons on the login page.

---

## 🌐 Deployment Guide

### Frontend → Vercel

```bash
# 1. Push to GitHub
git init && git add . && git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/vanayatra.git
git push -u origin main

# 2. Deploy to Vercel
# Visit vercel.com → Import Git Repository → Select repo
# Framework: Vite (auto-detected)
# Root directory: frontend/
# Build command: npm run build
# Output directory: dist
```

### Backend → Render

```bash
# 1. Create account at render.com
# 2. New → Web Service → Connect GitHub repo
# 3. Root directory: backend/
# 4. Build command: npm install
# 5. Start command: npm start
# 6. Add Environment Variables:
#    MONGODB_URI, JWT_SECRET, NODE_ENV=production, FRONTEND_URL
```

### Database → MongoDB Atlas

```
1. Create account at mongodb.com/atlas
2. Create free M0 cluster
3. Database Access → Add User (read/write)
4. Network Access → Allow 0.0.0.0/0
5. Get connection string → paste in MONGODB_URI env var
```

---

## 📊 Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend UI | React 18 + Vite | Component-based SPA |
| Styling | Tailwind CSS v4 | Utility-first CSS |
| Animations | Framer Motion | Page transitions & effects |
| Maps | React-Leaflet + OpenStreetMap | Interactive maps (free) |
| Icons | Lucide React | Consistent icon set |
| State | React Context API | Auth & global state |
| HTTP Client | Axios | API communication |
| Toast | React Hot Toast | User notifications |
| Backend | Node.js + Express.js | REST API server |
| Database | MongoDB + Mongoose | NoSQL data layer |
| Auth | JWT + bcryptjs | Token authentication |
| Security | Helmet + CORS | API security headers |
| Logging | Morgan | Request logging |
| Hosting (FE) | Vercel | CDN + edge deployment |
| Hosting (BE) | Render | Cloud API hosting |
| DB Hosting | MongoDB Atlas | Managed cloud DB |

---

## 📄 Literature Survey

| Technology/Platform | Reference | Year |
|--------------------|-----------|------|
| Responsible Tourism Platforms | Booking.com Sustainability Report | 2024 |
| AI Recommendation in Tourism | "Deep Learning for Travel Recommendations" - IEEE | 2023 |
| Carbon Footprint Calculation | IPCC Transport Guidelines | 2022 |
| Cultural Tourism Digital Platforms | UNESCO Digital Heritage Report | 2023 |
| React Performance Optimization | Meta Engineering Blog | 2024 |
| MongoDB for Tourism Apps | MongoDB Atlas Tourism Case Studies | 2024 |

---

## 🌱 Sustainability Impact

VanaYatra implements real sustainability metrics:

- **1 tree planted** per every confirmed booking
- **Carbon offset tracking** per user and journey
- **Eco Score algorithm** ensures only verified sustainable destinations
- **Community support** by directing 95% of guide earnings locally
- **Carbon-neutral platform** (offset computed at server level)

---

## 👥 Target Users

1. **Eco Travelers (B2C)** — Environmentally conscious tourists seeking verified sustainable experiences
2. **Local Guides** — Certified local experts monetizing their knowledge
3. **Platform Admins** — Manage quality, verify guides, and ensure content integrity
4. **Cultural Event Organizers** — List festivals and attract eco-tourists

---

## 🎓 Academic Compliance

- **Project Title:** Development of a Smart Digital Platform to Promote Eco & Cultural Tourism
- **Type:** B.Tech 4th Year Major Project (Computer Science & Engineering)
- **Duration:** August 2025 – March 2026
- **Tech Stack Compliance:** React, Node.js, MongoDB, JWT, REST API
- **Smart Features:** AI Recommendation, Carbon Footprint, Eco Score, Interactive Map

---

*Made with 🌿 for conscious travelers | VanaYatra © 2026*
