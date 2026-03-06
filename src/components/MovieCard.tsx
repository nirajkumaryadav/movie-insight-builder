"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Calendar, Clock, Users, Award, Globe } from "lucide-react";
import { MovieDetails } from "@/types";

interface MovieCardProps {
  movie: MovieDetails;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const posterUrl =
    movie.Poster !== "N/A" ? movie.Poster : "/placeholder-poster.jpg";
  const genres = movie.Genre?.split(", ") || [];
  const cast = movie.Actors?.split(", ") || [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden"
    >
      <div className="flex flex-col lg:flex-row">
        {/* Poster Section */}
        <div className="relative lg:w-1/3 aspect-[2/3] lg:aspect-auto min-h-[300px] lg:min-h-[500px]">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 lg:hidden" />
          <Image
            src={posterUrl}
            alt={`${movie.Title} poster`}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 33vw"
            priority
          />
          {/* Rating Badge - Mobile */}
          <div className="absolute bottom-4 left-4 z-20 lg:hidden">
            <div className="flex items-center gap-1 bg-yellow-500 text-black px-3 py-1.5 rounded-full font-bold">
              <Star className="w-4 h-4 fill-current" />
              <span>{movie.imdbRating}</span>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="flex-1 p-6 lg:p-8">
          {/* Header */}
          <div className="mb-6">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2"
            >
              {movie.Title}
            </motion.h2>

            {/* Meta info row */}
            <div className="flex flex-wrap items-center gap-4 text-gray-600 dark:text-gray-400 text-sm">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{movie.Year}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{movie.Runtime}</span>
              </div>
              {movie.Rated !== "N/A" && (
                <span className="px-2 py-0.5 bg-gray-200 dark:bg-gray-700 rounded text-xs font-medium">
                  {movie.Rated}
                </span>
              )}
            </div>
          </div>

          {/* Rating - Desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="hidden lg:flex items-center gap-4 mb-6"
          >
            <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-amber-500 text-black px-4 py-2 rounded-xl">
              <Star className="w-6 h-6 fill-current" />
              <span className="text-2xl font-bold">{movie.imdbRating}</span>
              <span className="text-sm opacity-75">/10</span>
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              <span className="font-medium">{movie.imdbVotes}</span> votes
            </div>
          </motion.div>

          {/* Genres */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-2 mb-6"
          >
            {genres.map((genre, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium"
              >
                {genre}
              </span>
            ))}
          </motion.div>

          {/* Plot */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-6"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Plot
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              {movie.Plot}
            </p>
          </motion.div>

          {/* Cast */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mb-6"
          >
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-5 h-5 text-gray-500" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Cast
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {cast.map((actor, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-sm"
                >
                  {actor}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="grid grid-cols-2 gap-4 text-sm"
          >
            {movie.Director !== "N/A" && (
              <div>
                <span className="text-gray-500 dark:text-gray-400">
                  Director
                </span>
                <p className="font-medium text-gray-900 dark:text-white">
                  {movie.Director}
                </p>
              </div>
            )}
            {movie.Language !== "N/A" && (
              <div className="flex items-start gap-2">
                <Globe className="w-4 h-4 text-gray-400 mt-0.5" />
                <div>
                  <span className="text-gray-500 dark:text-gray-400">
                    Language
                  </span>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {movie.Language}
                  </p>
                </div>
              </div>
            )}
            {movie.Awards !== "N/A" && (
              <div className="col-span-2 flex items-start gap-2">
                <Award className="w-4 h-4 text-yellow-500 mt-0.5" />
                <div>
                  <span className="text-gray-500 dark:text-gray-400">
                    Awards
                  </span>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {movie.Awards}
                  </p>
                </div>
              </div>
            )}
          </motion.div>

          {/* Ratings from different sources */}
          {movie.Ratings && movie.Ratings.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700"
            >
              <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3">
                Ratings
              </h4>
              <div className="flex flex-wrap gap-4">
                {movie.Ratings.map((rating, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-xl"
                  >
                    <span className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      {rating.Source}
                    </span>
                    <span className="font-bold text-gray-900 dark:text-white">
                      {rating.Value}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
