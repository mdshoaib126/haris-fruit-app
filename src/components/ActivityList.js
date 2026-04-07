export default function ActivityList({ items }) {
  return (
    <div className="space-y-3 rounded-3xl border border-white/10 bg-slate-900/75 p-4 shadow-lg shadow-slate-950/20">
      {items.length > 0 ? (
        items.map((item) => (
          <div key={item.id} className="rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-200 shadow-sm shadow-slate-950/15">
            <div className="flex items-center justify-between gap-3">
              <span className="font-semibold text-white">{item.speaker}</span>
              <span className="text-xs text-slate-500">{item.when}</span>
            </div>
            <p className="mt-3 text-sm text-slate-300">{item.line1}</p>
            <p className="mt-1 text-sm text-cyan-200">{item.line2}</p>
          </div>
        ))
      ) : (
        <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-950/70 p-6 text-center text-sm text-slate-500">
          No activity yet. Your latest voice orders will appear here as soon as you finish a recording.
        </div>
      )}
    </div>
  );
}
