export default function QuizQuestion({ question, selected, onSelect }) {
  return (
    <div className="mb-6 bg-white rounded-xl p-5 shadow border border-violet-100">
      <p className="font-semibold text-slate-700 mb-3">{question.text}</p>
      <div className="grid grid-cols-1 gap-2">
        {question.options.map(opt => (
          <button
            key={opt}
            onClick={() => onSelect(question.id, opt)}
            className={`text-left px-4 py-2 rounded-lg border-2 transition-all duration-200 ${
              selected === opt
                ? "bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white border-violet-600"
                : "bg-white hover:bg-amber-50 hover:border-amber-400 border-slate-200 text-slate-700"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
