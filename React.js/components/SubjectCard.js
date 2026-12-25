import Link from "next/link";

export default function SubjectCard({ subject }) {
  return (
    <div className="border-2 border-violet-100 rounded-xl p-5 shadow-md hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-violet-50">
      <h2 className="text-xl font-bold text-violet-700 mb-1">{subject.name}</h2>
      <p className="text-slate-500 mt-1 mb-4">{subject.description}</p>
      <Link href={`/subjects/${subject.id}`} className="bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white px-4 py-2 rounded-lg hover:from-fuchsia-500 hover:to-amber-400 transition-all duration-300">
        View Subject
      </Link>
    </div>
  );
}
