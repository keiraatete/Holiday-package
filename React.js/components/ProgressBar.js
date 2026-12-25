export default function ProgressBar({ value }) {
  return (
    <div className="w-full bg-slate-200 rounded-full h-4">
      <div
        className="bg-gradient-to-r from-teal-400 to-emerald-500 h-4 rounded-full transition-all duration-500"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}
