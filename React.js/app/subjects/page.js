"use client";
import { useState } from "react";
import subjects from "@/data/subjects";
import SubjectCard from "@/components/SubjectCard";

export default function SubjectsPage() {
  const [search, setSearch] = useState("");
  const filtered = subjects.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.description.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div>
      <h1 className="text-3xl font-bold text-violet-700 mb-2">Subjects</h1>
      <p className="text-slate-500 mb-6">Choose a subject to explore topics and take quizzes.</p>
      <input
        type="text"
        placeholder="🔍 Search subjects..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="border-2 border-violet-200 rounded-xl px-4 py-2 w-full max-w-md mb-6 focus:outline-none focus:border-fuchsia-400"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map(s => <SubjectCard key={s.id} subject={s} />)}
      </div>
    </div>
  );
}
