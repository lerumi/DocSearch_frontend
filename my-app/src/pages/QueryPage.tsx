import React, { useEffect, useState, useCallback } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { SearchBar } from "../components/SearchBar";
import { LLMAnswer } from "../components/LLMAnswer";
import { SourcesList } from "../components/SourcesList";
import { search } from "../api/searchApi";
import { askLLM } from "../llm/webllm";
import "./QueryPage.css";

const CACHE_KEY = "docsearch_cache";
const TOP_K = 3;

// cache helpers
const getCache = () => {
  const raw = sessionStorage.getItem(CACHE_KEY);
  return raw ? JSON.parse(raw) : {};
};

const saveCache = (query: string, data: any) => {
  const cache = getCache();
  cache[query] = data;
  sessionStorage.setItem(CACHE_KEY, JSON.stringify(cache));
};

export const QueryPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const urlQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(urlQuery);
  const [answer, setAnswer] = useState<string | null>(null);
  const [sources, setSources] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const runSearch = useCallback(async (searchQuery: string) => {
    const cache = getCache();

    if (cache[searchQuery]) {
      console.log("⚡ cache hit");
      setSources(cache[searchQuery].sources);
      setAnswer(cache[searchQuery].answer);
      return;
    }

    console.log("🧠 cache miss");
    setLoading(true);

    try {
      const res = await search(searchQuery);

      // 🔥 НОВОЕ: получаем chunks
      const chunks = res?.chunks ?? [];

      if (chunks.length === 0) {
        setAnswer("По вашему запросу ничего не найдено");
        setSources([]);
        return;
      }

      // 🔥 ГРУППИРУЕМ по документам
      const grouped = chunks.reduce((acc: any, c: any) => {
        if (!acc[c.file_id]) acc[c.file_id] = [];
        acc[c.file_id].push(c);
        return acc;
      }, {});

      // 🔥 БЕРЕМ TOP-K для каждого документа
      const preparedSources = Object.entries(grouped).map(
        ([fileId, arr]: any) => {
          const top = arr
            .sort((a: any, b: any) => b.score - a.score)
            .slice(0, TOP_K);

          return {
            id: fileId,
            highlights: top,
            preview: top[0]?.chunk ?? ""
          };
        }
      );

      setSources(preparedSources);

      // 🔥 LLM контекст (оставляем как раньше)
      const contextText = chunks
        .map((c: any) => c.chunk ?? "")
        .join("\n\n");

      const llmAnswer = await askLLM(contextText, searchQuery);
      setAnswer(llmAnswer);

      saveCache(searchQuery, {
        answer: llmAnswer,
        sources: preparedSources
      });

    } catch (err) {
      console.error(err);
      setAnswer("Ошибка при выполнении поиска");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSearch = (searchQuery: string) => {
    setSearchParams({ q: searchQuery });
  };

  useEffect(() => {
    const q = searchParams.get("q");
    if (!q) return;

    setQuery(q);
    runSearch(q);
  }, [searchParams, runSearch]);

  return (
    <div className="query-page">
      <div className="search-container">
        <SearchBar
          value={query}
          onChange={setQuery}
          onSearch={handleSearch}
        />
      </div>

      <div className="results-container">
        {loading && (
          <div className="loading-indicator">
            <p>🔍 Ищем документы...</p>
            <p>🤖 Генерируем ответ...</p>
          </div>
        )}

        {answer && !loading && (
          <div className="answer-section">
            <LLMAnswer text={answer} />
          </div>
        )}

        {sources.length > 0 && !loading && (
          <div className="sources-section">
            <SourcesList
              sources={sources.map((s: any, index: number) => ({
                id: s.id,
                title: `Документ ${s.id.slice(0, 8)}...`,
                description: s.preview.slice(0, 150) + "...",
                tag: `Top ${s.highlights.length}`
              }))}

              onSourceClick={(s) =>
                navigate("/document", {
                  state: {
                    fileId: s.id,
                    highlights: sources.find(src => src.id === s.id)?.highlights
                  }
                })
              }
            />
          </div>
        )}
      </div>
    </div>
  );
};