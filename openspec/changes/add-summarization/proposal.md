# Change: Add Summarization (extractive/generative switch)

## Why
为长文档提供快速要点获取能力，支持抽取式（稳定高效）与生成式（自然流畅）二选一开关。

## What Changes
- 摘要接口（CLI/REST）：支持 `--mode extractive|generative`、`--max-words`、分块策略参数
- `.env` 配置并发、超时、重试与本地离线模式开关
- 长文切分与合并策略可配置（前端初次引导）

## Impact
- Affected specs: `summarization`
- Affected code: 推理适配层、文本切分器、合并器、CLI 与 REST 端点

