import { NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";
import { ContextDefinition, GlobalDefinition } from "@/types/editorial";
import { MOCK_EDITION } from "@/data/mockEditorials";

const globalDefinitionSchema = {
  type: Type.OBJECT,
  properties: {
    word: {
      type: Type.STRING,
      description: "The searched word, idiom, or phrase properly formatted",
    },
    phonetic: {
      type: Type.STRING,
      description: "IPA phonetic pronunciation, e.g. /səˈɡeɪ.ʃəs/",
    },
    partOfSpeech: {
      type: Type.STRING,
      enum: ["noun", "verb", "adjective", "adverb", "idiom", "phrasal verb", "latin maxim"],
      description: "Primary grammatical category",
    },
    contextualMeaning: {
      type: Type.STRING,
      description: "Nuanced usage in formal, academic, or editorial writing",
    },
    generalMeaning: {
      type: Type.STRING,
      description: "Standard, clear dictionary definition",
    },
    synonyms: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "4-5 relevant synonyms",
    },
    antonyms: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "2-4 relevant antonyms",
    },
    exampleSentence: {
      type: Type.STRING,
      description: "A fresh, clear usage example sentence",
    },
  },
  required: [
    "word",
    "phonetic",
    "partOfSpeech",
    "contextualMeaning",
    "generalMeaning",
    "synonyms",
    "antonyms",
    "exampleSentence",
  ],
};

function findEditionOccurrences(query: string): GlobalDefinition["occurrences"] {
  const occurrences: GlobalDefinition["occurrences"] = [];
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`\\b${escaped}\\b`, "i");

  for (const article of MOCK_EDITION.articles) {
    for (const para of article.paragraphs) {
      if (regex.test(para.originalText)) {
        occurrences.push({
          articleId: article.id,
          articleTitle: article.title,
          date: MOCK_EDITION.displayDate,
          sentence: para.originalText,
        });
      }
    }
  }
  return occurrences;
}

function buildFallbackGlobalDefinition(
  query: string,
  occurrences: GlobalDefinition["occurrences"]
): GlobalDefinition & { _fallback?: boolean } {
  const lower = query.toLowerCase();

  for (const article of MOCK_EDITION.articles) {
    const match = article.vocabulary.find((v) => v.word.toLowerCase() === lower);
    if (match) {
      return {
        ...match,
        occurrences,
        _fallback: true,
      };
    }
  }

  return {
    word: query,
    phonetic: `/${lower}/`,
    partOfSpeech: query.includes(" ") ? "idiom" : "noun",
    contextualMeaning: `Formal or editorial usage of "${query}" in policy, governance, and analytical writing.`,
    generalMeaning: `Dictionary entry for "${query}". Configure a valid GEMINI_API_KEY in .env.local to retrieve live AI definitions, phonetics, and nuanced examples.`,
    synonyms: ["expression", "term", "concept"],
    antonyms: [],
    exampleSentence: `Understanding "${query}" helps readers unpack complex editorial arguments with precision.`,
    occurrences,
    _fallback: true,
  };
}

export async function POST(request: Request) {
  let query = "";
  let occurrences: GlobalDefinition["occurrences"] = [];

  try {
    const body = await request.json();
    query = typeof body?.query === "string" ? body.query.trim() : "";

    if (!query) {
      return NextResponse.json(
        { error: "Missing required field: query" },
        { status: 400 }
      );
    }

    occurrences = findEditionOccurrences(query);
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(buildFallbackGlobalDefinition(query, occurrences));
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `You are a comprehensive English dictionary and editorial vocabulary assistant.
Define the English word, idiom, or phrase: "${query}".

Provide:
1. word: Cleanly cased word or phrase
2. phonetic: IPA pronunciation
3. partOfSpeech: Strictly one of: noun, verb, adjective, adverb, idiom, phrasal verb, latin maxim
4. contextualMeaning: How "${query}" is typically used in formal, journalistic, or policy writing
5. generalMeaning: Standard clear dictionary definition
6. synonyms: 4-5 accurate synonyms
7. antonyms: 2-4 antonyms (or empty array if idiom/not applicable)
8. exampleSentence: A crisp, real-world usage example`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: globalDefinitionSchema,
        temperature: 0.2,
      },
    });

    const text = response.text;
    if (!text) {
      return NextResponse.json(buildFallbackGlobalDefinition(query, occurrences));
    }

    const parsed = JSON.parse(text) as ContextDefinition;
    const result: GlobalDefinition = {
      ...parsed,
      occurrences,
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error in /api/define-global:", error);
    return NextResponse.json(
      buildFallbackGlobalDefinition(query || "word", occurrences),
      { status: 200 }
    );
  }
}
