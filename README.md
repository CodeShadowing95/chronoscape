# ChronoScape - Time Travel Agency ⏰🚀

A modern, immersive Single Page Application showcasing a fictional time travel agency built with React, TypeScript, and Tailwind CSS.

## 🎯 Features

### Interactive Sections
- **Hero Section**: Eye-catching hero with animated gradients and era preview cards
- **Interactive Timeline**: Clickable timeline showing three historical periods with dynamic content
- **Destinations**: Detailed cards for each era (Cretaceous, Florence 1504, Paris 1889)
- **AI-Powered Experience**: Multiple AI simulation features including:
  - Destination recommender with personality quiz
  - Virtual time guide chatbot
  - AI-generated itinerary builder
- **Time Traveler Card**: Generate personalized traveler identification cards
- **About Section**: Agency mission, team profiles, and FAQ accordion
- **Responsive Footer**: Complete with navigation links and social icons

### Technical Highlights
- ⚛️ Built with React 18 + TypeScript
- 🎨 Styled with Tailwind CSS v3
- 🔥 Vite for fast development and optimized builds
- 📱 Fully responsive design
- ✨ Smooth animations and transitions
- 🎭 Era-specific color themes (Paris: gold/red, Cretaceous: green/ochre, Florence: burgundy/cream)

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Header.tsx              # Sticky navigation header
│   ├── Hero.tsx                # Landing hero section
│   ├── Timeline.tsx            # Interactive timeline
│   ├── Destinations.tsx        # Destinations wrapper
│   ├── Paris1889Card.tsx       # Paris destination card
│   ├── CretaceousCard.tsx      # Cretaceous destination card
│   ├── Florence1504Card.tsx    # Florence destination card
│   ├── AIExperience.tsx        # AI features wrapper
│   ├── IARecommender.tsx       # AI destination quiz
│   ├── TimeGuideChat.tsx       # Chat interface
│   ├── ItineraryGenerator.tsx  # Itinerary builder
│   ├── TimeTravelerCard.tsx    # ID card generator
│   ├── AboutAgency.tsx         # About section
│   └── Footer.tsx              # Site footer
├── App.tsx                     # Main app component
├── main.tsx                    # Entry point
└── index.css                   # Global styles + Tailwind
```

## 🎨 Color Scheme

- **Primary Gradient**: Purple (#7C3AED) → Blue (#3B82F6) → Teal (#14B8A6)
- **Paris 1889**: Gold (#D4AF37) / Red (#8B0000)
- **Cretaceous**: Green (#228B22) / Ochre (#CC7722)
- **Florence 1504**: Burgundy (#8B0000) / Cream (#F5F5DC)

## 🤖 AI Features (Mock Implementation)

All AI features are front-end simulations using:
- Hardcoded response sets for the chatbot
- Simple logic for destination recommendations
- Predefined itineraries for different traveler types
- No external API calls (ready for future integration)

## 📦 Technologies Used

- React 18
- TypeScript
- Vite
- Tailwind CSS v3
- PostCSS
- Autoprefixer

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 License

This is a demonstration project created for educational purposes.

---

**No timelines were harmed during the creation of this project** ✨

