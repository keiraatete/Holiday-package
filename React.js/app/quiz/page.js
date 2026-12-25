"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import subjects from "@/data/subjects";
import QuizQuestion from "@/components/QuizQuestion";
import ProgressBar from "@/components/ProgressBar";

function QuizContent() {
  const params = useSearchParams();
  const [selectedSubject, setSelectedSubject] = useState(params.get("subject") || "");
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const subject = subjects.find(s => s.id === selectedSubject);

  function select(qId, opt) {
    if (!submitted) setAnswers(prev => ({ ...prev, [qId]: opt }));
  }

  function submit() {
    if (!subject) return;
    let correct = 0;
    subject.questions.forEach(q => { if (answers[q.id] === q.answer) correct++; });
    const s = Math.round((correct / subject.questions.length) * 100);
    setScore(s);
    setSubmitted(true);
    const result = { subject: subject.name, score: s, date: new Date().toLocaleDateString(), correct, total: subject.questions.length };
    const history = JSON.parse(localStorage.getItem("quizHistory") || "[]");
    history.push(result);
    localStorage.setItem("quizHistory", JSON.stringify(history));
  }

  function reset() { setAnswers({}); setSubmitted(false); setScore(0); }

  return (
    <div>
      <h1 className="text-3xl font-bold text-violet-700 mb-6">🧠 Quiz</h1>
      {!selectedSubject ? (
        <div>
          <p className="mb-4 text-slate-600">Select a subject to start:</p>
          <div className="flex gap-4 flex-wrap">
            {subjects.map(s => (
              <button key={s.id} onClick={() => setSelectedSubject(s.id)}
                className="bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white px-6 py-3 rounded-xl shadow hover:from-fuchsia-500 hover:to-amber-400 transition-all duration-300 font-semibold">
                {s.name}
              </button>
            ))}
          </div>
        </div>
      ) : !subject ? <p className="text-rose-500">Subject not found.</p> : (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-fuchsia-700">{subject.name}</h2>
            <button onClick={() => { setSelectedSubject(""); reset(); }} className="text-sm text-violet-600 underline hover:text-amber-500 transition-colors">Change Subject</button>
          </div>
          {!submitted && (
            <div className="mb-6 bg-white rounded-xl p-4 shadow border border-violet-100">
              <p className="text-sm text-slate-500 mb-2">Answered: {Object.keys(answers).length} / {subject.questions.length}</p>
              <ProgressBar value={Math.round((Object.keys(answers).length / subject.questions.length) * 100)} />
            </div>
          )}
          {submitted ? (
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-violet-100">
              <div className={`text-center py-4 rounded-xl mb-6 ${score >= 70 ? "bg-emerald-50" : "bg-rose-50"}`}>
                <p className="text-4xl font-extrabold mb-1" style={{ color: score >= 70 ? "#059669" : "#e11d48" }}>{score}%</p>
                <p className="text-slate-500">Correct: {subject.questions.filter(q => answers[q.id] === q.answer).length} / {subject.questions.length}</p>
              </div>
              <div className="space-y-3 mb-6">
                {subject.questions.map(q => (
                  <div key={q.id} className={`p-4 rounded-xl border-2 ${answers[q.id] === q.answer ? "border-emerald-300 bg-emerald-50" : "border-rose-300 bg-rose-50"}`}>
                    <p className="font-medium text-slate-700">{q.text}</p>
                    <p className="text-sm mt-1">Your answer: <span className="font-semibold">{answers[q.id] || "Not answered"}</span></p>
                    {answers[q.id] !== q.answer && <p className="text-sm text-emerald-700 mt-1">✓ Correct: <span className="font-semibold">{q.answer}</span></p>}
                  </div>
                ))}
              </div>
              <button onClick={reset} className="bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white px-6 py-2 rounded-xl hover:from-fuchsia-500 hover:to-amber-400 transition-all duration-300 font-semibold">
                Retake Quiz
              </button>
            </div>
          ) : (
            <div>
              {subject.questions.map(q => (
                <QuizQuestion key={q.id} question={q} selected={answers[q.id]} onSelect={select} />
              ))}
              <button onClick={submit} className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-8 py-3 rounded-xl shadow hover:from-emerald-500 hover:to-amber-400 transition-all duration-300 font-semibold mt-4">
                Submit Quiz ✓
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function QuizPage() {
  return (
    <Suspense fallback={<div className="text-center py-10 text-violet-600">Loading quiz...</div>}>
      <QuizContent />
    </Suspense>
  );
}
