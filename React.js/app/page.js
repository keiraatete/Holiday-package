import Link from "next/link";

export default function Home() {
  return (
    <div className="py-8 px-2">
      {/* Hero */}
      <div className="text-center mb-8">
        <div className="text-4xl mb-3">🎓</div>
        <h1 className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-400 text-transparent bg-clip-text leading-tight mb-3">
          QuizPlatform
        </h1>
        <p className="text-slate-600 text-base sm:text-lg max-w-xl mx-auto px-2">
          Prepare for your national examinations with practice questions, interactive quizzes, and progress tracking.
        </p>
      </div>

      {/* CTA Buttons — stacked on phone */}
      <div className="flex flex-col sm:flex-row justify-center gap-3 mb-10 px-2">
        <Link href="/subjects" className="bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white px-6 py-3 rounded-xl shadow text-center hover:from-fuchsia-500 hover:to-amber-400 transition-all duration-300 font-semibold">
          📚 Browse Subjects
        </Link>
        <Link href="/quiz" className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-6 py-3 rounded-xl shadow text-center hover:from-emerald-500 hover:to-amber-400 transition-all duration-300 font-semibold">
          🧠 Take a Quiz
        </Link>
        <Link href="/dashboard" className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-6 py-3 rounded-xl shadow text-center hover:from-orange-500 hover:to-rose-500 transition-all duration-300 font-semibold">
          📊 My Dashboard
        </Link>
      </div>

      {/* Feature Cards — single column on phone */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow border border-violet-100">
          <div className="text-3xl mb-2">📚</div>
          <h3 className="font-bold text-violet-700 text-lg mb-1">Learn</h3>
          <p className="text-slate-500 text-sm">Browse subjects and read learning materials for each topic.</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow border border-teal-100">
          <div className="text-3xl mb-2">✏️</div>
          <h3 className="font-bold text-teal-600 text-lg mb-1">Practice</h3>
          <p className="text-slate-500 text-sm">Filter and search exam-style questions by subject and difficulty.</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow border border-amber-100">
          <div className="text-3xl mb-2">📊</div>
          <h3 className="font-bold text-amber-600 text-lg mb-1">Track Progress</h3>
          <p className="text-slate-500 text-sm">See your quiz history and scores on your personal dashboard.</p>
        </div>
      </div>

      {/* How to start — helpful on phone */}
      <div className="mt-8 bg-gradient-to-r from-violet-50 to-fuchsia-50 border border-violet-200 rounded-2xl p-5">
        <h2 className="font-bold text-violet-700 text-lg mb-3">How to get started</h2>
        <ol className="space-y-2 text-slate-600 text-sm list-decimal list-inside">
          <li><Link href="/login" className="text-fuchsia-600 underline">Create an account</Link> or log in</li>
          <li>Go to <Link href="/subjects" className="text-fuchsia-600 underline">Subjects</Link> and read the materials</li>
          <li>Try <Link href="/practice" className="text-fuchsia-600 underline">Practice Questions</Link> to prepare</li>
          <li>Take a <Link href="/quiz" className="text-fuchsia-600 underline">Quiz</Link> and see your score</li>
          <li>Check your <Link href="/dashboard" className="text-fuchsia-600 underline">Dashboard</Link> for progress</li>
        </ol>
      </div>
    </div>
  );
}
