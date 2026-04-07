# Social Media Search Dashboard

A React + TypeScript dashboard for searching, filtering, and managing social media posts with video analytics. Features full-stack integration with Express backend and MongoDB support.

## Features

- 🔍 **Advanced Search** - Search by hashtags, keywords, or reel intent
- 🎬 **Video Management** - Upload and manage video posts with auto-analysis
- 📊 **Analytics** - Track reach, views, and engagement metrics
- 🌍 **Regional Filtering** - Filter content by region (East, West, North, South)
- 📱 **Multi-Platform** - Support for Instagram, Facebook, X, TikTok, Reddit
- 💾 **Database Integration** - MongoDB backend with fallback to in-memory storage
- 🎯 **Smart Filtering** - Filter by platform, date, sentiment, and more

## Tech Stack

### Frontend
- React 18 + TypeScript
- Vite (build tool)
- CSS3 (responsive design)

### Backend
- Express.js
- MongoDB (with in-memory fallback)
- CORS enabled
- dotenv for environment configuration

## Getting Started

### Prerequisites
- Node.js 18+ 
- Git (for version control)
- MongoDB (optional - uses in-memory fallback if not available)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/social-media-search-dashboard.git
cd "social-media-search-dashboard"
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment (optional - for MongoDB):
```bash
cp .env.example .env
# Edit .env and add your MongoDB URI
```

### Running the Application

**Terminal 1 - Start the backend API server:**
```bash
npm run server
```
The API server runs on `http://localhost:4000`

**Terminal 2 - Start the frontend development server:**
```bash
npm run dev
```
The frontend runs on `http://localhost:4176` (or next available port)

### Building for Production

```bash
npm run build
```

## Project Structure

```
.
├── src/
│   ├── App.tsx              # Main React component
│   ├── App.css              # Styles
│   ├── index.css            # Global styles
│   ├── main.tsx             # Entry point
│   └── vite-env.d.ts        # Vite type definitions
├── server/
│   └── index.js             # Express backend server
├── public/
│   └── vite.svg
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite configuration
└── .env.example             # Environment variables template
```

## API Endpoints

### GET `/api/posts`
Retrieve filtered posts from the database.

**Query Parameters:**
- `region` - Filter by region (All, East, West, North, South)
- `platform` - Filter by platform (All, Instagram, Facebook, X, TikTok, Reddit)
- `date` - Filter by date (format: YYYY-MM-DD)
- `q` - Search query (hashtags or keywords)

**Example:**
```bash
curl http://localhost:4000/api/posts?region=East&platform=Instagram&q=%23localnews
```

### POST `/api/posts`
Add a new social media post.

**Request Body:**
```json
{
  "author": "Author Name",
  "region": "East",
  "platform": "Instagram",
  "text": "Post content",
  "hashtags": ["#tag1", "#tag2"],
  "reason": "Why this was posted",
  "reelDescription": "Description of the video",
  "reach": 15000,
  "views": 8000,
  "engagement": 500
}
```

## Seeded Data

The application comes with 20 pre-seeded social media posts covering different regions, platforms, and sentiment types:
- 5 posts per region (East, West, North, South)
- Multiple platforms (Instagram, Facebook, X, TikTok)
- Sentiment analysis (Positive, Neutral, Negative)
- Realistic engagement metrics

## Environment Variables

Create a `.env` file in the root directory:

```
MONGODB_URI=mongodb://127.0.0.1:27017
DB_NAME=social_media_dashboard
PORT=4000
```

If `MONGODB_URI` is not set, the app falls back to in-memory storage with seeded data.

## Available Scripts

- `npm run dev` - Start frontend dev server
- `npm run server` - Start backend API server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Features in Detail

### Search & Filtering
- Search by hashtags using `#hashtag` syntax
- Text search across post content, authors, and descriptions
- Multi-filter support (region, platform, date)
- Chronological sorting (newest/oldest first)

### Video Analysis
- Auto-detect platform from video file/URL
- Extract hashtags from filenames
- Generate mock engagement metrics
- Store video metadata and links

### Analytics
- Real-time metrics: Reach, Views, Engagement
- Sentiment tracking (Positive, Neutral, Negative)
- Regional distribution
- Platform breakdown

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

## License

This project is open source and available under the MIT License.

## Contact

For questions or feedback, please open an issue on GitHub.
