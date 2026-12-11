# LearnScape: Interactive Learning Universe

> **Explore. Learn. Grow.**

A premium, frontend-only EdTech web app built with React and Vite. Browse a course catalog, follow guided learning paths, track lessons, take notes and hit daily study goals. Everything runs in the browser and persists to `localStorage`.

There is **no backend, no AI/ML and no real authentication**. The "Sign In" flow is a local demo profile (name + email stored in your browser) and is not secure. All courses, instructors, testimonials and statistics are fictional sample data, clearly labelled in the UI.

## Features

- **Landing page**: GSAP hero entrance, scroll-scrubbed text reveal, interactive subject orbit, bento subject grid, **pinned horizontal-scroll journey**, count-up statistics, sample testimonials, animated background glow that shifts between sections.
- **Explore**: debounced search, category and difficulty filters, sorting, "my courses only", featured courses, URL-synced filters, animated grid, empty state.
- **Learning paths** (5): Frontend, Java, Python, UI/UX, DSA. Vertical and horizontal timelines, expandable stages, completed / current / locked lessons, sequential unlocking, undo, reset.
- **Dashboard**: weekly activity, learning hours and course completion charts (Recharts), daily goals (add / tick / remove), progress rings, continue learning, upcoming activities, achievements.
- **Course details**: modules and lessons, mark complete, live progress, previous / next, bookmarks, per-lesson notes, instructor info.
- **Profile**: editable name, email, bio, interests and avatar with validation. Enrolled and completed courses, badges, study stats.
- **About / Settings**: mission and vision, validated contact form (saved locally), light / dark / system theme, reduced-motion control, daily goal, notification preferences, JSON export, full data reset.
- **Accessibility and performance**: semantic HTML, labelled controls, focus-trapped modal, skip link, `prefers-reduced-motion` support (plus an in-app override), route-level code splitting, generated CSS thumbnails (no image files to break).

## Tech stack

React 19 · Vite · Tailwind CSS v4 · GSAP + ScrollTrigger · Motion for React · Lenis · React Router · Recharts · Lucide React · `localStorage`

GSAP drives Lenis through `gsap.ticker`, and Lenis feeds `ScrollTrigger.update`, so pinned and scrubbed animations stay in sync. All GSAP work lives in `gsap.context()` scopes reverted on unmount.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
npm run preview  # serve the production build locally
```

Requires Node 20.19+.

## Project structure

```
src/
  animations/      gsap setup, Lenis integration, scoped GSAP hooks
  components/
    common/        Button, Modal, Field, ProgressBar/Ring, Toaster, ...
    layout/        Layout (page transitions), Footer
    navigation/    Navbar, mobile menu, user dropdown, AuthModal
    courses/       CourseCard, FeaturedCard, CurriculumPanel, PathStage
    dashboard/     charts, StatCard, GoalsPanel
    animations/    PageTransition, CountUp, SplitWords
    home/          landing page sections
  context/         AppContext (state + persistence)
  data/            courses.js, learningPaths.js, studentData.js
  hooks/ services/ utils/
  pages/           Home, Explore, LearningPaths, Dashboard, CourseDetails,
                   Profile, About, Settings
public/            icons/ images/
docs/screenshots/  README screenshots
```

## Screenshots

| Home | Explore |
| --- | --- |
| ![Home](docs/screenshots/home.png) | ![Explore](docs/screenshots/explore.png) |

| Learning paths | Dashboard |
| --- | --- |
| ![Learning paths](docs/screenshots/learning-paths.png) | ![Dashboard](docs/screenshots/dashboard.png) |

| Course details | Mobile |
| --- | --- |
| ![Course details](docs/screenshots/course-details.png) | ![Mobile home](docs/screenshots/mobile-home.png) |

## Deployment (Vercel)

`vercel.json` is included because React Router needs a catch-all rewrite to `index.html`.

1. Push this repo to GitHub.
2. In Vercel choose **Add New → Project** and import the repo. The framework preset is detected as Vite (build `npm run build`, output `dist`).
3. Deploy.

**Live deployment:** _add your Vercel URL here after deploying._

## Notes on the demo data

- The demo student starts enrolled in four courses with some lessons completed. **Reset all data** in Settings restores this.
- On the dashboard, earlier days of the weekly chart and earlier months of the hours chart are sample values; today and the current month update from your real activity.
- Performance: routes are lazy-loaded and the charts library only loads with the dashboard. Run Lighthouse on your deployed build to measure it for yourself; no scores are claimed here.

## Future enhancements

- Real authentication and a backend for cross-device sync
- Quizzes and lesson content blocks (video, code, reading)
- Streaks, spaced-repetition review and calendar planning
- Internationalisation and a full automated test suite
