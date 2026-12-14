# Aurora — Campus Lost & Found Platform

**Subject**: Front End Engineering-II (`25CSE0203`) — Project Evaluation-III  
**Team**: Pranav Magon, Kritika, Rhythm Dhamija (2nd Year CSE AI/ML)

Aurora is a React 18 campus lost-and-found web application built for students and campus staff to report found belongings, search items using live filters, and verify ownership before handoff at the Admin Block Help Desk.

---

## Key Features & Syllabus Rubric Alignment

### 1. UI Design, Responsive Styling & Core JavaScript (8 Marks)
- Semantic HTML5 structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
- Responsive CSS3 layout built with Flexbox, CSS Grid, and mobile breakpoints (`320px` – `1440px`).
- Light and Dark theme support persisted in `localStorage`.
- ES6+ modules, arrow functions, destructuring, spread/rest, `Promise`, `async/await`, and `AbortController`.

### 2. React Architecture, Components, Routing & State Management (10 Marks)
- **React Router v6**: Nested `<MainLayout />` with `<Outlet />`, `ProtectedRoute` with return-URL state (`location.state?.from`), dynamic params (`/item/:id`, `/claim/:id`, `/edit-report/:id`, `/edit-claim/:claimId`), `useSearchParams` query sync, breadcrumbs, scroll restoration, and 404 fallback.
- **Hooks**: `useState`, `useEffect`, `useRef` (file picker & search focus), `useMemo`, and `useCallback`.
- **Context API (`src/context/`)**: `UserContext`, `ThemeContext`, `ToastContext`, `FilterContext`, and `AppDataContext`.
- **Redux Toolkit (`src/redux/`)**: `store.js`, `itemSlice.js`, `claimsSlice.js` with `localStorage` persistence.
- **Controlled Forms**: Real-time field validation, inline errors, password visibility toggle, password strength indicator, date constraints, and drag-and-drop image upload (`ImageUpload.jsx`).

### 3. REST API Integration & Asynchronous Workflows (5 Marks)
- Dedicated API layer in `src/services/campusApi.js` using native `fetch` + `async/await`:
  - `fetchCampusItems()`: Fetches campus catalog JSON (`/data/campusItems.json`) via Redux Toolkit `createAsyncThunk` (`fetchItemsFromApi`) with **Loading**, **Error + Retry**, **Empty**, and **Success** states in `Browse.jsx`.
  - `fetchHelpDeskWeather()`: Integrates the public Open-Meteo REST API in `CampusDeskStatus.jsx` on the Dashboard with loading spinner, error retry, empty fallback, and refresh controls.

### 4. Testing, Code Quality, GitHub Practices & Deployment (7 Marks)
- **Automated Tests (Jest + React Testing Library)**:
  - `src/services/campusApi.test.js` (REST API success/error/empty handling)
  - `src/redux/itemSlice.test.js` (Redux reducers & async thunk states)
  - `src/components/CampusDeskStatus.test.jsx` (Async UI loading, error+retry, empty, success states)
  - `src/components/ItemCard.test.jsx` (Component rendering & bookmark toggle)
  - `src/pages/Login.test.jsx` (Controlled form validation & password visibility toggle)
- **Production Optimizations**:
  - Route-based lazy loading & code splitting via `React.lazy()` and `<Suspense fallback={<PageLoader />}>` in `src/App.jsx`.
  - Component & calculation memoization via `React.memo`, `useMemo`, and `useCallback`.
- **Deployment Ready**:
  - Includes `vercel.json` and `public/_redirects` for single-page application routing on Vercel or Netlify.

---

## Commands

```bash
# Install dependencies
npm install

# Run development server (http://localhost:3000)
npm start

# Run Jest + React Testing Library test suite
npm test

# Create code-split production build
npm run build
```

---

## Demo Account
- **Email**: `pranav@aurora.com`
- **Password**: `password123`
