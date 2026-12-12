# EditorialLens — Strict TypeScript Data Contracts (DATA_CONTRACTS)

**Version:** 1.0.0  
**Status:** Approved for Blueprint  

---

## 1. Overview
All data moving through the EditorialLens pipeline, Upstash Redis cache, and frontend components must strictly adhere to the TypeScript interfaces defined in `lib/types/index.ts`.

---

## 2. Complete Type Definitions (`lib/types/index.ts`)

```typescript
/**
 * Root daily edition object stored in Upstash Redis under key: edition:YYYY-MM-DD
 */
export interface DailyEdition {
  date: string; // ISO format "YYYY-MM-DD"
  displayDate: string; // e.g. "October 24, 2026"
  status: 'published' | 'draft' | 'fallback';
  articles: Article[];
  vocabularyIndex: GlobalDefinition[];
  metadata: {
    totalArticles: number;
    generatedAt: string; // ISO timestamp
    modelUsed: string; // e.g., "gemini-1.5-flash"
  };
}

/**
 * Single editorial article breakdown
 */
export interface Article {
  id: string; // slug / unique identifier (e.g., "supreme-court-federalism-tussle")
  title: string;
  originalHeadline: string;
  sourceUrl: string;
  publishedAt: string;
  author?: string;
  topicTag: PolityTopic | EconomyTopic | ITRating | EnvironmentTopic | GeneralTopic;
  summaryHook: string; // 2-sentence summary
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  tone: string; // e.g., "Cautiously Optimistic", "Critical", "Analytical"
  estimatedReadTime: string; // e.g., "4 min read"
  paragraphs: ParagraphBreakdown[];
  vocabulary: ContextDefinition[];
  quiz: QuizQuestion[];
}

export type PolityTopic = 'Supreme Court' | 'Federalism' | 'Parliament' | 'Elections' | 'Governance';
export type EconomyTopic = 'Monetary Policy' | 'Inflation' | 'Fiscal Deficit' | 'Trade' | 'Agriculture';
export type ITRating = 'Geopolitics' | 'Foreign Policy' | 'Defense' | 'Multilateralism';
export type EnvironmentTopic = 'Climate Change' | 'Renewable Energy' | 'Conservation' | 'Pollution';
export type GeneralTopic = 'Social Issues' | 'Education' | 'Healthcare' | 'Science & Tech';

/**
 * Paragraph breakdown pairing original text with AI simplification & real-world analogy
 */
export interface ParagraphBreakdown {
  index: number;
  originalText: string;
  simplifiedText: string; // Grade 8 plain English explanation
  realWorldAnalogy: string; // Concrete real-world or historical policy example
  keyTakeaway: string; // 1-line bullet point
  highlightTokens: string[]; // Vocabulary words present in this paragraph
}

/**
 * Contextual vocabulary definition for an article
 */
export interface ContextDefinition {
  word: string;
  phonetic?: string;
  partOfSpeech: 'noun' | 'verb' | 'adjective' | 'adverb' | 'idiom' | 'phrasal verb' | 'latin maxim';
  contextualMeaning: string; // Exactly how it is used in this specific editorial
  generalMeaning: string; // Standard dictionary definition
  synonyms: string[];
  antonyms: string[];
  exampleSentence: string;
}

/**
 * Global dictionary entry aggregated across all daily editions
 */
export interface GlobalDefinition extends ContextDefinition {
  occurrences: {
    articleId: string;
    articleTitle: string;
    date: string;
    sentence: string;
  }[];
}

/**
 * Multiple-Choice Comprehension Question (8-10 per article)
 */
export interface QuizQuestion {
  id: string;
  questionNumber: number;
  questionType: 'Main Idea' | 'Inference' | 'Tone & Stance' | 'Vocabulary in Context' | 'Factual / Logical';
  question: string;
  options: string[]; // Exactly 4 options [A, B, C, D]
  correctAnswerIndex: number; // 0 to 3
  explanation: string; // Pedagogical explanation citing paragraph index
  relatedParagraphIndex?: number;
}

/**
 * User reading preferences stored in localStorage
 */
export interface UserPreferences {
  theme: 'light' | 'dark' | 'sepia';
  fontSize: 'sm' | 'base' | 'lg' | 'xl';
  viewMode: 'interleaved' | 'original' | 'split';
}

/**
 * User quiz session state
 */
export interface QuizSessionState {
  articleId: string;
  answers: Record<number, number>; // questionIndex -> selectedOptionIndex
  isSubmitted: boolean;
  score: number;
}
```
