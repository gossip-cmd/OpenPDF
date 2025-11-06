'use client';

import { useEffect, useRef } from 'react';

type PdfDocument = any;

export function ThumbnailPanel({ doc, onJump }: { doc: PdfDocument | null; onJump: (page: number) => void }) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function build() {
      if (!doc || !containerRef.current) return;
      const wrap = containerRef.current;
      wrap.innerHTML = '';
      const shortEdge = 120;
      const pages = doc.numPages || 0;
      for (let i = 1; i <= pages; i++) {
        const page = await doc.getPage(i);
        const viewport = page.getViewport({ scale: 1.0 });
        const scale = viewport.width < viewport.height ? shortEdge / viewport.width : shortEdge / viewport.height;
        const thumbViewport = page.getViewport({ scale });
        const canvas = document.createElement('canvas');
        canvas.width = thumbViewport.width;
        canvas.height = thumbViewport.height;
        canvas.style.cursor = 'pointer';
        canvas.style.boxShadow = '0 1px 2px rgba(0,0,0,0.1)';
        const ctx = canvas.getContext('2d');
        if (!ctx) continue;
        await page.render({ canvasContext: ctx as any, viewport: thumbViewport }).promise;
        canvas.onclick = () => onJump(i);
        wrap.appendChild(canvas);
      }
    }
    build();
    return () => {
      cancelled = true;
    };
  }, [doc]);

  return (
    <div ref={containerRef} style={{ display: 'grid', gap: 8 }} />
  );
}


