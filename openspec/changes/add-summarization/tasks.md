## 1. Implementation
- [ ] 1.1 定义摘要接口与配置项（mode/max-words/chunk/overlap）
- [ ] 1.2 抽取式摘要实现（打分/排序/覆盖）
- [ ] 1.3 生成式摘要适配层（HTTP，可替换，离线时降级）
- [ ] 1.4 `.env` 并发/超时/重试与离线模式控制
- [ ] 1.5 CLI/REST 端点与测试

## 2. Validation
- [ ] 2.1 `openspec validate add-summarization --strict`
- [ ] 2.2 长文分块回归用例通过

