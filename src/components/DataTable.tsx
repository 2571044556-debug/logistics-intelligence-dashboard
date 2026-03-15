"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import type { TopicData } from "./TopicDetailPanel";

const BADGE_COLORS = [
  "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  "bg-blue-500/20 text-blue-400 border-blue-500/30",
  "bg-amber-500/20 text-amber-400 border-amber-500/30",
  "bg-violet-500/20 text-violet-400 border-violet-500/30",
  "bg-rose-500/20 text-rose-400 border-rose-500/30",
  "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
];

type DataTableProps = {
  topics: TopicData[];
  onRowHover: (topic: TopicData | null) => void;
  deepSeekEnabled: boolean;
};

const maxCount = (topics: TopicData[]) =>
  Math.max(...topics.map((t) => t.count), 1);

export default function DataTable({
  topics,
  onRowHover,
  deepSeekEnabled,
}: DataTableProps) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search.trim()) return topics;
    const q = search.toLowerCase().trim();
    return topics.filter(
      (t) =>
        t.label.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [topics, search]);

  const max = maxCount(topics);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="rounded-xl border border-zinc-800 bg-zinc-900/30 overflow-hidden"
    >
      <div className="border-b border-zinc-800 p-4">
        <input
          type="text"
          placeholder="搜索主题或关键词..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900/50 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition-colors focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600"
        />
      </div>

      <div className="max-h-[420px] overflow-auto">
        <table className="w-full">
          <thead className="sticky top-0 z-10 bg-zinc-900/95 backdrop-blur">
            <tr className="border-b border-zinc-800">
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-500">
                #
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-500">
                主题标签
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-500">
                特征词
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-500">
                包含摘要数量
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((topic, idx) => (
              <motion.tr
                key={topic.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: idx * 0.02 }}
                onMouseEnter={() => onRowHover(topic)}
                onMouseLeave={() => onRowHover(null)}
                className="group border-b border-zinc-800/80 transition-colors hover:bg-zinc-800/50"
              >
                <td className="px-4 py-3 text-sm text-zinc-500">{topic.id}</td>
                <td className="px-4 py-3 text-sm font-medium text-zinc-200">
                  {topic.label}
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1.5">
                    {topic.keywords.slice(0, 5).map((kw, i) => (
                      <span
                        key={kw}
                        className={`inline-flex rounded-md border px-2 py-0.5 text-xs ${
                          BADGE_COLORS[i % BADGE_COLORS.length]
                        } ${deepSeekEnabled ? "animate-shimmer ring-1 ring-emerald-500/40" : ""}`}
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-2 flex-1 min-w-[80px] overflow-hidden rounded-full bg-zinc-800">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(topic.count / max) * 100}%` }}
                        transition={{ duration: 0.6, delay: idx * 0.02 }}
                        className="h-full rounded-full bg-gradient-to-r from-zinc-500 to-zinc-400"
                      />
                    </div>
                    <span className="text-xs tabular-nums text-zinc-400">
                      {topic.count.toLocaleString()}
                    </span>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <div className="py-12 text-center text-sm text-zinc-500">
          未找到匹配的主题
        </div>
      )}
    </motion.div>
  );
}
