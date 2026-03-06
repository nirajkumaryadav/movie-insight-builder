# AI Movie Insight Builder

A modern, responsive web application that provides detailed movie insights, audience sentiment analysis, and reviews powered by artificial intelligence. Built with Next.js 14, TypeScript, and Tailwind CSS.

![Movie Insight Builder](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwind-css)

## Features

- **Movie Details**: Fetch comprehensive movie information including poster, cast, ratings, plot summary, and more
- **AI Sentiment Analysis**: Analyze audience reviews using OpenAI GPT to extract sentiment and key themes
- **Beautiful UI**: Modern, premium design with smooth animations using Framer Motion
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Dark Mode Support**: Automatic dark/light mode based on system preferences
- **Input Validation**: Robust IMDb ID validation with helpful error messages
- **Loading States**: Elegant skeleton loading animations
- **Quick Search**: Pre-defined popular movies for quick testing

## Tech Stack

### Frontend

- **Next.js 14** (App Router) - React framework with server-side rendering
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS 4** - Utility-first CSS framework
- **Framer Motion** - Animation library for React
- **Lucide React** - Modern icon library

### Backend

- **Next.js API Routes** - Serverless API endpoints
- **OMDB API** - Movie database for film details
- **OpenAI GPT** - AI-powered sentiment analysis (with fallback)

### Testing

- **Jest** - JavaScript testing framework
- **React Testing Library** - Testing utilities for React components

## Prerequisites

- Node.js 18+
- npm, yarn, or pnpm
- OMDB API Key (free at [omdbapi.com](https://www.omdbapi.com/apikey.aspx))
- OpenAI API Key (optional, for AI-powered analysis)

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd movie-insight-builder
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Set up environment variables

Create a `.env.local` file in the root directory:

```env
# Required: OMDB API Key (get free key at https://www.omdbapi.com/apikey.aspx)
OMDB_API_KEY=your_omdb_api_key_here

# Optional: OpenAI API Key (for AI-powered sentiment analysis)
# If not provided, the app uses rule-based fallback analysis
OPENAI_API_KEY=your_openai_api_key_here
```

### 4. Run the development server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
movie-insight-builder/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── movie/          # Movie details API
│   │   │   ├── reviews/        # Reviews API
│   │   │   └── analyze/        # Sentiment analysis API
│   │   ├── globals.css         # Global styles
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Home page
│   ├── components/
│   │   ├── SearchInput.tsx     # IMDb ID input form
│   │   ├── MovieCard.tsx       # Movie details display
│   │   ├── SentimentDisplay.tsx # AI analysis results
│   │   ├── ReviewList.tsx      # Reviews grid
│   │   ├── LoadingSkeleton.tsx # Loading states
│   │   └── ErrorDisplay.tsx    # Error handling
│   ├── types/
│   │   └── movie.ts            # TypeScript interfaces
│   └── __tests__/              # Unit tests
├── public/                      # Static assets
├── jest.config.ts              # Jest configuration
├── jest.setup.ts               # Test setup
├── tailwind.config.ts          # Tailwind configuration
└── next.config.ts              # Next.js configuration
```

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 🔧 API Endpoints

### GET `/api/movie?id={imdbId}`

Fetches movie details from OMDB API.

**Parameters:**

- `id` (required): IMDb ID (e.g., `tt0133093`)

### GET `/api/reviews?id={imdbId}&title={title}&rating={rating}`

Retrieves movie reviews.

**Parameters:**

- `id` (required): IMDb ID
- `title` (optional): Movie title for contextual reviews
- `rating` (optional): IMDb rating for review distribution

### POST `/api/analyze`

Analyzes sentiment from reviews using AI.

**Body:**

```json
{
  "reviews": [{ "author": "...", "content": "...", "rating": 8 }],
  "movieTitle": "The Matrix"
}
```

## Design Decisions

### Why Next.js 14?

- **App Router**: Modern routing with React Server Components
- **API Routes**: Built-in serverless functions
- **Image Optimization**: Automatic image optimization
- **Performance**: Excellent Core Web Vitals out of the box

### Why Tailwind CSS?

- **Rapid Development**: Utility-first approach speeds up styling
- **Responsive Design**: Built-in responsive utilities
- **Dark Mode**: Easy dark mode implementation
- **Bundle Size**: Only ships used styles

### Why Framer Motion?

- **Declarative Animations**: Easy-to-read animation syntax
- **Gesture Support**: Built-in hover and tap animations
- **Performance**: Optimized for 60fps animations

### AI Analysis Approach

- **Primary**: OpenAI GPT-3.5-turbo for accurate sentiment analysis
- **Fallback**: Rule-based analysis when API is unavailable
- **Hybrid**: Combines rating scores with text analysis

## Assumptions

1. **IMDb IDs**: Users know how to find IMDb IDs (format: `tt` + 7-8 digits)
2. **API Availability**: OMDB API is available and responsive
3. **Review Simulation**: Since IMDb doesn't provide a public review API, reviews are contextually generated for demonstration
4. **OpenAI Optional**: App works without OpenAI using fallback analysis

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com/new)
3. Add environment variables in Vercel dashboard
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Environment Variables for Deployment

Set these in your deployment platform:

- `OMDB_API_KEY` - Your OMDB API key
- `OPENAI_API_KEY` - Your OpenAI API key (optional)
