## 1. Implementation
- [ ] 1.1 定义 `text-extraction` 核心接口（输入、配置、输出模型）
- [ ] 1.2 实现基础文本提取（全文/页范围/复杂选择 1-3,5,7- / odd/even）
- [ ] 1.3 支持编码与版面策略（默认 preserve-lines；可选 reflow + 列启发式）
- [ ] 1.4 JSON 输出（页/块/边界框/文本）与纯文本输出
- [ ] 1.5 错误码体系（权限、空页、编码异常、超时、OOM）
- [ ] 1.6 提供 CLI 命令（stdin/file → stdout/file）
- [ ] 1.7 HTTP API 适配层（Python REST）
- [ ] 1.8 样本与回归测试覆盖（文本/扫描/表单/加密/大文件）
- [ ] 1.9 性能与资源使用基线记录（页/秒、内存峰值）

## 2. Validation
- [ ] 2.1 `openspec validate add-text-extraction --strict`
- [ ] 2.2 样本回归测试通过
 - [ ] 2.3 大文件基准（200MB）抽样通过


