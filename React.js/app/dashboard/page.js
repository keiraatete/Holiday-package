"use client";
import { useState, useEffect } from "react";
import ProgressBar from "@/components/ProgressBar";
import Link from "next/link";

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem("currentUser") || "null"));
    setHistory(JSON.parse(localStorage.getItem("quizHistory") || "[]"));
  }, []);

  const avg = history.length ? Math.round(history.reduce((a, r) => a + r.score, 0) / history.length) : 0;

  return (
    <div>
      <h1 className="text-3xl font-bold text-violet-700 mb-6">📊 Dashboard</h1>
      {user ? (
        <div className="bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white rounded-2xl p-5 shadow-lg mb-6">
          <p className="text-xl font-bold">👋 Welcome, {user.name}!</p>
          <p className="text-violet-200 text-sm">{user.email}</p>
        </div>
      ) : (
        <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-4 mb-6">
          <p className="text-amber-700">You are not logged in. <Link href="/login" className="text-violet-600 underline hover:text-fuchsia-500">Login</Link> to save your progress.</p>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl p-5 shadow border-t-4 border-violet-500 text-center">
          <p className="text-4xl font-extrabold text-violet-600">{history.length}</p>
          <p className="text-slate-500 mt-1">Quizzes Taken</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow border-t-4 border-teal-500 text-center">
          <p className="text-4xl font-extrabold text-teal-600">{avg}%</p>
          <p className="text-slate-500 mt-1">Average Score</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow border-t-4 border-amber-400 text-center">
          <p className="text-4xl font-extrabold text-amber-500">{history.filter(r => r.score >= 70).length}</p>
          <p className="text-slate-500 mt-1">Passed (≥70%)</p>
        </div>
      </div>
      {history.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-fuchsia-600 mb-3">Overall Progress</h2>
          <div className="bg-white rounded-xl p-4 shadow mb-6">
            <p className="text-sm text-slate-500 mb-2">Average: {avg}%</p>
            <ProgressBar value={avg} />
          </div>
          <h2 className="text-xl font-semibold text-fuchsia-600 mb-3">Quiz History</h2>
          <div className="space-y-3">
            {[...history].reverse().map((r, i) => (
              <div key={i} className="bg-white border-2 border-violet-100 rounded-xl p-4 shadow flex justify-between items-center hover:border-fuchsia-200 transition-all">
                <div>
                  <p className="font-semibold text-slate-700">{r.subject}</p>
                  <p className="text-sm text-slate-400">{r.date} · {r.correct}/{r.total} correct</p>
                </div>
                <span className={`text-xl font-extrabold ${r.score >= 70 ? "text-emerald-500" : "text-rose-500"}`}>{r.score}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {history.length === 0 && (
        <div className="text-center py-16">
          <p className="text-5xl mb-4">🎯</p>
          <p className="text-xl text-slate-400 mb-6">No quiz results yet.</p>
          <Link href="/quiz" className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-6 py-3 rounded-xl shadow hover:from-emerald-500 hover:to-amber-400 transition-all duration-300 font-semibold">
            Take Your First Quiz
          </Link>
        </div>
      )}
    </div>
  );
}
