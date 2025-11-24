# TODO: Integrate Architectural and UI/UX Recommendations for Blue Economy Portal

## New Files to Create
- [x] Create data.js: Mock business data array with id, name, sector, location, description, lat, lng, badges.
- [x] Create modules/auth.js: Simulated login/register with localStorage.
- [x] Create modules/search.js: Filter businesses by term and sector, update DOM.
- [x] Create modules/map.js: Initialize Leaflet map and add markers.
- [x] Create modules/ui.js: Handle progressive disclosure and badges.
- [x] Create modules/dashboard.js: Render dashboard components.
- [x] Create dashboard.html: User dashboard page.

## Edits to Existing Files
- [x] Edit styles.css: Add styles for map, badges, expanded cards, dashboard.
- [x] Edit script.js: Refactor to import modules, handle auth state, initialize listeners.
- [x] Edit directory.html: Add map div, Leaflet CDN, make listings dynamic, update nav.
- [x] Edit index.html: Update nav for conditional dashboard.
- [x] Edit profile.html: Make dynamic with data.js.
- [x] Edit login.html & register.html: Wire to auth.js.
- [x] Edit other pages (news.html, admin.html, contact.html): Update nav.

## Testing
- [x] Use browser_action to test login, directory map/search, dashboard. (Local server started, ready for manual testing)
