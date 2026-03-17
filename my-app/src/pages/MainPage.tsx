import { FC, useState, useRef, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { ROUTES } from '../Routes.tsx';
import { initLLM } from "../llm/webllm";
import './MainPage.css';

export const MainPage: React.FC = () => {

    const [query, setQuery] = useState('');
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();

    // preload модели
    useEffect(() => {
        initLLM();
    }, []);

    useEffect(() => {

        const textarea = textareaRef.current;

        if (!textarea) return;

        textarea.style.height = 'auto';

        const newHeight = Math.max(
            66,
            Math.min(textarea.scrollHeight, 300)
        );

        textarea.style.height = `${newHeight}px`;

        if (wrapperRef.current) {
            wrapperRef.current.style.height = `${newHeight + 2}px`;
        }

    }, [query]);


    const handleChange = (
        e: React.ChangeEvent<HTMLTextAreaElement>
    ) => {
        setQuery(e.target.value);
    };


    const handleKeyDown = (
        e: React.KeyboardEvent<HTMLTextAreaElement>
    ) => {

        if (e.key === "Enter" && !e.shiftKey) {

            e.preventDefault();

            if (!query.trim()) return;

            navigate(`/query?q=${encodeURIComponent(query.trim())}`);
        }
    };


    return (

        <div className="content">

            <h1 className="title">DocSearch</h1>

            <div className="search-block">

                <div className="search-wrapper" ref={wrapperRef}>

                    <span className="search-icon">🔍</span>

                    <textarea
                        ref={textareaRef}
                        className="search-input"
                        placeholder="Введите запрос... (Enter для поиска)"
                        value={query}
                        onChange={handleChange}
                        onKeyDown={handleKeyDown}
                        rows={1}
                    />

                </div>

                <div className="filters">

                    <button className="filter">Все</button>
                    <button className="filter">Мои документы</button>
                    <button className="filter">Общие документы</button>

                </div>

            </div>

        </div>
    );
};