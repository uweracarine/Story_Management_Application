# 📚 Story Management Application

A React-based CRUD application with authentication, built with React Query and Context API.

## Features

✅ **User Authentication** - Login/logout with token management  
✅ **Story Management** - Create, Read, Update, Delete stories  
✅ **React Query** - Efficient server state management  
✅ **Context API** - Global authentication state  
✅ **Mock Data** - Development mode with sample stories  
✅ **Beautiful UI** - Responsive design with background images  

## Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **State Management**: React Query + Context API
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Styling**: CSS-in-JS (inline styles)

## Project Structure

```
src/
├── context/          # Authentication context
├── pages/            # Page components (Login, StoryList, etc.)
├── services/         # API services and mock data
├── components/       # Reusable components (Navbar)
├── config/           # Configuration files
├── App.jsx           # Main App component
├── main.jsx          # Entry point
└── index.css         # Global styles
```

## Getting Started

### Prerequisites

- Node.js (v14+)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Usage

1. **Visit Login Page**: Navigate to `/login`
2. **Create Stories**: Go to `/add-story` to create new stories
3. **View Stories**: Browse all stories on the home page
4. **Edit/Delete**: Manage your stories from the story list

## API Endpoints

The application uses mock data in development mode. In production, it connects to:
- `POST /login` - User authentication
- `GET /stories` - Fetch all stories
- `GET /stories/:id` - Fetch single story
- `POST /stories` - Create new story
- `PUT /stories/:id` - Update story
- `DELETE /stories/:id` - Delete story

## Authentication

- Stores access token in localStorage
- Persists user session across browser refreshes
- Automatic logout functionality
- Protected routes ready for implementation

## Features Implemented

### Chapter 1: Creating Stories with React Query
- ✅ useMutation for POST requests
- ✅ Form state management
- ✅ Automatic list refresh after creation
- ✅ Loading and error states

### Part 1-3: Authentication Integration
- ✅ AuthContext for global state
- ✅ Login page with form handling
- ✅ Token storage in localStorage
- ✅ Navbar with auth status
- ✅ Logout functionality

## Development

### Using Mock Data
Mock data is enabled by default for development. To switch to real API:

Edit `src/services/storyService.js`:
```javascript
const USE_MOCK_DATA = false;  // Set to false for real API
```

### Adding Features

1. Create new page component in `src/pages/`
2. Add route in `src/App.jsx`
3. Use hooks (useQuery, useMutation) for data
4. Add to navbar navigation

## Notes

- ⚠️ Backend API URL may be unavailable; mock data is used as fallback
- 🎨 Beautiful background images from Unsplash
- 📱 Fully responsive design
- ♿ Accessibility considerations included

## Author

Created as part of React Query and Authentication learning course.

## License

Open source - feel free to use and modify
