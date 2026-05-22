# Quick Reference - Common Commands

## Initial Setup
```bash
npm install              # Install all dependencies (run once)
```

## Development
```bash
npm run dev              # Start development server (http://localhost:5173)
npm run lint             # Check code for issues
npm run lint:fix         # Fix linting issues automatically
npm run format           # Format code with Prettier
```

## Production
```bash
npm run build            # Build optimized production bundle
npm run preview          # Preview production build locally
```

## Folder Structure Quick Ref
- `src/components/`  → Reusable UI components
- `src/pages/`       → Full page components
- `src/data/`        → Mock data, constants
- `src/hooks/`       → Custom React hooks
- `src/utils/`       → Helper functions
- `src/assets/`      → Images, icons, fonts

## Key Files
- `.github/copilot-instructions.md` - Dev guidelines
- `tailwind.config.js` - Color & design system
- `src/index.css` - Tailwind setup & custom styles
- `src/data/activitySuggestions.js` - Mock data

## Tailwind Color Palette
- **Creams**: `cream-50` to `cream-900`
- **Warm**: `warm-beige`, `warm-sand`, `warm-sage`, `warm-terracotta`, `warm-ochre`, `warm-rust`

## Component Quick Start
```jsx
import { useState } from 'react'

export default function MyComponent() {
  const [count, setCount] = useState(0)
  
  return (
    <div className="p-4 bg-cream-50 rounded-lg">
      <h2 className="text-xl font-serif text-warm-rust mb-2">Title</h2>
      <button className="btn-primary">Click me</button>
    </div>
  )
}
```

## Responsive Breakpoints
- `sm:` → 640px+
- `md:` → 768px+
- `lg:` → 1024px+
- `xl:` → 1280px+

Example: `<div className="text-sm md:text-base lg:text-lg">`

---
Save this file for quick reference while developing!
