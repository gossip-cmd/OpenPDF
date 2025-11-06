# Change: Add Annotations (collaboration & versioning)

## Why
满足首批标注需求（高亮、下划线、矩形、自由画笔、便签评论、书签）并支持多用户协作与版本管理；导出时可写入 PDF 内部对象，但不修改原始文件（导出副本）。

## What Changes
- 标注模型与存储：运行时侧车 JSON；导出时写入 PDF 对象生成副本
- 标注类型：高亮、下划线、矩形、自由画笔、便签评论、书签
- 协作与版本：多用户并发、历史版本、冲突合并策略（后续细化）

## Impact
- Affected specs: `annotations`
- Affected code: 前端标注 UI、协作通道、后端标注存储与导出流程

