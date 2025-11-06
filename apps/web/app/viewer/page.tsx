'use client';

import { useState, useRef } from 'react';
import { Viewer } from './Viewer';
import { ThumbnailPanel } from './ThumbnailPanel';

export default function ViewerPage() {
  const [url, setUrl] = useState<string>('');
  const viewerContainerRef = useRef<HTMLDivElement | null>(null);
  const docRef = useRef<any | null>(null);

  function onJump(page: number) {
    // 简单跳转：根据大致高度滚动到定位（后续用实际高度表替换）
    const container = viewerContainerRef.current?.querySelector('[data-viewer-container]') as HTMLDivElement | null;
    if (!container) return;
    const approxHeight = 900 * (1.2 / 1.2);
    container.scrollTo({ top: (page - 1) * approxHeight, behavior: 'smooth' });
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', height: '100vh' }}>
      <aside style={{ borderRight: '1px solid #e5e7eb', padding: 12, overflow: 'auto' }}>
        <h3 style={{ marginTop: 0 }}>缩略图</h3>
        <ThumbnailPanel doc={docRef.current} onJump={onJump} />
      </aside>
      <main style={{ display: 'grid', gridTemplateRows: 'auto 1fr' }} ref={viewerContainerRef}>
        <div style={{ padding: 12, display: 'flex', gap: 8 }}>
          <input
            style={{ flex: 1, padding: 8 }}
            placeholder="输入 PDF 链接后回车"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                const raw = (e.target as HTMLInputElement).value.trim();
                const arxivAbs = /^https?:\/\/arxiv\.org\/abs\/(.+)$/i;
                let finalUrl = raw;
                const m = raw.match(arxivAbs);
                if (m) {
                  finalUrl = `https://arxiv.org/pdf/${m[1]}.pdf`;
                }
                if (/^https?:\/\//i.test(finalUrl)) {
                  // 通过后端代理避免跨域
                  setUrl(`/api/fetch?url=${encodeURIComponent(finalUrl)}`);
                } else {
                  setUrl(finalUrl);
                }
              }
            }}
          />
          <button onClick={() => {
            const input = (document.querySelector('input') as HTMLInputElement);
            const raw = (input?.value || '').trim();
            const arxivAbs = /^https?:\/\/arxiv\.org\/abs\/(.+)$/i;
            let finalUrl = raw;
            const m = raw.match(arxivAbs);
            if (m) {
              finalUrl = `https://arxiv.org/pdf/${m[1]}.pdf`;
            }
            if (/^https?:\/\//i.test(finalUrl)) {
              setUrl(`/api/fetch?url=${encodeURIComponent(finalUrl)}`);
            } else {
              setUrl(finalUrl);
            }
          }}>加载</button>
          <input type="file" accept="application/pdf" onChange={(e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            const blobUrl = URL.createObjectURL(f);
            setUrl(blobUrl);
          }} />
        </div>
        {/* Viewer 内部有可滚动容器 */}
        <div data-viewer-container>
          <Viewer url={url} />
        </div>
      </main>
    </div>
  );
}

