"use client";

import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import ClusteringPanel from "@/components/ClusteringPanel";
import TopicDetailPanel from "@/components/TopicDetailPanel";
import DataTable from "@/components/DataTable";
import DeepSeekToggle from "@/components/DeepSeekToggle";
import type { TopicData } from "@/components/TopicDetailPanel";
import topicsData from "@/data/topics.json";

const topics = topicsData as TopicData[];

export default function Home() {
  const [hoveredTopic, setHoveredTopic] = useState<TopicData | null>(null);
  const [deepSeekEnabled, setDeepSeekEnabled] = useState(false);

  return (
    <main className="min-h-screen bg-zinc-950">
      <HeroSection />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-lg font-medium text-zinc-300">
            Analysis Canvas
          </h2>
          <DeepSeekToggle enabled={deepSeekEnabled} onToggle={setDeepSeekEnabled} />
        </div>

        <div className="mb-10 grid gap-6 lg:grid-cols-2">
          <ClusteringPanel />
          <TopicDetailPanel topic={hoveredTopic} />
        </div>

        <section>
          <h2 className="mb-4 text-lg font-medium text-zinc-300">
            Interactive Data Table
          </h2>
          <DataTable
            topics={topics}
            onRowHover={setHoveredTopic}
            deepSeekEnabled={deepSeekEnabled}
          />
        </section>

        <footer className="mt-16 border-t border-zinc-800 py-6 text-center text-xs text-zinc-500">
          Logistics Intelligence · BERToptic 专利挖掘 · DeepSeek 语义增强
        </footer>
      </div>
    </main>
  );
}
