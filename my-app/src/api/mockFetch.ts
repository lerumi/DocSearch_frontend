import type { Source } from "../types/source";


export const mockFetch = async (query: string) => {
    return new Promise<{ answer: string; sources: Source[] }>((resolve) => {
    setTimeout(() => {
        resolve({
                answer:
                    "Система X используется для настройки оборудования серии T900. Основные операции включают инициализацию модулей и диагностику.",
                sources: [
                    {
                        id: "1",
                        title: "Руководство по настройке системы X",
                        description: "Основной смысл и контекст документации.",
                        tag: "Общий",
                    },
                    {
                        id: "2",
                        title: "Настройка модулей T900",
                        description: "Подробное руководство по установке и настройке.",
                        tag: "Личный",
                    },
                    {
                        id: "3",
                        title: "Настройка модулей T900",
                        description: "Подробное руководство по установке и настройке.",
                        tag: "Личный",
                    },
                ],
            });
        }, 600);
    });
};