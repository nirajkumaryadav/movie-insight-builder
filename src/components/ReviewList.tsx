"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  Star,
  User,
  ChevronDown,
  ChevronUp,
  Calendar,
} from "lucide-react";
import { Review } from "@/types";

interface ReviewListProps {
  reviews: Review[];
}

export default function ReviewList({ reviews }: ReviewListProps) {
  const [showAll, setShowAll] = useState(false);
  const displayedReviews = showAll ? reviews : reviews.slice(0, 4);

  const getRatingColor = (rating?: number) => {
    if (!rating) return "bg-gray-400";
    if (rating >= 8) return "bg-green-500";
    if (rating >= 6) return "bg-yellow-500";
    if (rating >= 4) return "bg-orange-500";
    return "bg-red-500";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="w-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500">
            <MessageSquare className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Audience Reviews
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {reviews.length} reviews analyzed
            </p>
          </div>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AnimatePresence mode="popLayout">
          {displayedReviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              layout
              className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:shadow-lg transition-shadow duration-300"
            >
              {/* Review Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-blue-500 flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {review.author}
                    </h4>
                    {review.date && (
                      <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                        <Calendar className="w-3 h-3" />
                        <span>{review.date}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Rating Badge */}
                {review.rating && (
                  <div
                    className={`flex items-center gap-1 px-2 py-1 rounded-lg ${getRatingColor(review.rating)} text-white text-sm font-bold`}
                  >
                    <Star className="w-3 h-3 fill-current" />
                    <span>{review.rating}</span>
                  </div>
                )}
              </div>

              {/* Review Content */}
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-4">
                {review.content}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Show More/Less Button */}
      {reviews.length > 4 && (
        <motion.button
          onClick={() => setShowAll(!showAll)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-6 w-full py-3 flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors font-medium"
        >
          {showAll ? (
            <>
              <ChevronUp className="w-5 h-5" />
              Show Less Reviews
            </>
          ) : (
            <>
              <ChevronDown className="w-5 h-5" />
              Show All {reviews.length} Reviews
            </>
          )}
        </motion.button>
      )}
    </motion.div>
  );
}
