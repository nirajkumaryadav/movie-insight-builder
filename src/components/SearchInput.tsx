"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, Loader2, Film } from "lucide-react";

interface SearchInputProps {
  onSearch: (imdbId: string) => void;
  isLoading: boolean;
}

export default function SearchInput({ onSearch, isLoading }: SearchInputProps) {
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  const validateImdbId = (id: string): boolean => {
    // IMDb IDs follow format: tt followed by 7-8 digits
    const imdbIdRegex = /^tt\d{7,8}$/;
    return imdbIdRegex.test(id);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedValue = inputValue.trim().toLowerCase();

    if (!trimmedValue) {
      setError("Please enter an IMDb ID");
      return;
    }

    if (!validateImdbId(trimmedValue)) {
      setError(
        "Invalid IMDb ID format. Expected: tt followed by 7-8 digits (e.g., tt0133093)",
      );
      return;
    }

    setError(null);
    onSearch(trimmedValue);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (error) setError(null);
  };

  // Example movies for quick search
  const exampleMovies = [
    { id: "tt0133093", name: "The Matrix" },
    { id: "tt0111161", name: "Shawshank Redemption" },
    { id: "tt0468569", name: "The Dark Knight" },
    { id: "tt1375666", name: "Inception" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl mx-auto"
    >
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity duration-300" />
          <div className="relative flex items-center bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="flex items-center justify-center pl-5">
              <Film className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              placeholder="Enter IMDb ID (e.g., tt0133093)"
              disabled={isLoading}
              className="flex-1 px-4 py-4 text-lg bg-transparent outline-none placeholder-gray-400 text-gray-900 dark:text-white disabled:opacity-50"
              aria-label="IMDb ID input"
            />
            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-6 py-3 m-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Search className="w-5 h-5" />
              )}
              <span className="hidden sm:inline">
                {isLoading ? "Analyzing..." : "Analyze"}
              </span>
            </motion.button>
          </div>
        </div>
      </form>

      {/* Error message */}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 text-red-500 text-sm text-center"
        >
          {error}
        </motion.p>
      )}

      {/* Example movies */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-4 text-center"
      >
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
          Try these popular movies:
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {exampleMovies.map((movie) => (
            <motion.button
              key={movie.id}
              type="button"
              onClick={() => {
                setInputValue(movie.id);
                setError(null);
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={isLoading}
              className="px-3 py-1.5 text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
            >
              {movie.name}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
