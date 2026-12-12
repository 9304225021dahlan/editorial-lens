"use client";

import React, { useState } from "react";
import { QuizQuestion, QuizSessionState } from "@/types/editorial";

export const QuizModule: React.FC<{ articleId: string; questions: QuizQuestion[] }> = ({ articleId, questions }) => {
  const [session, setSession] = useState<QuizSessionState>({ articleId, answers: {}, isSubmitted: false, score: 0 });

  const handleSelect = (qNum: number, oIdx: number) => {
    if (!session.isSubmitted) setSession(p => ({ ...p, answers: { ...p.answers, [qNum]: oIdx } }));
  };

  const handleSubmit = () => {
    const score = questions.reduce((acc, q) => acc + (session.answers[q.questionNumber] === q.correctAnswerIndex ? 1 : 0), 0);
    setSession(p => ({ ...p, isSubmitted: true, score }));
  };

  const answeredCount = questions.filter(q => session.answers[q.questionNumber] !== undefined).length;
  const allAnswered = answeredCount === questions.length;

  return (
    <div className="mt-16 p-6 sm:p-10 rounded-3xl bg-surface border border-border">
      <div className="flex justify-between mb-8">
        <h3 className="text-2xl font-serif font-bold">Comprehension Mastery</h3>
        {session.isSubmitted && <div className="text-right"><span className="text-3xl font-bold text-blue-600">{session.score}/{questions.length}</span></div>}
      </div>
      <div className="space-y-10">
        {questions.map((q, idx) => (
          <div key={q.id}>
            <div className="flex space-x-4 mb-4">
              <span className="w-8 h-8 flex items-center justify-center rounded-full bg-primary border text-sm font-bold">{idx+1}</span>
              <div>
                <span className="text-[10px] font-bold uppercase text-blue-600 bg-blue-50 px-2 rounded">{q.questionType}</span>
                <p className="text-lg font-medium">{q.question}</p>
              </div>
            </div>
            <div className="grid gap-3 ml-12">
              {q.options.map((opt, oIdx) => {
                const sel = session.answers[q.questionNumber] === oIdx;
                const corr = q.correctAnswerIndex === oIdx;
                let cls = "bg-primary/40 border-border";
                if (session.isSubmitted) cls = corr ? "bg-green-50 border-green-500" : (sel ? "bg-red-50 border-red-500" : "opacity-50");
                else if (sel) cls = "bg-blue-50 border-blue-500 shadow-sm";
                return (
                  <button key={oIdx} disabled={session.isSubmitted} onClick={() => handleSelect(q.questionNumber, oIdx)} className={`text-left p-4 rounded-xl border transition-all ${cls}`}>
                    <span className="text-sm sm:text-base">{opt}</span>
                  </button>
                );
              })}
            </div>
            {session.isSubmitted && <div className="mt-4 ml-12 p-4 bg-primary/50 rounded-xl text-sm"><span className="font-bold">Explanation:</span> {q.explanation}</div>}
          </div>
        ))}
      </div>
      <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
        {!session.isSubmitted ? (
          <>
            <p className="text-sm text-muted">{answeredCount}/{questions.length} answered{!allAnswered ? " — answer all questions to submit" : ""}</p>
            <button onClick={handleSubmit} disabled={!allAnswered} className={`px-10 py-3 rounded-xl font-bold ${allAnswered ? "bg-blue-600 text-white" : "bg-gray-200 text-muted cursor-not-allowed"}`}>Submit Quiz</button>
          </>
        ) : (
          <button onClick={() => setSession({ articleId, answers: {}, isSubmitted: false, score: 0 })} className="px-8 py-3 bg-surface border rounded-xl font-bold">Retry Quiz</button>
        )}
      </div>
    </div>
  );
};
