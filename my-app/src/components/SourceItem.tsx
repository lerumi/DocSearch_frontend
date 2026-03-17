// src/components/SourceItem.tsx
import React from "react";
import type { Source } from "../types/source";

type SourceItemProps = {
  source: Source;
  onClick: (source: Source) => void;
};

export const SourceItem: React.FC<SourceItemProps> = ({ source, onClick }) => {
  return (
    <button
      onClick={() => onClick(source)}
      className="w-full rounded-xl border p-4 text-left hover:bg-gray-50 transition"
    >
      <div className="flex items-center justify-between">
        <h4 className="font-medium text-blue-600">{source.title}</h4>
        {source.tag && (
          <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs">
            {source.tag}
          </span>
        )}
      </div>
      <p className="mt-1 text-sm text-gray-600">{source.description}</p>
    </button>
  );
};
