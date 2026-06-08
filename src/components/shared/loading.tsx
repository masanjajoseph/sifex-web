"use client";

import { motion } from "framer-motion";
import { Package } from "lucide-react";

export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      >
        <Package className="w-12 h-12 text-brand-500" />
      </motion.div>
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="animate-pulse space-y-8 p-8">
      <div className="h-12 bg-dark-100 dark:bg-dark-700 rounded-xl w-1/3" />
      <div className="h-6 bg-dark-100 dark:bg-dark-700 rounded-xl w-2/3" />
      <div className="grid grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-48 bg-dark-100 dark:bg-dark-700 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
