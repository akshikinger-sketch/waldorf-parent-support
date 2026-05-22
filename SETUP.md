# Waldorf Parent Support App - Setup Guide

Welcome! This guide will help you get the project running on your machine.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
  - This includes npm (Node Package Manager)
- **Git** (optional but recommended) - [Download](https://git-scm.com/)
- **VS Code** (recommended) - [Download](https://code.visualstudio.com/)

### Verify Installation

Open a terminal and run:

```bash
node --version
npm --version
```

## Initial Setup Steps

### 1. Install Dependencies

Navigate to the project root directory and run:

```bash
npm install
```

This will install all required dependencies listed in `package.json`.

### 2. Start Development Server

```bash
npm run dev
```

The app will automatically open at `http://localhost:5173` in your default browser.

### 3. Install Recommended Extensions (Optional but Helpful)

If using VS Code, you'll see a prompt to install recommended extensions:

- **ESLint** - Code quality checking
- **Prettier** - Code formatting
- **Tailwind CSS IntelliSense** - Style suggestions
- **ES7+ React/Redux/React-Native snippets** - Quick component templates

## Available Commands

```bash
# Start development server with hot reloading
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Lint code for issues
npm run lint

# Fix linting issues automatically
npm run lint:fix

# Format code with Prettier
npm run format
```

## Project Structure Quick Reference

```
src/
├── components/        # Reusable UI components
├── pages/            # Full page components
├── data/             # Mock data & constants
├── hooks/            # Custom React hooks
├── utils/            # Helper functions
├── assets/           # Images, icons, fonts
├── App.jsx           # Main app component
├── main.jsx          # React entry point
└── index.css         # Tailwind & global styles
```

## Git Workflow (Optional)

To initialize Git:

```bash
git init
git config user.name "Your Name"
git config user.email "your.email@example.com"
git add .
git commit -m "Initial project setup"
```

## Running Development Server

The development server with hot module replacement (HMR) is configured to:
- Automatically refresh when you save code changes
- Preserve component state during hot reloads
- Show errors in the browser console

## Troubleshooting

### `npm install` fails
- Make sure Node.js v16+ is installed
- Try clearing npm cache: `npm cache clean --force`
- Delete `node_modules` folder and `package-lock.json`, then retry

### Port 5173 already in use
- Edit `vite.config.js` and change the port number
- Or close the application currently using port 5173

### Styling not loading (Tailwind)
- Ensure `npm install` completed successfully
- Check that `index.css` has Tailwind directives (`@tailwind base;` etc.)

### ESLint/Prettier conflicts
- Run `npm run lint:fix` to auto-fix issues
- Check `.eslintrc.js` and `.prettierrc` configuration

## Next Steps

1. **Explore the codebase**:
   - Check out `src/components/` to see example components
   - Review `src/data/activitySuggestions.js` for mock data structure

2. **Start developing**:
   - Create a feature branch: `git checkout -b feature/your-feature`
   - Implement features following the project guidelines in `.github/copilot-instructions.md`

3. **Test responsiveness**:
   - Use Chrome DevTools to test mobile, tablet, and desktop views
   - Ensure components work with Tailwind breakpoints

4. **Read the main README**:
   - Open `README.md` for project vision, tech stack, and development guidelines

## Getting Help

- Check `.github/copilot-instructions.md` for development standards
- Review Tailwind color customization in `tailwind.config.js`
- Refer to [Vite docs](https://vitejs.dev/) for configuration questions
- Check [React docs](https://react.dev/) for component patterns

---

Happy coding! 🎨✨
