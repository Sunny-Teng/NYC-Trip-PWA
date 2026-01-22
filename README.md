# NYC Trip PWA

A Progressive Web App for tracking your NYC trip (Jan 30 - Feb 9, 2026).

## Features

- ✈️ **Flights**: Track your EVA Air flights from Taipei to NYC and back
- 🏨 **Hotel**: Quick access to hotel details and map
- 📍 **Itinerary**: 10-day detailed itinerary with drag-and-drop reordering
- 💫 **Wishlist**: Track must-do items and experiences

## How to Test Locally

### Method 1: Python Server (Recommended)
```bash
cd "/Users/sunny/Library/Mobile Documents/iCloud~md~obsidian/Documents/Pathfinder/10 - Projects/NYC-Trip-PWA"
python3 serve.py
```
Then open: http://localhost:8000

### Method 2: VS Code Live Server
1. Open the folder in VS Code
2. Install "Live Server" extension
3. Right-click on `index.html`
4. Select "Open with Live Server"

### Method 3: Node.js http-server
```bash
# Install globally (one time)
npm install -g http-server

# Run server
cd "/Users/sunny/Library/Mobile Documents/iCloud~md~obsidian/Documents/Pathfinder/10 - Projects/NYC-Trip-PWA"
http-server -p 8080
```

## Deploy to Vercel

### Prerequisites
1. Push code to GitHub
2. Have a Vercel account

### Steps
1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Vercel will auto-detect it as a static site
5. Click "Deploy"
6. Your app will be live at `https://your-project.vercel.app`

### Alternative: Deploy via CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd "/Users/sunny/Library/Mobile Documents/iCloud~md~obsidian/Documents/Pathfinder/10 - Projects/NYC-Trip-PWA"
vercel

# Follow the prompts
```

## Trip Details

- **Dates**: January 30 - February 9, 2026
- **From**: Taipei (TPE)
- **To**: New York City (JFK)
- **Hotel**: The Jane Hotel, Greenwich Village
- **Duration**: 10 days / 9 nights

## Customization

Edit `data.js` to update:
- Flight details
- Hotel information
- Daily itinerary
- Wishlist items

## Features

- ✅ Works offline (Service Worker)
- ✅ Installable as app (PWA)
- ✅ Mobile-responsive
- ✅ Drag & drop itinerary reordering
- ✅ Check off completed items
- ✅ Local storage persistence