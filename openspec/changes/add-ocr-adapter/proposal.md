# Change: Add OCR Adapter (incubation)

## Why
扫描版 PDF 的文本获取需 OCR 支持；首期并行孵化，后期集成。

## What Changes
- 适配 MinerU2.5 / deepseek-ocr / PaddleOCR-vl（可切换）
- 语言包：中文与英文
- 输出与 `text-extraction` 对齐（JSON/纯文本；位置信息可选）

## Impact
- Affected specs: `ocr`
- Affected code: OCR 适配层与配置、与文本提取管线的对接

