# Change: Add PDF Viewer (Web-first, Electron later)

## Why
提供最佳的 Web 阅览体验以支撑后续标注、解析与仪表盘能力；为中期 Electron 桌面复用打基础。

## What Changes
- 新增 Web Viewer：连续滚动、缩略图面板、文本搜索（高亮命中）、暗色主题（后续完善）
- 大文件优化：分页渲染/懒加载，Windows 优先
- 与后端 Python 服务的最小契约（文档元信息/页渲染接口，如需）

## Impact
- Affected specs: `viewer`
- Affected code: React 前端组件、渲染适配、（可选）后端页图/文本索引接口

