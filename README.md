# WanderVibe — Smart Travel & Tourism Portal

A frontend-only travel discovery and trip inquiry application built with **React**, **Vite**, and **React Router DOM**. It displays 12 Indian travel destinations and 6 tour packages using local JSON datasets and persists user favorites in `localStorage` without a backend server.

## Features
- **Home & Dashboard:** Hero search bar, quick navigation links, travel summary cards, category cards, and featured sections.
- **Destinations & Filters:** Browse destinations with live search, category filter, region filter, and budget filter.
- **Destination Details & Not Found:** View highlights, best time to visit, budget, and travel info, plus a fallback view for invalid routes.
- **Tour Packages & Modal:** View 6 tour packages and open a details modal for each package.
- **Favorites (`localStorage`):** Save and remove favorite destinations across page reloads.
- **Trip Inquiry Form:** Form validation with error messages and a submission summary card.
- **Responsive UI & Navigation:** Fixed top navbar, back button, scroll-to-top button, and mobile layout support.

## Tech Stack
- React, Vite, React Router DOM
- Custom CSS (`src/styles/main.css`)
- Local JSON data (`destinations.json`, `packages.json`), utility helpers, and browser `localStorage`

## Backend Note
This project uses local JSON/mock data and browser `localStorage` only; there is no backend API or database.

## Setup & Run Locally
```bash
npm install
npm run dev 

## Screenshots

### Home Page
![Home Page](screenshots/Home.png)

### Destinations & Filters
![Destinations Page](screenshots/Destinations.png)

### Tour Packages
![Tour Packages](screenshots/Packages.png)

### Saved Favorites
![Saved Favorites](screenshots/Saved.png)

### Trip Inquiry Confirmation
![Trip Inquiry Confirmation](screenshots/PlanTrip.png)