"use client";

import React from "react";
import { Article } from "@/types/editorial";

interface ArticleSelectorProps {
  articles: Article[];
  selectedArticleId: string;
  onSelectArticle: (id: string) => void;
}

export const ArticleSelector: React.FC<ArticleSelectorProps> = ({
  articles,
  selectedArticleId,
  onSelectArticle,
}) => {
  return (
    <div className="w-full bg-primary border-b border-border py-3 px-4 sticky top-16 z-40 backdrop-blur-md">
      <div className="max-w-4xl mx-auto flex items-center space-x-2 overflow-x-auto no-scrollbar pb-1">
        {articles.map((article, index) => {
          const isSelected = article.id === selectedArticleId;
          return (
            <button
              key={article.id}
              onClick={() => onSelectArticle(article.id)}
              className={`flex-shrink-0 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 flex items-center space-x-2 border ${
                isSelected
                  ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                  : "bg-surface text-main border-border hover:border-blue-400 hover:bg-black/5 dark:hover:bg-white/5"
              }`}
            >
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                isSelected ? "bg-white/20 text-white" : "bg-black/5 dark:bg-white/10 text-muted"
              }`}>
                {index + 1}
              </span>
              <span className="truncate max-w-[160px] sm:max-w-[220px]">
                {article.topicTag}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
