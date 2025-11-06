# Change: Add Translation Adapter

## Why
为英文/中文互译提供可替换的推理后端适配层，支持 `.env` 配置并发/超时/重试与离线模式。

## What Changes
- 翻译接口（CLI/REST）：`--to zh|en`、`--server http://...`、批量文本
- 适配层：HTTP/gRPC 可插拔；错误分类与重试策略
- 长文切分与合并复用摘要切分器

## Impact
- Affected specs: `translation`
- Affected code: 推理适配层、CLI 与 REST 端点、配置加载

