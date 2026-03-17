import React from "react";


type LLMAnswerProps = {
    text: string;
};


export const LLMAnswer: React.FC<LLMAnswerProps> = ({ text }) => {
return (
        <div className="rounded-2xl bg-gray-100 p-4 text-sm leading-relaxed">
            <h3 className="mb-2 font-semibold">Краткий ответ по теме запроса (LLM)</h3>
            <p>{text}</p>
        </div>
    );
};