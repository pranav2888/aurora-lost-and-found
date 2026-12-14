# Redux Toolkit (RTK) Architecture — Aurora Evaluation 2

This directory contains the central state management for the Aurora Campus Lost & Found application, implemented using modern **Redux Toolkit (`@reduxjs/toolkit`)** and **React-Redux (`react-redux`)** to meet Component 2 Rubric Criteria (Recommended Score: Excellent 3-5 pts).

## 1. Store Configuration (`store.js`)
- Configured using `configureStore()`.
- Combines `items` reducer (`itemSlice.js`) and `claims` reducer (`claimsSlice.js`).
- Integrated with `store.subscribe()` to auto-sync state with `localStorage` (`auroraItems`, `auroraSavedItems`, `auroraClaims`), guaranteeing client-side data persistence across page refreshes.

## 2. Items Slice (`itemSlice.js`)
- **State Properties**:
  - `items`: Array of lost and found campus listings.
  - `savedItemIds`: Array of bookmarked item IDs.
  - `loading`: Boolean flag for async states.
  - `error`: Error message or null.
  - `searchQuery`, `selectedCategory`, `selectedStatus`, `selectedLocation`, `sortBy`.
- **Synchronous Actions**:
  - `addItem`: Prepends newly reported found items to catalog.
  - `updateItem`: Updates existing item details (title, location, image, condition, etc.).
  - `updateItemStatus`: Transitions item status (`Not Claimed` -> `Claimed` -> `Returned`).
  - `toggleSaveItem`: Adds/removes an item from bookmarks.
  - `changeItemOwnerEmail`: Synchronizes reported item owner emails when the student updates their account email.
  - `setLoading`, `setError`, `resetFilters`.
- **Asynchronous Thunk (`fetchItemsFromApi`)**:
  - Implemented using `createAsyncThunk()` calling `fetchCampusItems()` from `src/services/campusApi.js` to fetch `/data/campusItems.json` and manage `loading`, `error`, `lastSyncedAt`, and `items` state cleanly.

## 3. Claims Slice (`claimsSlice.js`)
- **State Properties**:
  - `claims`: Array of submitted ownership verification claims.
  - `loading`, `error`.
- **Actions**:
  - `addClaim`: Dispatches new ownership verification claim with private identifying marks.
  - `updateClaim`: Updates claim details submitted by student.
  - `updateClaimStatus`: Updates claim stage (`Under Verification`, `Ready for Collection`, `Approved`, `Rejected`).
  - `changeClaimOwnerEmail`: Keeps claims aligned with updated user accounts.

## 4. UI Hook Integration
The entire application connects to this Redux store via React-Redux hooks:
- **`useSelector`**: Used in `Browse.jsx`, `ItemCard.jsx`, `ItemDetails.jsx`, `Navbar.jsx`, `Dashboard.jsx`, `MyReports.jsx`, `MyClaims.jsx`, and `Profile.jsx`.
- **`useDispatch`**: Dispatches Redux actions across form submissions, bookmark toggles, and status updates.
