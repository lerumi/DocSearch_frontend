import { useLocation, useNavigate } from "react-router-dom";
import { DocumentViewer } from "./DocumentViewer";
import "./DocumentPage.css";

export const DocumentPage = () => {

  const location = useLocation();
  const navigate = useNavigate();

  const state = location.state as {
    fileId: string;
    highlight?: string;
  };

  if (!state?.fileId) {
    return (
      <div className="document-error">
        <h2>Документ не найден</h2>
        <button onClick={() => navigate(-1)}>
          ← Вернуться назад
        </button>
      </div>
    );
  }

  return (

    <div className="document-page">

      {/* Header */}

      <div className="doc-header">

        <button
          onClick={() => navigate(-1)}
          className="back-button"
        >
          ← Назад к результатам
        </button>

        <h1 className="doc-title">
          Руководство по настройке системы X
        </h1>

        <div className="doc-meta">

          <span className="doc-type">
            Тип: Инструкция / Руководство
          </span>

          <span className="doc-tag">
            Общий
          </span>

          <span className="doc-date">
            Обновлено: 15 ноября 2024
          </span>

        </div>

      </div>


      {/* Layout */}

      <div className="doc-layout">

        {/* PDF */}

        <div className="doc-content">

          <DocumentViewer
            fileId={state.fileId}
            highlight={state.highlight}
          />

        </div>


        {/* Sidebar */}

        <aside className="doc-sidebar">

          <div className="sidebar-block">

            <h3>Действия</h3>

            <button className="download-button">
              ⬇ Скачать документ
            </button>

          </div>

          <div className="sidebar-block">

            <h3>Связанные документы</h3>

            <ul className="related-list">

              <li>Настройка модулей T900</li>
              <li>Диагностика системы X</li>
              <li>Обновление прошивки</li>

            </ul>

          </div>

        </aside>

      </div>

    </div>
  );
};