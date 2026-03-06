"use client";

import React from "react";
import { motion } from "framer-motion";

export default function LoadingSkeleton() {
  const shimmer = {
    initial: { x: "-100%" },
    animate: { x: "100%" },
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      {/* Movie Card Skeleton */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="flex flex-col lg:flex-row">
          {/* Poster Skeleton */}
          <div className="relative lg:w-1/3 aspect-[2/3] lg:aspect-auto min-h-[300px] lg:min-h-[500px] bg-gray-200 dark:bg-gray-800 overflow-hidden">
            <motion.div
              variants={shimmer}
              initial="initial"
              animate="animate"
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            />
          </div>

          {/* Content Skeleton */}
          <div className="flex-1 p-6 lg:p-8 space-y-6">
            {/* Title */}
            <div className="space-y-2">
              <div className="h-10 w-3/4 bg-gray-200 dark:bg-gray-800 rounded-lg relative overflow-hidden">
                <motion.div
                  variants={shimmer}
                  initial="initial"
                  animate="animate"
                  transition={{
                    repeat: Infinity,
                    duration: 1.5,
                    ease: "linear",
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />
              </div>
              <div className="flex gap-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-6 w-20 bg-gray-200 dark:bg-gray-800 rounded relative overflow-hidden"
                  >
                    <motion.div
                      variants={shimmer}
                      initial="initial"
                      animate="animate"
                      transition={{
                        repeat: Infinity,
                        duration: 1.5,
                        ease: "linear",
                        delay: i * 0.1,
                      }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Rating */}
            <div className="h-12 w-32 bg-gray-200 dark:bg-gray-800 rounded-xl relative overflow-hidden">
              <motion.div
                variants={shimmer}
                initial="initial"
                animate="animate"
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
            </div>

            {/* Genres */}
            <div className="flex gap-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-8 w-24 bg-gray-200 dark:bg-gray-800 rounded-full relative overflow-hidden"
                >
                  <motion.div
                    variants={shimmer}
                    initial="initial"
                    animate="animate"
                    transition={{
                      repeat: Infinity,
                      duration: 1.5,
                      ease: "linear",
                      delay: i * 0.1,
                    }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />
                </div>
              ))}
            </div>

            {/* Plot */}
            <div className="space-y-2">
              <div className="h-6 w-20 bg-gray-200 dark:bg-gray-800 rounded relative overflow-hidden">
                <motion.div
                  variants={shimmer}
                  initial="initial"
                  animate="animate"
                  transition={{
                    repeat: Infinity,
                    duration: 1.5,
                    ease: "linear",
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />
              </div>
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`h-4 ${i === 3 ? "w-2/3" : "w-full"} bg-gray-200 dark:bg-gray-800 rounded relative overflow-hidden`}
                >
                  <motion.div
                    variants={shimmer}
                    initial="initial"
                    animate="animate"
                    transition={{
                      repeat: Infinity,
                      duration: 1.5,
                      ease: "linear",
                      delay: i * 0.1,
                    }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />
                </div>
              ))}
            </div>

            {/* Cast */}
            <div className="space-y-3">
              <div className="h-6 w-16 bg-gray-200 dark:bg-gray-800 rounded relative overflow-hidden">
                <motion.div
                  variants={shimmer}
                  initial="initial"
                  animate="animate"
                  transition={{
                    repeat: Infinity,
                    duration: 1.5,
                    ease: "linear",
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-8 w-28 bg-gray-200 dark:bg-gray-800 rounded-lg relative overflow-hidden"
                  >
                    <motion.div
                      variants={shimmer}
                      initial="initial"
                      animate="animate"
                      transition={{
                        repeat: Infinity,
                        duration: 1.5,
                        ease: "linear",
                        delay: i * 0.1,
                      }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Sentiment Analysis Skeleton */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="space-y-6"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-200 dark:bg-gray-800 rounded-xl relative overflow-hidden">
            <motion.div
              variants={shimmer}
              initial="initial"
              animate="animate"
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            />
          </div>
          <div className="h-8 w-48 bg-gray-200 dark:bg-gray-800 rounded relative overflow-hidden">
            <motion.div
              variants={shimmer}
              initial="initial"
              animate="animate"
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="h-48 bg-gray-200 dark:bg-gray-800 rounded-2xl relative overflow-hidden">
            <motion.div
              variants={shimmer}
              initial="initial"
              animate="animate"
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            />
          </div>
          <div className="lg:col-span-2 h-48 bg-gray-200 dark:bg-gray-800 rounded-2xl relative overflow-hidden">
            <motion.div
              variants={shimmer}
              initial="initial"
              animate="animate"
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            />
          </div>
        </div>
      </motion.div>

      {/* Reviews Skeleton */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="space-y-6"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-200 dark:bg-gray-800 rounded-xl relative overflow-hidden">
            <motion.div
              variants={shimmer}
              initial="initial"
              animate="animate"
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            />
          </div>
          <div className="h-8 w-40 bg-gray-200 dark:bg-gray-800 rounded relative overflow-hidden">
            <motion.div
              variants={shimmer}
              initial="initial"
              animate="animate"
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-40 bg-gray-200 dark:bg-gray-800 rounded-xl relative overflow-hidden"
            >
              <motion.div
                variants={shimmer}
                initial="initial"
                animate="animate"
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  ease: "linear",
                  delay: i * 0.1,
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
