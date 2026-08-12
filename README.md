# Skillpath — Learning Platform Landing Page

A modern, responsive landing page for **Skillpath** built with React Framer code components and a standalone preview.

## Features

- **Hero Section**: Animated typography, glow accents, CTA with smooth scroll, trust signals
- **Dynamic Courses Section**: Fetches live data from two endpoints:
  - `/assignment/course-data` — Returns array of 5 to 10 courses
  - `/assignment/country-code` — Determines currency (`IN` → `₹`, `US` → `$`)
- **Robust Error & Edge Case Handling**:
  - Handles API failure (~33% intentional 404/500 rate) with retry state
  - Skeleton loading states
  - Country fallback dual-currency mode (`₹1,999 / $39.99`)
- **Bonus Features**:
  - Real-time search filter
  - Sort by price (low → high, high → low)
  - Conditional "Refundable" badge
  - Fully responsive (3 columns on desktop, 2 on tablet, 1 on mobile)
- **Footer**: Brand mark, social links, and copyright line

## File Structure

- `SkillpathCourses.tsx` — Main Framer code component for the courses grid
- `SkillpathHero.tsx` — Hero section Framer component
- `SkillpathFooter.tsx` — Footer Framer component
- `index.html` — Standalone HTML/CSS/JS preview (ready for Vercel deployment)

## Local Development

Open `index.html` directly in your browser or run:

```bash
npx http-server . -p 3456 --cors
```

Visit `http://localhost:3456`.
