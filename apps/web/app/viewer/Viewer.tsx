'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

type PdfDocument = any;

async function loadPdf(url: string) {
  const pdfjsLib = await import('pdfjs-dist');
  const workerSrc = await import('pdfjs-dist/build/pdf.worker.mjs');
  // @ts-ignore
  pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;
  return pdfjsLib.getDocument(url).promise as Promise<PdfDocument>;
}

export function Viewer({ url, initialScale = 1.2 }: { url: string; initialScale?: number }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [doc, setDoc] = useState<PdfDocument | null>(null);
  const [numPages, setNumPages] = useState<number>(0);
  const [scale, setScale] = useState<number>(initialScale);
  const [rendered, setRendered] = useState<Record<number, boolean>>({});

  useEffect(() => {
    let cancelled = false;
    async function run() {
      if (!url) return;
      setDoc(null);
      setNumPages(0);
      setRendered({});
      const loaded = await loadPdf(url);
      if (cancelled) return;
      setDoc(loaded);
      setNumPages(loaded.numPages || 0);
    }
    run();
    return () => {
      cancelled = true;
    };
  }, [url]);

  const buffer = 2; // 视口前后缓冲页数

  const onScroll = useMemo(() => {
    let ticking = false;
    return () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        if (!containerRef.current) return;
        const { scrollTop, clientHeight } = containerRef.current;
        const pageHeight = 900 * (scale / 1.2); // 近似高度（首次前未知，给一个估值以触发懒加载）
        const firstVisible = Math.max(1, Math.floor(scrollTop / pageHeight));
        const lastVisible = Math.min(numPages, Math.ceil((scrollTop + clientHeight) / pageHeight));
        const start = Math.max(1, firstVisible - buffer);
        const end = Math.min(numPages, lastVisible + buffer);
        for (let i = start; i <= end; i++) {
          void renderPage(i);
        }
      });
    };
  }, [numPages, scale]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener('scroll', onScroll);
    // 初次触发
    onScroll();
    return () => el.removeEventListener('scroll', onScroll);
  }, [onScroll]);

  async function renderPage(pageNum: number) {
    if (!doc) return;
    if (rendered[pageNum]) return;
    const canvas = document.getElementById(`page-canvas-${pageNum}`) as HTMLCanvasElement | null;
    if (!canvas) return;
    const page = await doc.getPage(pageNum);
    const viewport = page.getViewport({ scale });
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    await page.render({ canvasContext: ctx as any, viewport }).promise;
    setRendered(prev => ({ ...prev, [pageNum]: true }));
  }

  function zoom(delta: number) {
    const next = Math.min(3, Math.max(0.5, scale + delta));
    setScale(next);
    // 缩放后重新触发渲染附近页
    setTimeout(() => onScroll(), 0);
  }

  return (
    <div style={{ display: 'grid', gridTemplateRows: 'auto 1fr', height: '100vh' }}>
      <div style={{ padding: 8, borderBottom: '1px solid #e5e7eb', display: 'flex', gap: 8 }}>
        <button onClick={() => zoom(-0.1)}>缩小</button>
        <button onClick={() => zoom(0.1)}>放大</button>
        <span>页数：{numPages || '-'}</span>
      </div>
      <div ref={containerRef} style={{ overflow: 'auto', background: '#f8fafc' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 16, gap: 16 }}>
          {Array.from({ length: numPages || 0 }).map((_, i) => (
            <canvas
              key={i + 1}
              id={`page-canvas-${i + 1}`}
              style={{ background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}


