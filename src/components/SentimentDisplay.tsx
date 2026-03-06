"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Smile,
  Meh,
  Frown,
  TrendingUp,
  Sparkles,
  BarChart3,
} from "lucide-react";
import { SentimentAnalysis } from "@/types";

interface SentimentDisplayProps {
  analysis: SentimentAnalysis;
}

const sentimentConfig = {
  positive: {
    icon: Smile,
    color: "text-green-500",
    bgColor: "bg-green-50 dark:bg-green-900/20",
    borderColor: "border-green-200 dark:border-green-800",
    gradientFrom: "from-green-400",
    gradientTo: "to-emerald-500",
    label: "Positive",
    description: "Audiences love this movie!",
  },
  mixed: {
    icon: Meh,
    color: "text-yellow-500",
    bgColor: "bg-yellow-50 dark:bg-yellow-900/20",
    borderColor: "border-yellow-200 dark:border-yellow-800",
    gradientFrom: "from-yellow-400",
    gradientTo: "to-amber-500",
    label: "Mixed",
    description: "Opinions are divided on this one",
  },
  negative: {
    icon: Frown,
    color: "text-red-500",
    bgColor: "bg-red-50 dark:bg-red-900/20",
    borderColor: "border-red-200 dark:border-red-800",
    gradientFrom: "from-red-400",
    gradientTo: "to-rose-500",
    label: "Negative",
    description: "This movie missed the mark for many",
  },
};

export default function SentimentDisplay({ analysis }: SentimentDisplayProps) {
  const config = sentimentConfig[analysis.sentiment];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="w-full"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            AI Sentiment Analysis
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Powered by artificial intelligence
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sentiment Badge */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className={`${config.bgColor} ${config.borderColor} border-2 rounded-2xl p-6 flex flex-col items-center justify-center`}
        >
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 3,
            }}
            className={`p-4 rounded-full bg-gradient-to-r ${config.gradientFrom} ${config.gradientTo} mb-4`}
          >
            <Icon className="w-12 h-12 text-white" />
          </motion.div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            {config.label}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
            {config.description}
          </p>

          {/* Confidence meter */}
          <div className="w-full mt-4">
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
              <span>Confidence</span>
              <span>{analysis.confidence}%</span>
            </div>
            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${analysis.confidence}%` }}
                transition={{ duration: 1, delay: 0.6 }}
                className={`h-full bg-gradient-to-r ${config.gradientFrom} ${config.gradientTo}`}
              />
            </div>
          </div>
        </motion.div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-purple-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Summary
            </h3>
          </div>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
            {analysis.summary}
          </p>
        </motion.div>
      </div>

      {/* Key Themes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-blue-500" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Key Themes in Reviews
          </h3>
        </div>
        <div className="flex flex-wrap gap-3">
          {analysis.keyThemes.map((theme, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl blur-sm opacity-25 group-hover:opacity-40 transition-opacity" />
              <div className="relative px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl">
                <span className="font-medium text-gray-800 dark:text-gray-200">
                  {theme}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
