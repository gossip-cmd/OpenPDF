# Project Context

## Purpose
OpenPDF 是一个围绕 PDF 文档处理的项目，目标是提供统一的能力来创建、读取、修改与导出 PDF，包括但不限于：文本提取、页面操作（合并/拆分/旋转/裁剪）、注释与水印、表单填写与扁平化、图像与矢量内容处理、加密与权限控制、批处理与自动化管线。

## Tech Stack
- 前端：React Web 为先；中期提供 Electron 桌面；后期完善 Electron 并发布至应用商店
- 后端：Python 服务（RESTful），同时提供 CLI
- 交付形态：CLI + 本地桌面应用 + Web 服务端（三线并进）

## Project Conventions

### Code Style
- 统一风格并由工具自动化：
  - TypeScript：ESLint + Prettier，严格类型，noImplicitAny
  - Java：Checkstyle/Spotless + Google Style
  - Python：ruff + black（line length 100）
- 命名约定：
  - 变量/参数用完整可读的名词短语
  - 函数/方法用动词短语（如 `extractTextFromPage`）
  - 常量使用 UPPER_SNAKE_CASE；枚举为 PascalCase 成员

### Architecture Patterns
- 以能力为中心的模块化（capability-oriented）：如 `text-extraction`、`page-ops`、`forms` 等
- 分层：
  - Core（纯功能/无 IO）
  - Adapters（文件系统、HTTP、CLI、云存储）
  - Interface（API/CLI 层）
- 面向接口编程，便于替换不同 PDF 引擎或后端实现
 - 前后端对齐：
   - 前端 React Viewer/仪表盘；Electron 复用 Web 前端
   - 后端 Python 提供 REST/本地模块，CLI 复用核心能力

### Testing Strategy
- 单元测试：覆盖核心算法与边界条件
- 契约测试：对外 API/CLI 的输入输出稳定性
- 回归测试：针对典型 PDF 样本集（文本型、扫描型、含表单、加密、超大页）
- 性能基线：文本提取和合并操作给出样本耗时上限（TBD）
 - 端到端：Viewer 渲染与标注交互流畅度、Electron 打包可用性

### Git Workflow
- 分支：`main` 稳定分支，`feat/*` 功能分支，`fix/*` 修复分支
- 提交信息：Conventional Commits（如 `feat(text-extraction): add page-range option`）
- PR 必须关联对应 OpenSpec 变更（change-id）并通过 CI

## Domain Context
- PDF 既可能是“文本型”（可直接提取）也可能是“图像型”（需 OCR，默认不内置 OCR，按需扩展）
- 字体嵌入、编码与版面结构会影响文本顺序与字符恢复
- 表单（AcroForm）与注释对象有独立结构，操作需保持对象一致性
- 权限控制与加密需尊重文档许可与法规
 - 注释协作：支持多用户批注与版本管理；导出时可写回 PDF 内部对象，但默认不修改原文件（导出副本）

## Important Constraints
- 规范优先：所有新增/修改能力必须先通过 OpenSpec 变更流程
- 兼容性：对外接口的破坏性变更需标记 **BREAKING** 并在 proposal 说明迁移路径
- 可重复：关键处理应具备可配置的确定性输出（如排序/编码策略）
- 性能与资源：面向大文件（>200MB）与多页（>1k 页）的可用性（TBD 具体指标）
 - 隐私与离线：支持全离线模式（不出网）；日志与遥测可关闭/匿名化
 - 平台优先级：Windows 优先，其后支持 macOS/Linux
 - 配置管理：文件大小默认上限 200MB（可配置）

## External Dependencies
- PDF 引擎（TBD：如 PDFBox、iText、pdf-lib、MuPDF 等）
- 可选 OCR 组件（Tesseract 或云服务，非核心默认不启用）
- 日志与指标：标准化日志（JSON 可选）与基本性能指标收集（TBD）
 - 摘要/翻译：模型服务（后期接入，配置通过 `.env` 控制并发/超时/重试）

## Non-Functional Targets
- 预览首次可交互（TTFI）≤ 3s（典型文档）
- 滚动流畅度 ≥ 50 FPS（常见场景）
- 提取吞吐（页/秒）：依赖文档与环境，可通过样本基准量化

## Licensing
- 开源许可：GPLv3；商用需付费与联系
