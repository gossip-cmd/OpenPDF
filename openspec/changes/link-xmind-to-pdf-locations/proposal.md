# Change: Link XMind Nodes to PDF Locations (must-have at first release)

## Why
支持从 XMind 节点反向跳转到 PDF 页/位置，这是首发必须能力。

## What Changes
- 元数据方案：为导出节点写入 PDF 定位引用（文档ID、页码、区域）
- Viewer 协议：接受 mindmap 链接并定位到对应页与区域

## Impact
- Affected specs: `mindmap-linking`
- Affected code: Viewer 跳转实现、导出器元数据映射、仪表盘继续阅读联动

