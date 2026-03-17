import { useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.js",
  import.meta.url
).toString();

type Props = {
  fileId: string;
  highlight?: string;
};

export const DocumentViewer = ({ fileId, highlight }: Props) => {

  const containerRef = useRef<HTMLDivElement>(null);

  const [pdf, setPdf] = useState<any>(null);
  const [numPages, setNumPages] = useState(0);

  const renderedPages = useRef<Set<number>>(new Set());

  useEffect(() => {

    const load = async () => {

      const url = `http://localhost:8000/get_document/${fileId}`;

      const loadingTask = pdfjsLib.getDocument(url);

      const pdfDoc = await loadingTask.promise;

      setPdf(pdfDoc);
      setNumPages(pdfDoc.numPages);

    };

    load();

  }, [fileId]);

  useEffect(() => {

    if (!pdf || !containerRef.current) return;

    const observer = new IntersectionObserver(

      (entries) => {

        entries.forEach((entry) => {

          if (!entry.isIntersecting) return;

          const pageNum = Number(
            (entry.target as HTMLElement).dataset.page
          );

          if (renderedPages.current.has(pageNum)) return;

          renderPage(pageNum, entry.target as HTMLElement);

          renderedPages.current.add(pageNum);

        });

      },

      {
        root: containerRef.current,
        rootMargin: "400px"
      }

    );

    const pages = containerRef.current.querySelectorAll(".pdf-page");

    pages.forEach((p) => observer.observe(p));

    return () => observer.disconnect();

  }, [pdf]);

  const renderPage = async (pageNum: number, container: HTMLElement) => {

    if (!pdf) return;

    const page = await pdf.getPage(pageNum);

    const viewport = page.getViewport({ scale: 1.4 });

    const canvas = document.createElement("canvas");

    canvas.width = viewport.width;
    canvas.height = viewport.height;

    const ctx = canvas.getContext("2d")!;

    container.appendChild(canvas);

    await page.render({
      canvasContext: ctx,
      viewport
    }).promise;

    const textLayer = document.createElement("div");
    textLayer.className = "textLayer";

    container.appendChild(textLayer);

    const textContent = await page.getTextContent();

    await pdfjsLib.renderTextLayer({
      textContent,
      container: textLayer,
      viewport,
      textDivs: []
    }).promise;

    if (highlight) {

      const spans = textLayer.querySelectorAll("span");

      spans.forEach((s: any) => {

        if (
          s.innerText
            .toLowerCase()
            .includes(highlight.toLowerCase())
        ) {

          s.style.background = "#fde68a";

        }

      });

    }

  };

  return (

    <div
      ref={containerRef}
      className="pdf-scroll"
    >

      {Array.from({ length: numPages }).map((_, i) => (

        <div
          key={i}
          className="pdf-page"
          data-page={i + 1}
        />

      ))}

    </div>

  );
};