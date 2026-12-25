import subjects from "@/data/subjects";
import Link from "next/link";

export default async function SubjectPage({ params }) {
  const { id } = await params;
  const subject = subjects.find(s => s.id === id);
  if (!subject) return <p className="text-rose-500">Subject not found.</p>;
  return (
    <div>
      <h1 className="text-3xl font-bold text-violet-700 mb-2">{subject.name}</h1>
      <p className="text-slate-500 mb-6">{subject.description}</p>
      <h2 className="text-xl font-semibold text-fuchsia-600 mb-4">Topics</h2>
      <div className="space-y-4 mb-8">
        {subject.topics.map((t, i) => (
          <div key={i} className="border-l-4 border-fuchsia-400 rounded-xl p-5 bg-white shadow-md">
            <h3 className="font-bold text-violet-700 mb-1">{t.title}</h3>
            <p className="text-slate-600">{t.content}</p>
          </div>
        ))}
      </div>
      <Link href={`/quiz?subject=${subject.id}`} className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-6 py-3 rounded-xl shadow hover:from-emerald-500 hover:to-amber-400 transition-all duration-300 font-semibold">
        Take Quiz for {subject.name}
      </Link>
    </div>
  );
}
