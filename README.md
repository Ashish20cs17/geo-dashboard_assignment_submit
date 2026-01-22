# Geo Data Dashboard

## Objective
Build a React-based dashboard to visualize and interact with geospatial and tabular data.

## Tech Stack
- React (Vite)
- Material UI (DataGrid)
- React Leaflet
- json-server (mock API)

## 📸 Dashboard Preview

![Geo Data Dashboard](./screenshots/Dashboard.png)

## Folder Structure
- api: API calls
- hooks: data fetching logic
- components: reusable UI components
- pages: dashboard page
- styles: CSS

## Features
- Paginated, sortable data table (5,000+ rows)
- Client-side filtering by status
- Interactive map with markers
- Table ↔ Map bi-directional synchronization
- Marker highlight on row selection and vice versa

## State Management
- Local state using React hooks
- No Redux or external state libraries

## Performance Considerations
- MUI DataGrid virtualization for large datasets
- Memoized filtering using useMemo
- Lightweight Leaflet map rendering

## Mock Data
- Data generated using a Node script (`generateData.js`)
- Stored in `db.json` and served via json-server

## How to Run
```bash
npm install
npm run server
npm run dev
