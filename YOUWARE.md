# GourmetExpress Project Guide

## Project Overview
GourmetExpress is a modern, responsive front-end application for a recipe website. It focuses on practical, creative, and reliable recipes with a warm and welcoming design.

## Tech Stack
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Icons**: Lucide React

## Project Structure
- `src/components/`: Reusable UI components (Layout, Hero, RecipeCard, etc.)
- `src/pages/`: Page components (Home, RecipeDetails)
- `src/data/`: Mock data for recipes
- `src/types/`: TypeScript definitions (if any extra needed)

## Key Features
- **Home Page**: Featured recipes, hero section, and categories.
- **Recipe Details**: Comprehensive view with ingredients (interactive checklist), method, and intolerance alerts.
- **Responsive Design**: Optimized for desktop and mobile.
- **Warm Theme**: Uses orange/stone color palette for a cozy culinary feel.

## Development Commands
- `npm install`: Install dependencies
- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build

## Design System
- **Colors**: 
  - Primary: Orange (`text-orange-600`, `bg-orange-50`)
  - Neutral: Stone (`bg-stone-50`, `text-stone-800`)
- **Typography**: Sans-serif (default Tailwind font)
- **Icons**: Lucide React for consistent iconography

## Future Improvements
- Add search functionality (currently UI only).
- Implement "Favorites" feature using local storage.
- Add more recipes and categories.
