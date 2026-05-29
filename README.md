# 🌍 WanderZa — Explore the World

<div align="center">

**A full-featured travel booking web application built with React.js and Firebase**

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![Firebase](https://img.shields.io/badge/Firebase-12.11-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)

[Live Demo](#) · [Report Bug](https://github.com/rajjadav99/travel-booking-platform/issues) · [Request Feature](https://github.com/rajjadav99/travel-booking-platform/issues)

</div>

---

## ✨ About The Project

**WanderZa** is a modern, responsive travel booking platform that allows users to browse curated travel destinations worldwide, view detailed trip itineraries, make inquiries, and book trips — all with a seamless user experience.

Built as a full-stack project during a **3-month internship at Red & White Skill Education**, this application showcases real-world development skills including user authentication, protected routes, real-time database integration, and responsive UI design.

### 🎯 Key Highlights
- **16 curated international destinations** — Paris, Bali, Tokyo, Santorini, and more
- **Complete booking flow** — Browse → View Details → Inquire → Book
- **User authentication** — Secure signup/login via Firebase Auth
- **Protected routes** — Booking and user-specific pages require authentication
- **Fully responsive** — Works beautifully on desktop, tablet, and mobile
- **Modern UI** — Glassmorphism effects, smooth animations, and gradient designs

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React.js 19** | Frontend framework — component-based UI |
| **React Router DOM 7** | Client-side routing & navigation |
| **React Bootstrap 2** | Responsive UI components & grid system |
| **Google Firebase** | Authentication, Firestore database, hosting |
| **Vite 7** | Build tool — fast dev server & optimized builds |
| **CSS3** | Custom styling with animations & glassmorphism |
| **JavaScript (ES6+)** | Application logic & state management |

---

## 📁 Project Structure

```
WanderZa/
├── public/                  # Static assets
├── src/
│   ├── assets/              # Images, videos, and media files
│   ├── components/
│   │   ├── auth/            # Authentication components (Login/Signup)
│   │   ├── context/         # React Context (Auth & Toast notifications)
│   │   ├── pages/           # Page components
│   │   │   ├── Home.jsx         # Landing page with hero carousel & features
│   │   │   ├── Trips.jsx        # Browse all destinations
│   │   │   ├── TripDetail.jsx   # Individual trip details & itinerary
│   │   │   ├── BookTrip.jsx     # Trip booking form (protected)
│   │   │   ├── MyBookings.jsx   # User's booking history (protected)
│   │   │   ├── Inquiry.jsx      # Trip inquiry form
│   │   │   └── ErrorPage.jsx    # 404 error page
│   │   └── ui/              # Reusable UI components (Navbar, About)
│   ├── data/
│   │   └── tripsData.js     # 16 curated trip datasets
│   ├── firebase/
│   │   └── config.js        # Firebase configuration
│   ├── routes/
│   │   ├── Mainlayout.jsx   # App layout wrapper
│   │   └── ProtectedRoute.jsx  # Auth-protected route wrapper
│   ├── App.jsx              # Root component with router config
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── firebase.json            # Firebase hosting configuration
├── package.json
└── vite.config.js
```

---

## ✨ Features

### 🏠 Home Page
- **Hero carousel** with travel video and stunning destination images
- **Auto-fade transitions** with 5-second intervals
- **Stats bar** — 500+ trips, 50K+ travelers, 120+ destinations
- **"Why Choose WanderZa"** feature cards with hover animations
- **Popular destinations** grid with pricing and ratings
- **Call-to-action** section
- **Newsletter signup** in footer

### 🗺️ Trip Browsing
- Browse **16 international destinations** across 6 continents
- Each trip card shows: destination, price (₹), rating, duration
- Click for detailed trip information

### 📋 Trip Details
- Comprehensive trip overview
- **Day-by-day itinerary** breakdown
- Trip highlights, inclusions & exclusions
- Best time to visit recommendations
- Difficulty level indicator
- Direct booking and inquiry buttons

### 🔐 Authentication
- **Firebase Authentication** — email/password signup & login
- **Auth Context** — global authentication state management
- **Protected Routes** — booking pages require login
- Automatic redirect for unauthenticated users

### 📝 Booking System
- **Trip booking form** with user details
- **My Bookings** dashboard — view all your bookings
- **Inquiry form** — ask questions before booking

### 🎨 UI/UX
- **Glassmorphism** design with frosted-glass effects
- **Intersection Observer** — fade-in animations on scroll
- **Ambient background orbs** — subtle floating gradient elements
- **Responsive design** — mobile-first approach
- **Custom toast notifications** via Toast Context
- **Google Fonts** — Inter, Poppins, and decorative fonts

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/rajjadav99/travel-booking-platform.git
   cd travel-booking-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Create a project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication (Email/Password)
   - Create a Firestore Database
   - Copy your Firebase config to `src/firebase/config.js`

4. **Create environment file**
   ```bash
   # Create .env file with your Firebase credentials
   VITE_API_KEY=your_api_key
   VITE_AUTH_DOMAIN=your_auth_domain
   VITE_PROJECT_ID=your_project_id
   VITE_STORAGE_BUCKET=your_storage_bucket
   VITE_MESSAGING_SENDER_ID=your_sender_id
   VITE_APP_ID=your_app_id
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open in browser**
   ```
   http://localhost:5173
   ```

---

## 📸 Screenshots

> *Screenshots coming soon — run the project locally to see the full experience!*

<!-- Add your screenshots here:
![Home Page](screenshots/home.png)
![Trips Page](screenshots/trips.png)
![Trip Details](screenshots/trip-detail.png)
![Booking](screenshots/booking.png)
-->

---

## 🗺️ Available Destinations

| # | Destination | Duration | Price (₹) | Rating |
|---|------------|----------|-----------|--------|
| 1 | Paris, France | 5D/4N | 1,07,900 | ⭐ 4.8 |
| 2 | Bali, Indonesia | 6D/5N | 82,900 | ⭐ 4.7 |
| 3 | New York, USA | 4D/3N | 99,500 | ⭐ 4.6 |
| 4 | Zermatt, Switzerland | 7D/6N | 1,49,300 | ⭐ 4.9 |
| 5 | Tokyo, Japan | 6D/5N | 1,24,400 | ⭐ 4.8 |
| 6 | Dubai, UAE | 5D/4N | 1,16,100 | ⭐ 4.7 |
| 7 | Santorini, Greece | 5D/4N | 1,32,700 | ⭐ 4.9 |
| 8 | Maasai Mara, Kenya | 6D/5N | 1,57,600 | ⭐ 4.8 |
| 9 | Sydney, Australia | 5D/4N | 1,41,000 | ⭐ 4.6 |
| 10 | Cusco, Peru | 7D/6N | 1,65,900 | ⭐ 4.9 |
| 11 | Tromsø, Norway | 6D/5N | 1,57,600 | ⭐ 4.8 |
| 12 | Cape Town, South Africa | 5D/4N | 1,07,900 | ⭐ 4.7 |
| 13 | Reykjavík, Iceland | 8D/7N | 1,73,800 | ⭐ 4.9 |
| 14 | Petra, Jordan | 5D/4N | 1,32,700 | ⭐ 4.8 |
| 15 | Rio de Janeiro, Brazil | 6D/5N | 1,24,400 | ⭐ 4.7 |
| 16 | Amalfi Coast, Italy | 6D/5N | 1,38,500 | ⭐ 4.9 |

---

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

---

## 📬 Contact

**Raj Jadav** — [LinkedIn](https://www.linkedin.com/in/raj-jadav) · [GitHub](https://github.com/rajjadav99)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**Built with ❤️ by Raj Jadav**

*Internship Project @ Red & White Skill Education*

</div>
