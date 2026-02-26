# Movie Explorer

A Next.js 14 application for searching and exploring movies using the TMDB API. Built with TypeScript, Tailwind CSS, and the App Router.

## Features

- Search movies from TMDB database
- View detailed movie information
- Add movies to favorites with personal ratings and notes
- Dark theme interface
- Responsive design

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- A TMDB API key (get one at https://www.themoviedb.org/settings/api)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd asnwering-legal
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Copy `.env.example` to `.env.local`
   - Add your TMDB API key to `.env.local`:
   ```
   TMDB_API_KEY=your_api_key_here
   ```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Hosted URL

**Live Demo:** [https://movie-explorer-isdmwu1b0-tushars-projects-dc282a08.vercel.app](https://movie-explorer-isdmwu1b0-tushars-projects-dc282a08.vercel.app)

## Technical Decisions & Tradeoffs

### API Proxy Pattern

**Decision:** All TMDB API calls are routed through Next.js API routes rather than calling TMDB directly from the client.

**Rationale:**
- **Security**: Keeps the API key secure on the server side, never exposing it to the client
- **Rate limiting**: Provides a centralized point to implement rate limiting or caching if needed
- **Error handling**: Allows consistent error handling and response formatting
- **CORS**: Eliminates CORS issues that would occur with direct client-side API calls

**Tradeoffs:**
- Adds a network hop (client → Next.js → TMDB instead of client → TMDB)
- Increases server load slightly
- However, the security benefit far outweighs the minimal performance impact

### localStorage for Favorites

**Decision:** User favorites are stored in browser localStorage instead of a database.

**Rationale:**
- **Simplicity**: No backend database infrastructure needed
- **Fast development**: Immediate persistence without setting up authentication or database
- **Zero cost**: No database hosting costs
- **Privacy**: User data stays on their device

**Tradeoffs:**
- **Not multi-device**: Favorites don't sync across devices
- **Browser-specific**: Clearing browser data loses favorites
- **No sharing**: Can't share favorites with other users
- **Storage limits**: Limited to ~5-10MB depending on browser

**When to move to a database:**
- User authentication is added
- Multi-device sync is required
- Social features (sharing favorites) are needed
- Analytics on favorite movies are desired

### No State Management Library

**Decision:** Using React's built-in useState/useEffect instead of Redux, Zustand, or other state management libraries.

**Rationale:**
- **App complexity**: The app has simple, localized state needs
- **Performance**: No need for complex state synchronization
- **Bundle size**: Avoids adding unnecessary dependencies
- **Maintainability**: Easier for new developers to understand

**State structure:**
- Search results: Local to the home page
- Favorites: Custom hook with localStorage persistence
- Modal state: Simple number state for selected movie ID

**When to add state management:**
- App grows significantly more complex
- Multiple deeply nested components need shared state
- Need for time-travel debugging or state persistence patterns
- Complex state update patterns emerge

### Component Structure

**Decision:** Separation between presentational and container components with clear responsibilities.

**Structure:**
- `SearchBar`: Controlled input component
- `MovieCard`: Presentational component for movie display
- `MovieModal`: Fetches and displays detailed movie info
- `FavoritePanel`: Manages favorite state within modal
- `FavoritesList`: Displays all favorites
- `page.tsx`: Main container managing tab state and search

**Benefits:**
- Clear separation of concerns
- Components are reusable and testable
- Easy to understand data flow
- Simple prop drilling (no prop hell due to flat structure)

## Known Limitations & Next Steps

### Current Limitations

1. **No Authentication**: All favorites are local to the browser
2. **No Search History**: Previous searches aren't saved
3. **No Advanced Filters**: Can't filter by genre, year, rating, etc.
4. **No Pagination**: Search results limited to first page from TMDB
5. **No Offline Support**: Requires internet connection to function
6. **No Tests**: No unit or integration tests implemented yet

### Planned Improvements

#### Short-term
- Add loading skeletons instead of basic text
- Implement search debouncing to reduce API calls
- Add keyboard shortcuts (ESC to close modal, etc.)
- Persist last active tab in localStorage
- Add sorting options for favorites (by rating, date added, title)

#### Medium-term
- Implement pagination for search results
- Add advanced search filters (genre, year range, rating)
- Search history with quick re-search
- Export favorites as JSON/CSV
- Add similar movie recommendations
- Implement proper error boundaries

#### Long-term
- User authentication with database backend
- Multi-device sync for favorites
- Social features (share favorites, see what friends like)
- Watchlist separate from favorites
- Integration with streaming services to show where to watch
- PWA support for offline access to favorites

### Performance Optimizations to Consider

- Implement image lazy loading optimization
- Add request caching for repeated movie detail fetches
- Debounce search input
- Virtual scrolling for large favorite lists
- Service worker for offline favorite viewing

### Accessibility Improvements Needed

- Add proper ARIA labels
- Keyboard navigation for modal and cards
- Focus management when opening/closing modal
- Screen reader announcements for search results
- High contrast mode support
