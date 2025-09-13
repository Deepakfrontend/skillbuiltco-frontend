# Skillbuiltco React Frontend

A minimalist learning video platform built with React, featuring a black and white design inspired by Udemy's layout.

## Features

- **Homepage** with hero section and categories grid
- **Category pages** showing videos in each category
- **Video player** with YouTube embedding and suggested videos
- **Admin panel** with login and video upload functionality
- **About and Contact pages** with contact form
- **Responsive design** for mobile and desktop
- **Minimalist black and white styling**

## Project Structure

```
skillbuiltco-react/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Navbar.css
│   │   ├── Footer.js
│   │   ├── Footer.css
│   │   ├── CategoryCard.js
│   │   ├── CategoryCard.css
│   │   ├── VideoCard.js
│   │   └── VideoCard.css
│   ├── pages/
│   │   ├── HomePage.js
│   │   ├── HomePage.css
│   │   ├── CategoryPage.js
│   │   ├── CategoryPage.css
│   │   ├── VideoPage.js
│   │   ├── VideoPage.css
│   │   ├── AdminPanel.js
│   │   ├── AdminPanel.css
│   │   ├── AboutPage.js
│   │   ├── AboutPage.css
│   │   ├── ContactPage.js
│   │   └── ContactPage.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   ├── index.css
│   └── data.js
└── package.json
```

## Dependencies

The project uses the following main dependencies:

- **React** (^18.2.0) - Frontend framework
- **React DOM** (^18.2.0) - React DOM rendering
- **React Router DOM** (^6.3.0) - Client-side routing
- **React Scripts** (5.0.1) - Build tools and dev server

## Prerequisites

Before running this project, make sure you have:

- **Node.js** (version 14 or higher)
- **npm** (comes with Node.js)

## Installation & Setup

1. **Navigate to the project directory:**
   ```bash
   cd skillbuiltco-react
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser and visit:**
   ```
   http://localhost:3000
   ```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Removes the single build dependency (irreversible)

## Admin Access

To access the admin panel:

1. Go to `/admin` route or click "Admin Login" in navigation
2. Use these credentials:
   - **Username:** admin
   - **Password:** admin123

## Features Overview

### Navigation
- Clean navigation bar with Home, Categories, and Admin Login links
- Fixed position navigation with responsive design

### Homepage
- Hero section with call-to-action
- Categories grid displaying all available learning categories
- Each category shows icon, title, and description

### Category Pages
- Shows all videos within a selected category
- Video cards with thumbnails, titles, and descriptions
- Click any video to go to the video player page

### Video Player
- YouTube video embedding with 16:9 aspect ratio
- Video title and description display
- Suggested videos from the same category

### Admin Panel
- Secure login system (demo credentials provided)
- Upload form for adding new videos
- Category selection dropdown
- Form validation and success messages

### Contact & About
- Contact form with name, email, and message fields
- About page with company information
- Form submission handling (demo alerts)

## Styling

The design follows a minimalist black and white theme:
- Clean typography using system fonts
- Hover effects and smooth transitions
- Responsive grid layouts
- Card-based design for videos and categories
- Mobile-first responsive approach

## Data Structure

Categories and videos are stored in `src/data.js`:

### Categories
- Web Development
- Mobile Development
- UI/UX Design
- DevOps

### Sample Videos
Each video includes:
- Unique ID
- Title and description
- Category assignment
- YouTube video ID
- Thumbnail URL

## Customization

### Adding New Categories
Edit `src/data.js` and add new category objects to the `categories` array.

### Adding New Videos
Edit `src/data.js` and add new video objects to the `videos` array.

### Styling Changes
Component-specific styles are in individual CSS files. Global styles are in `src/index.css` and `src/App.css`.

### Routing
Add new routes in `src/App.js` using React Router.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Production Build

To create a production build:

```bash
npm run build
```

This creates a `build` folder with optimized files ready for deployment.

## Deployment

The built app can be deployed to:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

## Future Enhancements

- Backend integration for dynamic content
- User authentication system
- Video search functionality
- Progress tracking
- User profiles and playlists
- Video comments and ratings

## Troubleshooting

### Common Issues

1. **Port 3000 already in use:**
   ```bash
   npm start -- --port 3001
   ```

2. **Dependencies not installing:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Videos not loading:**
   - Check YouTube video IDs in `src/data.js`
   - Ensure internet connection for YouTube embeds

## Support

For questions or issues, please contact through the contact form in the application or review the code structure.

---

**Built with React ⚛️ | Designed for Learning 📚**
