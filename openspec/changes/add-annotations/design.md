# Design: Annotations (M1)

## Context
- 标注类型：高亮、下划线、矩形、自由画笔、便签评论、书签。
- 协作与版本：多用户并发、版本历史与回滚。
- 存储策略：运行时侧车 JSON；导出写入 PDF 内部对象，生成副本，不修改原文件。

## Data Model (Sidecar JSON)
```json
{
  "docId": "<hash-or-path>",
  "version": 1,
  "annotations": [
    {
      "id": "uuid",
      "type": "highlight|underline|rect|ink|note|bookmark",
      "page": 12,
      "rects": [[x1, y1, x2, y2]],
      "ink": [[x, y], [x, y]],
      "text": "optional for note",
      "color": "#ffff00",
      "author": "userId",
      "createdAt": "ISO",
      "updatedAt": "ISO",
      "revision": 3
    }
  ],
  "history": [
    { "annotationId": "uuid", "op": "add|update|delete", "ts": "ISO", "author": "userId" }
  ]
}
```

## Collaboration
- 离线优先：本地单机实时；多用户在同一局域或同步目录时，采用“基于时间戳的最后写入 + 简单三方合并”策略。
- 冲突：以 annotationId 为粒度，出现冲突保留两版本并提示人工合并。
- 扩展：后期可切换到服务端实时通道（WebSocket/CRDT）。

## Export to PDF Objects
- 流程：读取侧车 JSON → 映射到 PDF 注释对象（QuadPoints/Appearance）→ 写入新文件 `*-annotated.pdf`。
- 书签：映射为 PDF Outline；便签：映射为 Text 注释。
- 字体与外观：使用内置外观流，颜色与透明度映射遵循 PDF 规范。

## Frontend Integration
- 与 Viewer 交互：
  - 标注工具栏（选择类型/颜色/撤销重做）
  - 命中区域可拖拽调整；键盘快捷键保存/删除
  - 便签弹层编辑与定位
- 性能：
  - Overlay 图层渲染（避免重绘 PDF 画布）
  - 大量标注分页加载与虚拟化

## Versioning
- 每次变更写入 `history`，支持按 annotationId 回滚到特定 revision。

## Open Questions
- 协作身份来源（本地用户标识生成或账号体系接入）。
- 版本清理策略与备份（本地/云备份是否需要）。

