"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "19", label: "技术主题" },
  { value: "3", label: "核心集群" },
  { value: "DeepSeek", label: "增强语义" },
];

export default function HeroSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative overflow-hidden border-b border-zinc-800 bg-zinc-950 px-6 py-16"
    >
      <div className="mx-auto max-w-6xl">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl"
        >
          Logistics NLP Explorer
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-3 text-lg text-zinc-400"
        >
          基于 10w+ 专利数据的深度语义聚类
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-10 flex flex-wrap gap-8"
        >
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex items-baseline gap-2">
              <span className="text-2xl font-semibold text-white sm:text-3xl">
                {stat.value}
              </span>
              <span className="text-sm text-zinc-500">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
