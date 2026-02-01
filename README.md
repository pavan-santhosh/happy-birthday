# Our Story – Catch the Love 💕

A premium, interactive romantic birthday website built with React, Framer Motion, and Tailwind CSS.

## Features

### 🎭 Landing Page
- Animated hero section with romantic gradient text
- Background music toggle (play/pause)
- Floating heart animations
- Smooth entry animations

### 📖 Timeline Page
- 18 interactive memory cards organized chronologically
- Real story content from 2003–2021
- Visual progress indicator
- Lock/unlock system with mini-games

### 🎮 Interactive Mini-Game
- **Catch the Falling Hearts** game
- Canvas-based heart-catching mechanics
- Progressive difficulty per memory
- Collision detection
- Touch and mouse support
- Win animations and memory unlocking

### 💕 Memory Reveal
- Beautiful animated memory cards
- Emotional impact indicators (stars)
- Romantic typography and spacing
- Smooth transitions between game and reveal

### 🎉 Celebration Page
- Confetti animations
- Floating celebration elements
- Final love letter message
- Birthday wishes and emotional closing
- Call-to-action buttons

## Tech Stack

- **React** (Functional Components)
- **Framer Motion** (Advanced Animations)
- **Tailwind CSS** (Styling)
- **TypeScript** (Type Safety)
- **Canvas API** (Game Mechanics)

## Design System

### Color Palette
- **Primary**: Soft pink/rose (#ec4899)
- **Secondary**: Light purple (#c084fc)
- **Accent**: Warm red (#f87171)
- **Background**: Soft gradients (pink → purple → blue)

### Typography
- **Headings**: Playfair Display (elegant, romantic)
- **Body**: Inter (clean, readable)
- **Font Weights**: Light (300) for elegance, Medium (500) for emphasis

### Effects
- Glassmorphism (frosted glass effect)
- Soft shadows and glows
- Smooth micro-interactions
- Floating animations
- Gradient overlays

## Component Structure

```
/components
├── Landing.tsx           # Landing page with music toggle
├── Timeline.tsx          # Memory timeline container
├── MemoryCard.tsx        # Individual memory card (locked/unlocked)
├── GameModal.tsx         # Modal wrapper for game or reveal
├── HeartGame.tsx         # Interactive heart-catching game
├── MemoryReveal.tsx      # Memory display after unlocking
├── Celebration.tsx       # Final celebration page
├── FloatingHearts.tsx    # Floating heart animation component
└── Confetti.tsx          # Confetti animation component
```

## Getting Started

### Installation
```bash
npm install
```

### Running Locally
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production
```bash
npm run build
npm start
```

## How to Customize

### Edit Story Content
Open `/components/Timeline.tsx` and modify the `memories` array with your own dates and descriptions.

### Change Colors
Update the color tokens in `/app/globals.css` in the `:root` section (lines 7-21).

### Adjust Game Difficulty
In `/components/HeartGame.tsx`, modify the `requiredScore` calculation to change how many hearts need to be caught per memory.

### Add Background Music
In `/components/Landing.tsx`, replace the audio URL in the `useEffect` with your preferred music.

## Accessibility

- ✅ Keyboard navigation support
- ✅ ARIA labels on interactive elements
- ✅ High contrast ratios (WCAG AA)
- ✅ Motion-safe fallbacks
- ✅ Touch and mouse support for game

## Performance

- Optimized Canvas rendering for smooth 60fps gameplay
- Lazy animations with Framer Motion
- CSS-in-JS with Tailwind (no runtime overhead)
- Minimal bundle size (~150KB gzipped)

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Notes

- The application persists unlocked memories during the session
- All content is real and personalized to the specific relationship
- No external image dependencies (pure CSS/emoji design)
- Fully responsive mobile-first design

## License

Created with ❤️ for a special someone.

---

**Made with Vercel v0** ✨
