"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export type TopicData = {
  id: number;
  cluster: number;
  label: string;
  keywords: string[];
  count: number;
  clusteringIndex: number;
  topicwordsIndex: number;
};

type TopicDetailPanelProps = {
  topic: TopicData | null;
};

const AI_INSIGHTS: Record<number, string> = {
  1: "该主题聚焦机械传动与物理搬运设备，核心专利集中在货架升降、托盘输送等硬件结构创新。技术演进路径清晰，从传统机械式向电动驱动过渡。",
  2: "此主题以信息化与智能化管理为核心，涵盖WMS、物联网、算法决策等软硬件结合方案。与集群1形成「机械-信息」双轨发展格局。",
  3: "订单、目标、容器等关键词指向智能分拣与配送系统，与电商物流、无人仓场景高度相关。近年专利增速明显。",
};

export default function TopicDetailPanel({ topic }: TopicDetailPanelProps) {
  if (!topic) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex h-full min-h-[320px] flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 backdrop-blur-xl"
      >
        <p className="text-sm font-medium text-zinc-400">AI 洞察</p>
        <div className="mt-4 flex flex-1 items-center justify-center rounded-lg border border-dashed border-zinc-700 bg-zinc-900/30">
          <p className="text-sm text-zinc-500">
            悬停表格行以查看主题详情
          </p>
        </div>
      </motion.div>
    );
  }

  const insight = AI_INSIGHTS[topic.cluster] || "该技术主题处于快速演进期，专利布局密集。";

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={topic.id}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.25 }}
        className="flex h-full min-h-[320px] flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 backdrop-blur-xl"
      >
        <p className="text-sm font-medium text-zinc-400">主题 {topic.id}</p>
        <p className="mt-1 text-lg font-medium text-zinc-100">{topic.label}</p>

        <div className="relative mt-3 flex-1 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950">
          <Image
            src={`/visuals/topicwords${topic.topicwordsIndex}.png`}
            alt={`Topic ${topic.id} words`}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <div className="mt-4 rounded-lg border border-zinc-800 bg-zinc-900/50 p-3">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
            AI 洞察
          </p>
          <p className="text-sm leading-relaxed text-zinc-300">{insight}</p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
