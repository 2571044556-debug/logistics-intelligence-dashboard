"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const CLUSTERING_IMAGES = 5;

export default function ClusteringPanel() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 backdrop-blur-xl transition-all duration-300 hover:scale-[1.02] hover:border-zinc-700"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-900/80 to-transparent" />
      <div className="relative">
        <p className="mb-3 text-sm font-medium text-zinc-400">
          技术演进层次聚类
        </p>
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950">
          <Image
            src={`/visuals/clustering${(activeIndex % CLUSTERING_IMAGES) + 1}.png`}
            alt="Hierarchical Clustering Dendrogram"
            fill
            className="object-contain transition-opacity duration-300"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className="mt-2 flex justify-center gap-1">
          {Array.from({ length: CLUSTERING_IMAGES }).map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`h-1.5 w-6 rounded-full transition-colors ${
                activeIndex === i ? "bg-white" : "bg-zinc-600 hover:bg-zinc-500"
              }`}
              aria-label={`View clustering ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
