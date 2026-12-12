"use client";

import React, { useEffect, useRef, useState } from "react";
import { ContextDefinition } from "@/types/editorial";

interface ContextWordDrawerProps {
  word: string;
  sentence: string;
  isOpen: boolean;
  onClose: () => void;
  onViewGlobal?: (word: string) => void;
}

export const ContextWordDrawer: React.FC<ContextWordDrawerProps> = ({
  word,
  sentence,
  isOpen,
  onClose,
  onViewGlobal,
}) => {
  const [definition, setDefinition] = useState<ContextDefinition | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Swipe-down-to-dismiss (>100px threshold, Design System §4)
  const touchStartY = useRef<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartY.current === null) return;
    const dy = e.touches[0].clientY - touchStartY.current;
    if (dy > 0) setDragOffset(dy);
  };
  const handleTouchEnd = () => {
    if (dragOffset > 100) onClose();
    setDragOffset(0);
    touchStartY.current = null;
  };

  useEffect(() => {
    if (isOpen && word) {
      const fetchDefinition = async () => {
        setLoading(true);
        setError(null);
        try {
          const response = await fetch("/api/define-context", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ word, sentence }),
          });
          if (!response.ok) throw new Error("Failed to fetch definition");
          const data = await response.json();
          setDefinition(data);
        } catch (err) {
          setError("Could not load definition. Please try again.");
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      fetchDefinition();
    }
  }, [isOpen, word, sentence]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={onClose}
      />

      {/* Drawer Container */}
      <div
        className="relative w-full max-w-lg bg-surface rounded-t-2xl sm:rounded-2xl shadow-xl overflow-hidden transform transition-transform animate-slideUp sm:animate-zoomIn p-0 max-h-[85vh] overflow-y-auto"
        style={dragOffset > 0 ? { transform: `translateY(${dragOffset}px)` } : undefined}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Mobile Drag Handle */}
        <div className="flex justify-center sm:hidden pt-2 pb-1">
          <div className="w-12 h-1.5 bg-gray-300 dark:bg-gray-700 rounded-full" />
        </div>
        <div className="p-6">
          {loading ? (
            <div className="py-12 flex flex-col items-center justify-center space-y-4">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
              <p className="text-sm text-muted animate-pulse">Defining "{word}" in context...</p>
            </div>
          ) : error ? (
            <div className="py-8 text-center">
              <p className="text-red-500 mb-4">{error}</p>
              <button onClick={onClose} className="px-4 py-2 bg-surface border border-border rounded-lg text-sm font-medium">Close</button>
            </div>
          ) : definition ? (
            <DefinitionContent definition={definition} onClose={onClose} onViewGlobal={onViewGlobal} />
          ) : null}
        </div>
      </div>
    </div>
  );
};

const DefinitionContent: React.FC<{ definition: ContextDefinition; onClose: () => void; onViewGlobal?: (word: string) => void }> = ({ definition, onClose, onViewGlobal }) => (
  <>
    <div className="flex items-baseline justify-between mb-4">
      <div>
        <h2 className="text-2xl font-serif font-bold text-main">{definition.word}</h2>
        <div className="flex items-center space-x-2 mt-1">
          <span className="px-2 py-0.5 text-[10px] font-bold uppercase bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded">
            {definition.partOfSpeech}
          </span>
          {definition.phonetic && <span className="text-sm text-muted font-mono">{definition.phonetic}</span>}
        </div>
      </div>
      <button onClick={onClose} className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors">
        <svg className="w-5 h-5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
    <div className="space-y-5">
      <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-100 dark:border-amber-900/50">
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-1.5">In This Context</h3>
        <p className="text-main leading-relaxed">{definition.contextualMeaning}</p>
      </div>
      <div>
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-muted mb-1.5">General Definition</h3>
        <p className="text-sm text-main/90 leading-relaxed">{definition.generalMeaning}</p>
      </div>
      {((definition.synonyms?.length ?? 0) > 0 || (definition.antonyms?.length ?? 0) > 0) && (
        <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-border">
          {(definition.synonyms?.length ?? 0) > 0 && (
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-muted mb-2">Synonyms</h3>
              <div className="flex flex-wrap gap-1.5">
                {definition.synonyms.map((s) => (
                  <span key={s} className="px-2.5 py-1 text-xs font-medium rounded-full bg-green-50 dark:bg-green-950/40 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-900/60">{s}</span>
                ))}
              </div>
            </div>
          )}
          {(definition.antonyms?.length ?? 0) > 0 && (
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-muted mb-2">Antonyms</h3>
              <div className="flex flex-wrap gap-1.5">
                {definition.antonyms.map((a) => (
                  <span key={a} className="px-2.5 py-1 text-xs font-medium rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900/60">{a}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      <div className="pt-4 border-t border-border">
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-muted mb-1.5">Usage Example</h3>
        <p className="text-sm text-main italic leading-relaxed">&ldquo;{definition.exampleSentence}&rdquo;</p>
      </div>
    </div>
    <div className="mt-8">
      <button onClick={() => onViewGlobal?.(definition.word)} className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm flex items-center justify-center space-x-2">
        <span>View in Global Dictionary</span>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
      </button>
    </div>
  </>
);
