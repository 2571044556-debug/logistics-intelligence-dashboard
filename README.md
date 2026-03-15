# Logistics Intelligence: BERToptic 专利挖掘交互看板

基于 Next.js 14、Tailwind CSS、Framer Motion 构建的物流专利语义聚类交互看板。

## 功能特性

- **Hero Section**: 标题、动效标语、核心统计（19 技术主题、3 核心集群、DeepSeek 增强语义）
- **Analysis Canvas**: 左侧层次聚类图、右侧 AI 洞察/主题详情（悬停表格行实时更新）
- **Interactive DataTable**: 主题表格、特征词 Badge、进度条、搜索过滤
- **DeepSeek 分析开关**: 开启后表格术语微光闪烁

## 目录结构

```
logistics_program/
├── public/visuals/     # 聚类图、主题词图 (clustering1-5.png, topicwords1-5.png)
├── data/               # 原始主题表格 (topiclabel1.xlsx, topiclabel2.xlsx)
├── src/
│   ├── app/           # Next.js App Router
│   ├── components/    # UI 组件
│   └── data/          # 主题 JSON 数据
└── package.json
```

## 开发与部署

```bash
# 安装依赖
npm install

# 开发
npm run dev

# 构建
npm run build

# 生产
npm start
```

## 数据说明

- 主题数据位于 `src/data/topics.json`，可根据 `data/topiclabel1.xlsx`、`topiclabel2.xlsx` 更新
- 图片需放在 `public/visuals/`，引用路径为 `/visuals/clustering1.png` 等

## Vercel 部署

1. 推送代码到 Git 仓库
2. 在 Vercel 导入项目，选择 Next.js 框架
3. 无需额外配置，直接部署
