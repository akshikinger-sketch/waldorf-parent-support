# Waldorf Parent Support App - Development Guidelines

This is a React Vite project building a calm, emotionally supportive parenting companion app inspired by Waldorf education principles.

## Project Vision

A peaceful digital companion for parents to plan rhythmic home routines, seasonal activities, storytelling, crafts, and nature-based play for children aged 3–10. Not another overstimulating productivity app—focus on calm, minimal, intentional design.

## Core Principles

- **Warmth**: Natural, calming colors and organic aesthetic
- **Simplicity**: Minimal UI with intentional interactions
- **Intentionality**: Screen-light, distraction-free experience
- **Accessibility**: Mobile-first responsive design
- **Offline-first**: Local storage architecture, no backend initially

## Tech Stack

- React 18 + Vite
- TailwindCSS with warm, natural color palette
- ESLint + Prettier for code quality
- Local storage for data persistence
- Git version control

## Folder Structure

```
src/
├── components/        # Reusable UI components
├── pages/            # Page-level components
├── data/             # Mock data, constants, activity suggestions
├── hooks/            # Custom React hooks
├── utils/            # Helper functions, local storage utils
├── assets/           # Images, icons, fonts
└── App.jsx           # Main app component
```

## Key Guidelines for Development

1. **Naming Conventions**:
   - Components: PascalCase (e.g., `SchedulePlanner.jsx`)
   - Utilities/data: camelCase (e.g., `activitySuggestions.js`)
   - CSS classes: kebab-case via Tailwind

2. **Component Structure**:
   - Keep components small and focused
   - Use React hooks (useState, useEffect, useContext)
   - Prop validation with PropTypes or TypeScript where helpful
   - Document complex logic with comments

3. **Styling**:
   - Use Tailwind utility classes primarily
   - Custom colors defined in `tailwind.config.js` (warm palette)
   - Avoid inline styles
   - Responsive design: mobile-first (sm:, md:, lg: breakpoints)

4. **Data Management**:
   - Use local storage for user schedules, preferences
   - Mock data in `/data` folder for season activities, prompts
   - Custom hooks for storage operations (e.g., `useLocalStorage`)

5. **Code Quality**:
   - Run Prettier before commits
   - Keep ESLint warnings/errors at zero
   - Write meaningful commit messages
   - Test components in multiple screen sizes

## Initial MVP Features (Priority Order)

1. **Weekly Schedule Planner**: Visual calendar for planning weekly rhythms
2. **Daily Rhythm Cards**: Morning, afternoon, evening activity cards
3. **Seasonal Activity Suggestions**: Weather-aware recommendations
4. **Storytelling & Craft Prompts**: Curated low-screen activities
5. **Screen-Free Activity Bank**: Searchable activity library

## Future Enhancements

- AI-generated weekly rhythms (personalization)
- Parent journaling feature
- Printable activity cards
- Seasonal festival guidance
- Offline mode with service workers
- Community storytelling exchange
- Dark mode toggle

## Getting Started

```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
npm run preview
```

## Git Workflow

- Main branch: production-ready code
- Feature branches: `feature/feature-name`
- Commit messages: descriptive and imperative tense

---

**Last Updated**: May 2026
