# Design: Web PDF Viewer (M1)

## Context
- 前端：React Web 为先，后续 Electron 复用同一前端工程。
- 目标：连续滚动、缩略图面板、文本搜索（高亮命中）、暗色主题（后续）、大文件性能（默认上限 200MB，可配置）。
- 平台：Windows 优先；离线模式，所有功能在本地可用。

## Architecture
- Components
  - `PdfViewerRoot`：容器与状态管理（Recoil/Zustand 任一）
  - `PageViewport`：单页容器，负责可视区域渲染/卸载
  - `ThumbnailPanel`：缩略图生成与快速跳转
  - `SearchBar` + `SearchHighlights`：文本搜索与命中高亮
  - `ThemeSwitcher`：主题切换（暗色后续）
- Rendering Pipeline
  - 基于 pdf.js（首选）或 MuPDF WebAssembly 评估；采用分片/懒加载与可见区域优先策略
  - 渲染队列：优先视口前后 N 页；滚动中限制并发；取消离屏渲染任务
  - 缩略图使用低分辨率快速生成，滚动时异步更新清晰度
- State & Storage
  - 轻量状态（当前页、缩放、搜索状态）放内存；大对象（渲染缓存）LRU 驱逐
  - 用户偏好（主题、缩放步进）存本地存储

## Performance Targets
- TTFI ≤ 3s（典型 10–30 页文档，含首屏渲染）
- 滚动 ≥ 50 FPS（常见场景）
- 内存：限制并发渲染与图像缓存大小，采用 LRU 与画布重用

## Search & Highlight
- 文本层：从 pdf.js textContent 生成不可见文本层用于选择/搜索
- 搜索：前端执行，分页扫描；命中缓存并支持上一/下一命中跳转
- 高亮：为命中文本范围绘制 overlay（避免重排抖动）

## Thumbnails
- 统一缩略图尺寸（例如短边 120px），优先占位后渐进清晰
- 点击缩略图触发 Viewer 滚动对齐

## Dark Theme
- UI 层采用 CSS 变量与 prefers-color-scheme，PDF 内容不做色彩反转（后续可选滤镜）

## Minimal Backend Contract（如需）
- 默认离线不依赖后端；如需服务端渲染页面预览或元信息：
  - `GET /api/pdf/{docId}/meta` → { pages, size, title }
  - `GET /api/pdf/{docId}/page/{n}/image?scale=...`（可选）

## Risks & Mitigations
- 大文件性能：采用分页懒加载、并发限制与取消机制
- 不同 PDF 兼容性：基于 pdf.js 主流实现优先，保留引擎切换点
- 资源占用：画布重用、压缩缩略图缓存、离屏任务中止

## Open Questions
- 状态管理方案最终选型（Zustand/Redux/Recoil）
- 是否需要服务端页图生成以降低弱机负担（后续衡量）

