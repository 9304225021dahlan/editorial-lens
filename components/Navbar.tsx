"use client";

import React from "react";

interface NavbarProps {
  theme: 'light' | 'dark' | 'sepia';
  onThemeChange: (theme: 'light' | 'dark' | 'sepia') => void;
  fontSize: 'sm' | 'base' | 'lg' | 'xl';
  onFontSizeChange: (size: 'sm' | 'base' | 'lg' | 'xl') => void;
  readingProgress: number; // 0 to 100
  onOpenDictionary?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onThemeChange,
  fontSize,
  onFontSizeChange,
  readingProgress,
  onOpenDictionary,
}) => {
  const nextTheme = theme === 'light' ? 'sepia' : theme === 'sepia' ? 'dark' : 'light';

  const cycleFontSize = () => {
    const sizes: ('sm' | 'base' | 'lg' | 'xl')[] = ['sm', 'base', 'lg', 'xl'];
    const currentIndex = sizes.indexOf(fontSize);
    const nextIndex = (currentIndex + 1) % sizes.length;
    onFontSizeChange(sizes[nextIndex]);
  };

  return (
    <header className="sticky top-0 z-50 bg-primary/90 backdrop-blur-md border-b border-border transition-colors duration-200">
      {/* Reading Progress Bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-transparent">
        <div
          className="h-full bg-blue-600 dark:bg-blue-500 transition-all duration-150"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center space-x-2">
          <span className="text-xl font-bold tracking-tight text-main font-serif">
            Editorial<span className="text-blue-600 dark:text-blue-400">Lens</span>
          </span>
          <span className="hidden sm:inline-block px-2 py-0.5 text-xs font-medium bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 rounded-full">
            The Hindu Daily
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Dictionary Search Trigger */}
          <button
            onClick={onOpenDictionary}
            className="px-2.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg bg-surface text-main border border-border hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center space-x-1.5"
            title="Global Dictionary"
          >
            <svg className="w-4 h-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span className="hidden md:inline">Dictionary</span>
          </button>

          {/* Font Size Toggle (A- / A+) */}
          <button
            onClick={cycleFontSize}
            className="px-2.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg bg-surface text-main border border-border hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            title={`Font Size: ${fontSize.toUpperCase()}`}
          >
            A<span className="text-[10px] ml-0.5 font-normal opacity-70">({fontSize})</span>
          </button>

          {/* Theme Switcher */}
          <button
            onClick={() => onThemeChange(nextTheme)}
            className="px-2.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg bg-surface text-main border border-border hover:bg-black/5 dark:hover:bg-white/5 transition-colors capitalize flex items-center space-x-1"
            title={`Current theme: ${theme}`}
          >
            <span>
              {theme === 'light' ? '☀️' : theme === 'sepia' ? '📜' : '🌙'}
            </span>
            <span className="hidden md:inline capitalize">{theme}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
