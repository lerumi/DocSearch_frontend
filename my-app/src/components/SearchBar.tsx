import React, { useRef, useEffect } from "react";
import "./SearchBar.css";

type SearchBarProps = {
    value: string;
    onChange: (v: string) => void;
    onSearch: (v: string) => void;  // Добавляем callback для поиска
};

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChange, onSearch }) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);

    // Автоматическое изменение высоты textarea
    useEffect(() => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = 'auto';
            const newHeight = Math.max(66, Math.min(textarea.scrollHeight, 300));
            textarea.style.height = `${newHeight}px`;

            if (wrapperRef.current) {
                wrapperRef.current.style.height = `${newHeight + 2}px`;
            }
        }
    }, [value]);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            if (value.trim()) {
                onSearch(value);
            }
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        onChange(e.target.value);
    };

    return (
        <div className="search-wrapper" ref={wrapperRef}>
            <span className="search-icon">🔍</span>
            <textarea
                ref={textareaRef}
                className="search-input"
                placeholder="Введите запрос... (Enter для поиска, Shift+Enter для новой строки)"
                value={value}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                rows={1}
            />
        </div>
    );
};