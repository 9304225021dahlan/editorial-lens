"use client";

import React, { useState, useEffect, useCallback } from "react";
import { GlobalDefinition } from "@/types/editorial";

interface GlobalDictionaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
}

export const GlobalDictionaryModal: React.FC<GlobalDictionaryModalProps> = ({
  isOpen,
  onClose,
  initialQuery = "",
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [result, setResult] = useState<GlobalDefinition | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await fetch("/api/define-global", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: searchQuery }),
      });
      if (!response.ok) throw new Error("Search failed");
      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError("Failed to find definition. Please try another word.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Sync with initialQuery when the modal opens (drawer "View in Global Dictionary" / Navbar with preset query);
  // reset stale results when reopened with no preset query.
  useEffect(() => {
    if (!isOpen) return;
    if (initialQuery) {
      setQuery(initialQuery);
      handleSearch(initialQuery);
    } else {
      setResult(null);
      setError(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-surface rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-zoomIn">
        <div className="p-4 border-b border-border bg-primary/50">
          <div className="relative">
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch(query)}
              placeholder="Search for any word or phrase..."
              className="w-full pl-10 pr-4 py-3 bg-surface border border-border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-main"
            />
            <svg className="absolute left-3 top-3.5 w-5 h-5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <button onClick={() => handleSearch(query)} className="absolute right-2 top-2 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-semibold">Search</button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          {loading ? (
            <div className="py-20 text-center flex flex-col items-center">
              <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-muted">Searching global editorial index...</p>
            </div>
          ) : result ? (
            <DictionaryResult result={result} />
          ) : error ? (
            <div className="py-20 text-center">
              <p className="text-red-500 mb-2">{error}</p>
              <p className="text-sm text-muted">Try searching for words like "hawkish", "subverts", or "mandate".</p>
            </div>
          ) : (
            <div className="py-20 text-center opacity-40">
              <p className="text-lg font-medium text-muted">Search the Editorial Dictionary</p>
            </div>
          )}
        </div>
        <div className="p-4 border-t border-border bg-primary/50 flex justify-end">
          <button onClick={onClose} className="px-6 py-2 bg-surface border border-border rounded-xl text-sm font-semibold hover:bg-black/5 transition-colors">Close</button>
        </div>
      </div>
    </div>
  );
};

const DictionaryResult: React.FC<{ result: GlobalDefinition }> = ({ result }) => (
  <div className="space-y-6">
    <div>
      <h2 className="text-3xl font-serif font-bold text-main">{result.word}</h2>
      <div className="flex items-center space-x-2 mt-1">
        <span className="px-2 py-0.5 text-xs font-bold uppercase bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded">{result.partOfSpeech}</span>
        {result.phonetic && <span className="text-base text-muted font-mono">{result.phonetic}</span>}
      </div>
    </div>
    <div className="grid gap-6">
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted mb-2">Definition</h3>
        <p className="text-main text-lg leading-relaxed">{result.generalMeaning}</p>
      </div>
      <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50">
        <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 mb-2">Editorial Context</h3>
        <p className="text-main leading-relaxed">{result.contextualMeaning}</p>
      </div>
      {((result.synonyms?.length ?? 0) > 0 || (result.antonyms?.length ?? 0) > 0) && (
        <div className="grid sm:grid-cols-2 gap-4">
          {(result.synonyms?.length ?? 0) > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted mb-2">Synonyms</h3>
              <div className="flex flex-wrap gap-1.5">
                {result.synonyms.map((s) => (
                  <span key={s} className="px-2.5 py-1 text-xs font-medium rounded-full bg-green-50 dark:bg-green-950/40 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-900/60">{s}</span>
                ))}
              </div>
            </div>
          )}
          {(result.antonyms?.length ?? 0) > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted mb-2">Antonyms</h3>
              <div className="flex flex-wrap gap-1.5">
                {result.antonyms.map((a) => (
                  <span key={a} className="px-2.5 py-1 text-xs font-medium rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900/60">{a}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      {result.exampleSentence && (
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted mb-1.5">Usage Example</h3>
          <p className="text-sm text-main italic leading-relaxed">&ldquo;{result.exampleSentence}&rdquo;</p>
        </div>
      )}
      {result.occurrences && result.occurrences.length > 0 && (
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted mb-3">Recent Occurrences</h3>
          <div className="space-y-3">
            {result.occurrences.map((occ, idx) => (
              <div key={idx} className="p-3 rounded-lg border border-border bg-primary/30">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase">{occ.articleTitle}</span>
                  <span className="text-[10px] text-muted">{occ.date}</span>
                </div>
                <p className="text-xs text-main italic">"{occ.sentence}"</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  </div>
);
