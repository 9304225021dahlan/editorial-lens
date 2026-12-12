import { NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";
import { ContextDefinition } from "@/types/editorial";
import { MOCK_EDITION } from "@/data/mockEditorials";

const contextDefinitionSchema = {
  type: Type.OBJECT,
  properties: {
    word: {
      type: Type.STRING,
      description: "The target word or phrase normalized cleanly",
    },
    phonetic: {
      type: Type.STRING,
      description: "IPA phonetic pronunciation, e.g. /ˈhɔː.kɪʃ/",
    },
    partOfSpeech: {
      type: Type.STRING,
      enum: ["noun", "verb", "adjective", "adverb", "idiom", "phrasal verb", "latin maxim"],
      description: "Part of speech of the word as used in the sentence",
    },
    contextualMeaning: {
      type: Type.STRING,
      description: "Precise meaning of the word specifically in the context of the given editorial sentence",
    },
    generalMeaning: {
      type: Type.STRING,
      description: "Standard dictionary meaning of the word",
    },
    synonyms: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "3-4 contextual synonyms",
    },
    antonyms: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "2-3 antonyms",
    },
    exampleSentence: {
      type: Type.STRING,
      description: "A fresh, crisp real-world example sentence using the word naturally",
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

function buildFallbackDefinition(word: string, sentence: string): ContextDefinition & { _fallback?: boolean } {
  const lowerWord = word.toLowerCase();

  for (const article of MOCK_EDITION.articles) {
    const match = article.vocabulary.find(
      (v) => v.word.toLowerCase() === lowerWord
    );
    if (match) {
      return { ...match, _fallback: true };
    }
  }

  const trimmedSentence = sentence
    ? sentence.length > 160
      ? sentence.slice(0, 157) + "..."
      : sentence
    : "";

  return {
    word,
    phonetic: `/${lowerWord}/`,
    partOfSpeech: "noun",
    contextualMeaning: trimmedSentence
      ? `As used in "${trimmedSentence}", "${word}" carries a formal editorial sense integral to the author's argument.`
      : `Contextual definition for "${word}" in editorial discourse.`,
    generalMeaning: `Standard English lexical entry for "${word}". Add a valid GEMINI_API_KEY in .env.local for live AI-powered contextual definitions.`,
    synonyms: ["notable", "relevant", "significant"],
    antonyms: ["unrelated", "minor"],
    exampleSentence: `Careful readers analyze how "${word}" shapes the tone of an editorial paragraph.`,
    _fallback: true,
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rawWord = typeof body?.word === "string" ? body.word.trim() : "";
    const sentence = typeof body?.sentence === "string" ? body.sentence.trim() : "";

    if (!rawWord) {
      return NextResponse.json(
        { error: "Missing required field: word" },
        { status: 400 }
      );
    }

    const cleanWord = rawWord.replace(/^[^a-zA-Z0-9'-]+|[^a-zA-Z0-9'-]+$/g, "") || rawWord;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(buildFallbackDefinition(cleanWord, sentence));
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `You are an expert English lexicographer and editorial reading coach for UPSC/GRE-level newspaper editorials.
Analyze the target word "${cleanWord}" in the exact context of this sentence:
"${sentence}"

Provide:
1. The clean base/target word
2. Accurate IPA phonetic transcription
3. Exact partOfSpeech matching how it functions in that sentence (choose strictly from: noun, verb, adjective, adverb, idiom, phrasal verb, latin maxim)
4. contextualMeaning: Clear, insightful explanation of what "${cleanWord}" means specifically in this sentence
5. generalMeaning: Concise standard dictionary definition
6. synonyms: 3-4 strong synonyms
7. antonyms: 2-3 clear antonyms (or empty array if none apply)
8. exampleSentence: A fresh, real-world news or policy example sentence using "${cleanWord}"`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: contextDefinitionSchema,
        temperature: 0.2,
      },
    });

    const text = response.text;
    if (!text) {
      return NextResponse.json(buildFallbackDefinition(cleanWord, sentence));
    }

    const parsed = JSON.parse(text) as ContextDefinition;
    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Error in /api/define-context:", error);
    try {
      const clonedText = "";
      void clonedText;
    } catch {
      // ignore
    }
    return NextResponse.json(
      buildFallbackDefinition("word", ""),
      { status: 200 }
    );
  }
}
