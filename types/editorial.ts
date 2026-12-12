export type PolityTopic = 'Supreme Court' | 'Federalism' | 'Parliament' | 'Elections' | 'Governance';
export type EconomyTopic = 'Monetary Policy' | 'Inflation' | 'Fiscal Deficit' | 'Trade' | 'Agriculture';
export type ITRating = 'Geopolitics' | 'Foreign Policy' | 'Defense' | 'Multilateralism';
export type EnvironmentTopic = 'Climate Change' | 'Renewable Energy' | 'Conservation' | 'Pollution';
export type GeneralTopic = 'Social Issues' | 'Education' | 'Healthcare' | 'Science & Tech';

export interface DailyEdition {
  date: string;
  displayDate: string;
  status: 'published' | 'draft' | 'fallback';
  articles: Article[];
  vocabularyIndex: GlobalDefinition[];
  metadata: {
    totalArticles: number;
    generatedAt: string;
    modelUsed: string;
  };
}

export interface Article {
  id: string;
  title: string;
  originalHeadline: string;
  sourceUrl: string;
  publishedAt: string;
  author?: string;
  topicTag: PolityTopic | EconomyTopic | ITRating | EnvironmentTopic | GeneralTopic;
  summaryHook: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  tone: string;
  estimatedReadTime: string;
  paragraphs: ParagraphBreakdown[];
  vocabulary: ContextDefinition[];
  quiz: QuizQuestion[];
}

export interface ParagraphBreakdown {
  index: number;
  originalText: string;
  simplifiedText: string;
  realWorldAnalogy: string;
  keyTakeaway: string;
  highlightTokens: string[];
}

export interface ContextDefinition {
  word: string;
  phonetic?: string;
  partOfSpeech: 'noun' | 'verb' | 'adjective' | 'adverb' | 'idiom' | 'phrasal verb' | 'latin maxim';
  contextualMeaning: string;
  generalMeaning: string;
  synonyms: string[];
  antonyms: string[];
  exampleSentence: string;
}

export interface GlobalDefinition extends ContextDefinition {
  occurrences: {
    articleId: string;
    articleTitle: string;
    date: string;
    sentence: string;
  }[];
}

export interface QuizQuestion {
  id: string;
  questionNumber: number;
  questionType: 'Main Idea' | 'Inference' | 'Tone & Stance' | 'Vocabulary in Context' | 'Factual / Logical';
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  relatedParagraphIndex?: number;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'sepia';
  fontSize: 'sm' | 'base' | 'lg' | 'xl';
  viewMode: 'interleaved' | 'original' | 'split';
}

export interface QuizSessionState {
  articleId: string;
  answers: Record<number, number>;
  isSubmitted: boolean;
  score: number;
}
