import { useLocation, useNavigate } from "react-router-dom";
import { useRef } from "react";
import { DocumentViewer } from "./DocumentViewer";
import type { Highlight, DocumentViewerHandle } from "./DocumentViewer";
import "./DocumentPage.css";

export const DocumentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const docViewerRef = useRef<DocumentViewerHandle>(null);

  const state = location.state as {
    fileId: string;
    highlights?: Omit<Highlight, "id">[];
  };

  if (!state?.fileId) {
    return (
      <div className="document-error">
        <h2>Документ не найден</h2>
        <button onClick={() => navigate(-1)}>← Вернуться назад</button>
      </div>
    );
  }

  const handleHighlightClick = (highlight: Highlight) => {
    docViewerRef.current?.scrollToChunk(highlight.id);
  };

  return (
    <div className="document-page">
      <div className="doc-header">
        <button onClick={() => navigate(-1)} className="back-button">
          ← Назад к результатам
        </button>
        <h1 className="doc-title">Руководство по настройке системы X</h1>
        <div className="doc-meta">
          <span className="doc-type">Тип: Инструкция / Руководство</span>
          <span className="doc-tag">Общий</span>
          <span className="doc-date">Обновлено: 15 ноября 2024</span>
        </div>
      </div>

      <div className="doc-layout">
        <div className="doc-content">
          <DocumentViewer
            ref={docViewerRef}
            fileId={state.fileId}
            highlights={state.highlights}
          />
        </div>

        <aside className="doc-sidebar">
          <div className="sidebar-block">
            <h3>Действия</h3>
            <button
              className="download-button"
              onClick={() => {
                const url = `http://127.0.0.1:8000/get_document/${state.fileId}`;
                window.open(url, "_blank");
              }}
            >
              ⬇ Скачать документ
            </button>
          </div>

          <div className="sidebar-block">
            <h3>Найденные фрагменты</h3>
            <ul className="related-list">
              {state.highlights?.map((h, index) => (
                <li
                  key={`${h.id ?? index}-${index}`}
                  onClick={() => handleHighlightClick(h)}
                >
                  <div style={{ fontSize: "12px", opacity: 0.7 }}>
                    score: {h.score.toFixed(2)}
                  </div>
                  {h.chunk.slice(0, 120)}...
                </li>
              ))}
              {!state.highlights?.length && <li>Нет подсветки</li>}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};