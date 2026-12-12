"use client";

import React, { useState } from "react";
import { Article } from "@/types/editorial";
import { ParagraphCard } from "./ParagraphCard";
import { QuizModule } from "./QuizModule";
import { ContextWordDrawer } from "./ContextWordDrawer";
import { GlobalDictionaryModal } from "./GlobalDictionaryModal";

interface EditorialReaderProps {
  article: Article;
  fontSize: 'sm' | 'base' | 'lg' | 'xl';
  isDictionaryOpen?: boolean;
  onCloseDictionary?: () => void;
  dictionaryQuery?: string;
  onDictionaryQueryHandled?: () => void;
}

export const EditorialReader: React.FC<EditorialReaderProps> = ({
  article,
  fontSize,
  isDictionaryOpen = false,
  onCloseDictionary,
  dictionaryQuery = "",
  onDictionaryQueryHandled,
}) => {
  const [showAllPlainEnglish, setShowAllPlainEnglish] = useState(false);
  
  // Vocabulary Drawer State
  const [selectedToken, setSelectedToken] = useState<string | null>(null);
  const [tokenSentence, setTokenSentence] = useState("");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Global Dictionary Modal State (internal: opened from drawer footer; external: controlled by Navbar via page.tsx)
  const [internalDictionaryOpen, setInternalDictionaryOpen] = useState(false);
  const [internalDictionaryQuery, setInternalDictionaryQuery] = useState("");
  const effectiveDictionaryQuery = dictionaryQuery || internalDictionaryQuery;

  const handleTokenClick = (token: string, sentence: string) => {
    setSelectedToken(token);
    setTokenSentence(sentence);
    setIsDrawerOpen(true);
  };

  const handleViewGlobal = (word: string) => {
    setInternalDictionaryQuery(word);
    setIsDrawerOpen(false);
    setInternalDictionaryOpen(true);
  };

  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      {/* Article Header Metadata */}
      <div className="mb-8 pb-6 border-b border-border">
        {/* Topic Tag & Read Time */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 uppercase tracking-wider">
            {article.topicTag}
          </span>
          <div className="flex items-center space-x-3 text-xs text-muted font-medium">
            <span>⏱️ {article.estimatedReadTime}</span>
            <span>•</span>
            <span>Level: {article.difficulty}</span>
          </div>
        </div>

        {/* Headline */}
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-main leading-tight mb-4">
          {article.title}
        </h1>

        {/* Original Subhead / Headline */}
        <p className="text-sm sm:text-base font-medium text-muted italic mb-4">
          &ldquo;{article.originalHeadline}&rdquo;
        </p>

        {/* Summary Hook Card */}
        <div className="p-4 rounded-xl bg-surface border border-border shadow-xs">
          <h3 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">
            📌 Executive Summary Hook
          </h3>
          <p className="text-sm sm:text-base text-main leading-relaxed font-serif">
            {article.summaryHook}
          </p>
        </div>

        {/* Global Toggle for Plain English */}
        <div className="mt-6 flex items-center justify-between bg-surface/60 p-3 rounded-xl border border-border">
          <div className="text-xs text-muted">
            <span className="font-semibold text-main">Reading Mode:</span> Expand all explanations simultaneously or focus paragraph by paragraph.
          </div>
          <button
            onClick={() => setShowAllPlainEnglish(!showAllPlainEnglish)}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors shadow-xs"
          >
            {showAllPlainEnglish ? "Focus Mode" : "Show All Plain English"}
          </button>
        </div>
      </div>

      {/* Paragraph Breakdown List */}
      <div className="space-y-6">
        {article.paragraphs.map((para) => (
          <ParagraphCard
            key={para.index}
            paragraph={para}
            fontSize={fontSize}
            forceShowPlainEnglish={showAllPlainEnglish}
            onTokenClick={handleTokenClick}
          />
        ))}
      </div>

      {/* Post-article comprehension quiz */}
      <QuizModule key={article.id} articleId={article.id} questions={article.quiz} />

      {/* Tap-to-define vocabulary drawer */}
      {selectedToken && (
        <ContextWordDrawer
          word={selectedToken}
          sentence={tokenSentence}
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          onViewGlobal={handleViewGlobal}
        />
      )}

      {/* Global dictionary (opened from drawer footer or Navbar via page props) */}
      <GlobalDictionaryModal
        isOpen={isDictionaryOpen || internalDictionaryOpen}
        onClose={() => {
          setInternalDictionaryOpen(false);
          setInternalDictionaryQuery("");
          onCloseDictionary?.();
          onDictionaryQueryHandled?.();
        }}
        initialQuery={effectiveDictionaryQuery}
      />
    </article>
  );
};
