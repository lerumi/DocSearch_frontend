// src/components/SourcesList.tsx
import React from "react";
import { SourceItem } from "./SourceItem";
import type { Source } from "../types/source";

type SourcesListProps = {
  sources: Source[];
  onSourceClick: (source: Source) => void;
};

export const SourcesList: React.FC<SourcesListProps> = ({
  sources,
  onSourceClick,
}) => {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700">Источники</h3>
      {sources.map((s) => (
        <SourceItem key={s.id} source={s} onClick={onSourceClick} />
      ))}
    </div>
  );
};
