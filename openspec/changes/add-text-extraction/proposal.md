# Change: Add PDF Text Extraction Capability

## Why
用户需要从 PDF 中高质量、可配置地提取文本（含页码范围、编码修复与版面策略），以便搜索、索引与下游 NLP/ETL。

## What Changes
- 新增 `text-extraction` 能力（CLI 与可编程 API）
- 支持复杂页选择（如 `1-3,5,7-`、`odd`、`even`）、输出编码、行合并与段落重构策略（默认 `preserve-lines`）
- 启用可选列检测启发式以近似阅读顺序
- 提供基础性能指标与错误分类（权限/空页/嵌入字体异常）
- 提供验收样本集与回归测试

## Impact
- Affected specs: `text-extraction`
- Affected code: 核心提取模块、CLI 接口、（可选）HTTP API 适配器
 - 配置：`.env` 支持提取并发/超时、错误码开关、默认布局策略

