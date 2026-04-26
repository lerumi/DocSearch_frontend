import React, { useEffect, useRef, useState, forwardRef, useImperativeHandle } from "react";
import * as pdfjsLib from "pdfjs-dist";
import "pdfjs-dist/web/pdf_viewer.css";

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.js",
  import.meta.url
).toString();

export type Highlight = {
  id: string;
  chunk: string;
  score: number;
  page: number;
};

export type DocumentViewerHandle = {
  scrollToChunk: (id: string) => void;
};

type Props = {
  fileId: string;
  highlights?: Omit<Highlight, "id">[];
};

export const DocumentViewer = forwardRef<DocumentViewerHandle, Props>(
  ({ fileId, highlights }, ref) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [pdf, setPdf] = useState<any>(null);
    const [numPages, setNumPages] = useState(0);
    const renderedPages = useRef<Set<number>>(new Set());
    const highlightRefs = useRef<Record<string, HTMLDivElement>>({});

    const highlightsWithId = highlights?.map(h => ({
      ...h,
      id: `${Math.random().toString(36).substring(2, 10)}`
    }));

    useImperativeHandle(ref, () => ({
      scrollToChunk: (id: string) => {
        const el = highlightRefs.current[id];
        if (el && containerRef.current) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    }));

    useEffect(() => {
      const load = async () => {
        const url = `http://127.0.0.1:8000/get_document/${fileId}`;
        const pdfDoc = await pdfjsLib.getDocument(url).promise;
        setPdf(pdfDoc);
        setNumPages(pdfDoc.numPages);
      };
      load();
    }, [fileId]);

    useEffect(() => {
      if (!pdf || !containerRef.current) return;
      const observer = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const pageNum = Number((entry.target as HTMLElement).dataset.page);
            if (renderedPages.current.has(pageNum)) return;
            renderPage(pageNum, entry.target as HTMLElement);
            renderedPages.current.add(pageNum);
          });
        },
        { root: containerRef.current, rootMargin: "600px" }
      );
      const pages = containerRef.current.querySelectorAll(".pdf-page");
      pages.forEach(p => observer.observe(p));
      return () => observer.disconnect();
    }, [pdf, highlights]);

    const mergeRects = (rects: any[]) => {
      rects.sort((a, b) => a.y - b.y || a.x - b.x);
      const merged: any[] = [];
      rects.forEach(r => {
        const last = merged[merged.length - 1];
        if (last && Math.abs(last.y - r.y) < 5 && r.x <= last.x + last.w + 5) {
          last.w = Math.max(last.w, r.x + r.w - last.x);
        } else {
          merged.push({ ...r });
        }
      });
      return merged;
    };

    const renderPage = async (pageNum: number, container: HTMLElement) => {
      const page = await pdf.getPage(pageNum);
      const viewport = page.getViewport({ scale: 1.4 });

      const canvas = document.createElement("canvas");
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      container.appendChild(canvas);
      const ctx = canvas.getContext("2d")!;
      await page.render({ canvasContext: ctx, viewport }).promise;

      const textLayerDiv = document.createElement("div");
      textLayerDiv.className = "textLayer";
      textLayerDiv.style.position = "absolute";
      textLayerDiv.style.left = "0";
      textLayerDiv.style.top = "0";
      textLayerDiv.style.width = `${viewport.width}px`;
      textLayerDiv.style.height = `${viewport.height}px`;
      container.style.position = "relative";
      container.style.setProperty("--scale-factor", viewport.scale.toString());
      container.appendChild(textLayerDiv);

      const textContent = await page.getTextContent();
      await pdfjsLib.renderTextLayer({ textContent, container: textLayerDiv, viewport, textDivs: [] }).promise;

      if (!highlightsWithId) return;

      highlightsWithId
        .filter(h => h.page === pageNum)
        .forEach(h => {
          const startIndex = textContent.items.findIndex((item: any) => item.str.includes(h.chunk.slice(0, 5)));
          if (startIndex === -1) return;
          const rects: any[] = [];
          for (let i = startIndex; i < textContent.items.length; i++) {
            const item = textContent.items[i];
            if (h.chunk.includes(item.str)) {
              const tx = pdfjsLib.Util.transform(viewport.transform, item.transform);
              rects.push({ x: tx[4], y: tx[5], w: item.width * viewport.scale, h: item.height * viewport.scale });
            } else break;
          }
          mergeRects(rects).forEach(r => {
            const div = document.createElement("div");
            div.style.position = "absolute";
            div.style.left = `${r.x}px`;
            div.style.top = `${r.y - r.h}px`;
            div.style.width = `${r.w}px`;
            div.style.height = `${r.h}px`;
            const intensity = Math.min(1, h.score);
            div.style.background = `rgba(255,180,0,${0.2 + intensity * 0.6})`;
            div.style.borderRadius = "3px";
            textLayerDiv.appendChild(div);
            highlightRefs.current[h.id] = div;
          });
        });
    };

    return (
      <div ref={containerRef} className="pdf-scroll">
        {Array.from({ length: numPages }).map((_, i) => (
          <div key={i} className="pdf-page" data-page={i + 1} style={{ minHeight: "1000px", position: "relative" }} />
        ))}
      </div>
    );
  }
);