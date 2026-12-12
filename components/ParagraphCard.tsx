"use client";

import React, { useState } from "react";
import { ParagraphBreakdown } from "@/types/editorial";

interface ParagraphCardProps {
  paragraph: ParagraphBreakdown;
  fontSize: 'sm' | 'base' | 'lg' | 'xl';
  forceShowPlainEnglish: boolean;
  onTokenClick?: (token: string, sentence: string) => void;
}

export const ParagraphCard: React.FC<ParagraphCardProps> = ({
  paragraph,
  fontSize,
  forceShowPlainEnglish,
  onTokenClick,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const showExplanation = forceShowPlainEnglish || isExpanded;

  // Render original text with vocabulary tokens as inline tappable highlights (Design System §4)
  const renderHighlightedText = () => {
    const text = paragraph.originalText;
    const tokens = paragraph.highlightTokens ?? [];
    if (tokens.length === 0 || !onTokenClick) return text;
    const escaped = tokens
      .slice()
      .sort((a, b) => b.length - a.length)
      .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const parts = text.split(new RegExp(`(${escaped.join("|")})`, "gi"));
    const lowerTokens = new Set(tokens.map((t) => t.toLowerCase()));
    return parts.map((part, i) =>
      lowerTokens.has(part.toLowerCase()) ? (
        <button
          key={i}
          type="button"
          onClick={() => onTokenClick(part, text)}
          title={`Tap to define "${part}" in context`}
          className="px-0.5 rounded bg-highlight text-main underline decoration-dotted decoration-blue-600 dark:decoration-blue-400 underline-offset-2 cursor-pointer hover:bg-amber-200 dark:hover:bg-amber-900/60 transition-colors"
        >
          {part}
        </button>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      )
    );
  };

  // Font size mapping for body text
  const fontSizeClass = {
    sm: "text-sm",
    base: "text-base",
    lg: "text-lg",
    xl: "text-xl",
  }[fontSize];

  return (
    <div className="mb-6 group">
      {/* Original Paragraph Box */}
      <div className="relative p-5 rounded-2xl bg-surface border border-border shadow-xs transition-all hover:border-blue-300 dark:hover:border-blue-700">
        <div className="flex items-start justify-between mb-2">
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-black/5 dark:bg-white/10 text-muted">
            ¶ {paragraph.index}
          </span>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-1"
          >
            <span>{showExplanation ? "Hide Explanation" : "Plain English & Analogy"}</span>
            <svg
              className={`w-3.5 h-3.5 transition-transform duration-200 ${showExplanation ? "rotate-180" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {/* Original Text with highlighted vocabulary tokens */}
        <p className={`font-serif text-main leading-relaxed ${fontSizeClass}`}>
          {renderHighlightedText()}
        </p>
        {onTokenClick && (
          <p className="mt-1 text-[11px] text-muted italic">Tap a highlighted word to see its meaning in context.</p>
        )}

        {/* Highlighted tokens badge list */}
        {paragraph.highlightTokens && paragraph.highlightTokens.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5 pt-2 border-t border-border/60">
            <span className="text-[11px] text-muted self-center mr-1">Key terms:</span>
            {paragraph.highlightTokens.map((token) => (
              <button
                key={token}
                onClick={() => onTokenClick?.(token, paragraph.originalText)}
                className="px-2 py-0.5 text-[11px] font-medium bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 rounded-md border border-amber-200 dark:border-amber-900 hover:bg-amber-200 dark:hover:bg-amber-900 transition-colors cursor-help"
              >
                {token}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* AI Plain English & Analogy Dropdown Card */}
      {showExplanation && (
        <div className="mt-3 ml-2 sm:ml-6 p-4 sm:p-5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 shadow-xs transition-all animate-fadeIn">
          {/* Plain English Translation */}
          <div className="mb-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 mb-1 flex items-center space-x-1">
              <span>💡 Plain English Breakdown</span>
            </h4>
            <p className="text-sm sm:text-base text-main leading-relaxed">
              {paragraph.simplifiedText}
            </p>
          </div>

          {/* Real-World Analogy */}
          <div className="mb-3 pt-3 border-t border-blue-200/60 dark:border-blue-900/40">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-1 flex items-center space-x-1">
              <span>🌍 Real-World Analogy</span>
            </h4>
            <p className="text-sm text-main/90 italic leading-relaxed">
              &ldquo;{paragraph.realWorldAnalogy}&rdquo;
            </p>
          </div>

          {/* Key Takeaway */}
          <div className="pt-2 border-t border-blue-200/60 dark:border-blue-900/40 flex items-center justify-between text-xs font-medium text-muted">
            <span>✨ Takeaway: {paragraph.keyTakeaway}</span>
          </div>
        </div>
      )}
    </div>
  );
};
