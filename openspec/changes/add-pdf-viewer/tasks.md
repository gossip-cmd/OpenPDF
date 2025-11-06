## 1. Implementation
- [ ] 1.1 选型与原型：基于 React 构建 Viewer（评估 pdf.js/MuPDF WebAssembly 等）
- [ ] 1.2 连续滚动与懒加载渲染管线
- [ ] 1.3 缩略图面板与页间快速跳转
- [ ] 1.4 文本搜索与高亮、命中导航
- [ ] 1.5 主题支持（先浅色，后续暗色）
- [ ] 1.6 大文件与分页优化（200MB 基线抽样）
- [ ] 1.7 与后端（如需）的最小契约（文档信息/页图）
- [ ] 1.8 单元/端到端测试与性能度量（TTFI、FPS）

## 2. Validation
- [ ] 2.1 `openspec validate add-pdf-viewer --strict`
- [ ] 2.2 性能达标：TTFI ≤ 3s、滚动 ≥ 50 FPS（常见场景）

