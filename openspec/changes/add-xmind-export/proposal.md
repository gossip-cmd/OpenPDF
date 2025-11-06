# Change: Add XMind/OPML/Markdown Export

## Why
将结构化内容导出为思维导图，用户可选择 .xmind 或 OPML/Markdown。

## What Changes
- 导出器：根据章节/标题级别/标注文本生成节点
- 格式：.xmind、OPML、Markdown（可选）
- 反向联动需要 `link-xmind-to-pdf-locations` 支持

## Impact
- Affected specs: `mindmap-export`
- Affected code: 导出格式适配、节点生成策略、与 Viewer 定位元数据对齐

