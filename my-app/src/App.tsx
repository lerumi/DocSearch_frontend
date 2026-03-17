import { BrowserRouter, Route, Routes } from "react-router-dom";
import { MainPage } from './pages/MainPage.tsx';
import { QueryPage } from './pages/QueryPage.tsx';
import { ROUTES } from './Routes.tsx';
import { SideBar } from "./components/SideBar";
import { TopBar } from "./components/TopBar";
import { UploadPage } from './pages/UploadPage.tsx';
import { DocumentPage } from './pages/DocumentPage.tsx';
import { DocumentsPage } from './pages/DocumentsPage.tsx';
import { useEffect } from "react";
import { initLLM } from "./llm/webllm";
import './App.css';

function App() {
  useEffect(() => {
    initLLM();
  }, []);

  return (
    <BrowserRouter basename="/DocSearch">
      <div className="app">
          <TopBar />
          <SideBar />
          <div className="content-container">
                <Routes>
                    <Route path={ROUTES.HOME} element={<MainPage />} />
                    <Route path={ROUTES.QUERY} element={<QueryPage />} />
                    <Route path={ROUTES.UPLOAD} element={<UploadPage />} />
                    <Route path={ROUTES.DOCUMENTS} element={<DocumentsPage />} />
                    <Route path="/document" element={<DocumentPage />} />
                    </Routes>
          </div>

      </div>
    </BrowserRouter>
  );
}
export default App;