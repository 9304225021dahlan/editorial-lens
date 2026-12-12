"use client";

import React, { useState, useEffect } from "react";
import type { DailyEdition } from "@/types/editorial";
import { Navbar } from "./Navbar";
import { ArticleSelector } from "./ArticleSelector";
import { EditorialReader } from "./EditorialReader";

interface HomeClientProps {
  edition: DailyEdition;
  isLive: boolean;
}

export const HomeClient: React.FC<HomeClientProps> = ({ edition, isLive }) => {
  const [selectedArticleId, setSelectedArticleId] = useState<string>(
    edition.articles[0]?.id ?? ""
  );
  const [theme, setTheme] = useState<"light" | "dark" | "sepia">("light");
  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg" | "xl">("lg");
  const [readingProgress, setReadingProgress] = useState<number>(0);
  const [isGlobalDictionaryOpen, setIsGlobalDictionaryOpen] = useState(false);

  // Load preferences from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("editorial_lens_theme") as
      | "light"
      | "dark"
      | "sepia";
    const savedFontSize = localStorage.getItem("editorial_lens_fontsize") as
      | "sm"
      | "base"
      | "lg"
      | "xl";

    if (savedTheme) setTheme(savedTheme);
    if (savedFontSize) setFontSize(savedFontSize);
  }, []);

  // Save preferences and update document class for theme
  useEffect(() => {
    localStorage.setItem("editorial_lens_theme", theme);
    const root = document.documentElement;
    root.classList.remove("dark", "sepia", "light");
    root.classList.add(theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("editorial_lens_fontsize", fontSize);
  }, [fontSize]);

  // Scroll progress listener
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setReadingProgress(Math.min(100, Math.max(0, progress)));
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentArticle =
    edition.articles.find((a) => a.id === selectedArticleId) ||
    edition.articles[0];

  return (
    <div className={`min-h-screen bg-primary text-main transition-colors duration-200 ${theme}`}>
      {/* Navbar */}
      <Navbar
        theme={theme}
        onThemeChange={setTheme}
        fontSize={fontSize}
        onFontSizeChange={setFontSize}
        readingProgress={readingProgress}
        onOpenDictionary={() => setIsGlobalDictionaryOpen(true)}
      />

      {/* Edition source badge */}
      <div className="max-w-4xl mx-auto px-4 pt-4">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold rounded-full border ${
            isLive
              ? "bg-green-50 dark:bg-green-950/40 text-green-700 dark:text-green-300 border-green-200 dark:border-green-900/60"
              : "bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-900/50"
          }`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${isLive ? "bg-green-500" : "bg-amber-500"}`} />
          {isLive ? `Live Edition — ${edition.displayDate}` : "Sample Edition"}
        </span>
      </div>

      {/* Article Selector Carousel / Pills */}
      <ArticleSelector
        articles={edition.articles}
        selectedArticleId={selectedArticleId}
        onSelectArticle={setSelectedArticleId}
      />

      {/* Main Editorial Reader View */}
      <main className="pb-24">
        {currentArticle && (
          <EditorialReader
            article={currentArticle}
            fontSize={fontSize}
            isDictionaryOpen={isGlobalDictionaryOpen}
            onCloseDictionary={() => setIsGlobalDictionaryOpen(false)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-border text-center text-xs text-muted">
        <p>EditorialLens • Mobile-First Editorial Companion for The Hindu</p>
        <p className="mt-1">Built with Next.js App Router, TypeScript & Tailwind CSS</p>
      </footer>
    </div>
  );
};
