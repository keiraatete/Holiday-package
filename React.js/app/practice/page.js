"use client";
import { useState } from "react";
import subjects from "@/data/subjects";

export default function PracticePage() {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("all");
  const [subjectFilter, setSubjectFilter] = useState("all");

  const allQuestions = subjects.flatMap(s => s.questions.map(q => ({ ...q, subject: s.name, subjectId: s.id })));

  const filtered = allQuestions.filter(q => {
    const matchSearch = q.text.toLowerCase().includes(search.toLowerCase());
    const matchDiff = difficulty === "all" || q.difficulty === difficulty;
    const matchSubject = subjectFilter === "all" || q.subjectId === subjectFilter;
    return matchSearch && matchDiff && matchSubject;
  });

  const diffColor = { easy: "bg-emerald-100 text-emerald-700", medium: "bg-amber-100 text-amber-700", hard: "bg-rose-100 text-rose-600" };

  return (
    <div>
      <h1 className="text-3xl font-bold text-violet-700 mb-2">✏️ Practice Questions</h1>
      <p className="text-slate-500 mb-6">Search and filter exam-style questions.</p>
      <div className="flex flex-wrap gap-3 mb-6">
        <input type="text" placeholder="🔍 Search questions..." value={search} onChange={e => setSearch(e.target.value)}
          className="border-2 border-violet-200 rounded-xl px-4 py-2 flex-1 min-w-48 focus:outline-none focus:border-fuchsia-400" />
        <select value={subjectFilter} onChange={e => setSubjectFilter(e.target.value)}
          className="border-2 border-violet-200 rounded-xl px-4 py-2 focus:outline-none focus:border-fuchsia-400">
          <option value="all">All Subjects</option>
          {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <select value={difficulty} onChange={e => setDifficulty(e.target.value)}
          className="border-2 border-violet-200 rounded-xl px-4 py-2 focus:outline-none focus:border-fuchsia-400">
          <option value="all">All Difficulties</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>
      <p className="text-slate-400 mb-4 text-sm">{filtered.length} question(s) found</p>
      <div className="space-y-4">
        {filtered.map((q, i) => (
          <div key={i} className="bg-white border-2 border-violet-100 rounded-xl p-5 shadow hover:shadow-md hover:border-fuchsia-200 transition-all duration-200">
            <div className="flex justify-between mb-2">
              <span className="text-sm text-fuchsia-600 font-semibold">{q.subject}</span>
              <span className={`text-xs px-3 py-1 rounded-full font-medium ${diffColor[q.difficulty]}`}>{q.difficulty}</span>
            </div>
            <p className="font-medium text-slate-700">{q.text}</p>
            <ul className="mt-2 text-sm text-slate-500 list-disc list-inside">
              {q.options.map(o => <li key={o}>{o}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
