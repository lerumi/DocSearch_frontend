import './Bar.css';
import { ROUTES } from "../Routes.tsx";
import { Link } from "react-router-dom";

export const TopBar: React.FC = () => {
  // Добавьте определение функции
  const onSourceClick = () => {
    // Ваша логика обработки клика
    console.log('Нажали на "Мои документы"');
    // Например, навигация:
    // navigate(ROUTES.MY_DOCUMENTS);
  };

  return (
    <header className="topbar">
      <div className="tabs">
        <span className="tab active" onClick={onSourceClick}>Мои документы</span>
        <span className="tab">Общие документы</span>
      </div>
      <div className="avatar">
        <div className="avatar-dot" />
      </div>
    </header>
  );
};