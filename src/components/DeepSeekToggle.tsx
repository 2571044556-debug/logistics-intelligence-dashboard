"use client";

import { motion } from "framer-motion";

type DeepSeekToggleProps = {
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
};

export default function DeepSeekToggle({ enabled, onToggle }: DeepSeekToggleProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-2"
    >
      <span className="text-sm text-zinc-400">DeepSeek 分析</span>
      <button
        role="switch"
        aria-checked={enabled}
        onClick={() => onToggle(!enabled)}
        className={`relative h-6 w-11 rounded-full transition-colors ${
          enabled ? "bg-emerald-600" : "bg-zinc-700"
        }`}
      >
        <motion.span
          animate={{ x: enabled ? 20 : 2 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="absolute top-1 h-4 w-4 rounded-full bg-white shadow"
        />
      </button>
      <span className={`text-xs ${enabled ? "text-emerald-400" : "text-zinc-500"}`}>
        {enabled ? "开启" : "关闭"}
      </span>
    </motion.div>
  );
}
