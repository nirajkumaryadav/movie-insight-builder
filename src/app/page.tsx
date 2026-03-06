"use client";

import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Film, Sparkles, Github } from "lucide-react";
import {
  SearchInput,
  MovieCard,
  SentimentDisplay,
  ReviewList,
  LoadingSkeleton,
  ErrorDisplay,
} from "@/components";
import { MovieDetails, Review, SentimentAnalysis } from "@/types";

interface AppState {
  isLoading: boolean;
  error: string | null;
  movie: MovieDetails | null;
  reviews: Review[];
  sentiment: SentimentAnalysis | null;
}

export default function Home() {
  const [state, setState] = useState<AppState>({
    isLoading: false,
    error: null,
    movie: null,
    reviews: [],
    sentiment: null,
  });

  const [lastSearchedId, setLastSearchedId] = useState<string>("");

  const handleSearch = useCallback(async (imdbId: string) => {
    setState({
      isLoading: true,
      error: null,
      movie: null,
      reviews: [],
      sentiment: null,
    });
    setLastSearchedId(imdbId);

    try {
      // Step 1: Fetch movie details
      const movieResponse = await fetch(`/api/movie?id=${imdbId}`);
      const movieData = await movieResponse.json();

      if (!movieData.success) {
        throw new Error(movieData.error || "Failed to fetch movie details");
      }

      const movie: MovieDetails = movieData.data;

      // Step 2: Fetch reviews
      const reviewsResponse = await fetch(
        `/api/reviews?id=${imdbId}&title=${encodeURIComponent(movie.Title)}&rating=${movie.imdbRating}`,
      );
      const reviewsData = await reviewsResponse.json();

      if (!reviewsData.success) {
        throw new Error(reviewsData.error || "Failed to fetch reviews");
      }

      const reviews: Review[] = reviewsData.data;

      // Step 3: Analyze sentiment
      const analyzeResponse = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          reviews,
          movieTitle: movie.Title,
        }),
      });
      const analyzeData = await analyzeResponse.json();

      if (!analyzeData.success) {
        throw new Error(analyzeData.error || "Failed to analyze sentiment");
      }

      const sentiment: SentimentAnalysis = analyzeData.data;

      // Update state with all data
      setState({
        isLoading: false,
        error: null,
        movie,
        reviews,
        sentiment,
      });
    } catch (error) {
      setState({
        isLoading: false,
        error:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred",
        movie: null,
        reviews: [],
        sentiment: null,
      });
    }
  }, []);

  const handleRetry = () => {
    if (lastSearchedId) {
      handleSearch(lastSearchedId);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50/30 to-blue-50/30 dark:from-gray-950 dark:via-purple-950/20 dark:to-blue-950/20">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-purple-400/10 to-blue-400/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="py-8 px-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-6xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="p-3 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg shadow-purple-500/25">
                <Film className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Movie Insight Builder
              </h1>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
              Enter an IMDb movie ID to discover detailed insights, audience
              sentiment analysis, and reviews powered by artificial
              intelligence.
            </p>
          </motion.div>
        </header>

        {/* Search Section */}
        <section className="px-4 pb-8">
          <SearchInput onSearch={handleSearch} isLoading={state.isLoading} />
        </section>

        {/* Results Section */}
        <section className="px-4 pb-16">
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              {/* Loading State */}
              {state.isLoading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <LoadingSkeleton />
                </motion.div>
              )}

              {/* Error State */}
              {state.error && !state.isLoading && (
                <motion.div
                  key="error"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <ErrorDisplay message={state.error} onRetry={handleRetry} />
                </motion.div>
              )}

              {/* Results */}
              {state.movie && !state.isLoading && !state.error && (
                <motion.div
                  key="results"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  {/* Movie Details */}
                  <MovieCard movie={state.movie} />

                  {/* Sentiment Analysis */}
                  {state.sentiment && (
                    <SentimentDisplay analysis={state.sentiment} />
                  )}

                  {/* Reviews */}
                  {state.reviews.length > 0 && (
                    <ReviewList reviews={state.reviews} />
                  )}
                </motion.div>
              )}

              {/* Empty State */}
              {!state.movie && !state.isLoading && !state.error && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="text-center py-16"
                >
                  <motion.div
                    animate={{
                      y: [0, -10, 0],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      repeatType: "reverse",
                    }}
                    className="inline-block mb-6"
                  >
                    <div className="p-6 rounded-3xl bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30">
                      <Sparkles className="w-16 h-16 text-purple-500" />
                    </div>
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Ready to explore?
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
                    Enter an IMDb movie ID above to get started. You can find
                    IMDb IDs in the URL of any movie page on IMDb (e.g.,{" "}
                    <code className="text-purple-600 dark:text-purple-400">
                      tt0133093
                    </code>{" "}
                    for The Matrix).
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 border-t border-gray-200 dark:border-gray-800">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Built with Next.js, Tailwind CSS, and AI-powered insights
            </p>
            <div className="flex items-center justify-center gap-4 mt-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              >
                <Github className="w-5 h-5" />
                <span className="text-sm">View on GitHub</span>
              </a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
