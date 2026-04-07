export default function ResponseCard({ response }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/40">
      {response ? (
        <div className="space-y-4">
          <div className="rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-300">
            <div className="text-xs uppercase tracking-[0.28em] text-slate-500">Customer</div>
            <div className="mt-2 text-lg font-semibold text-white">{response.speaker}</div>
          </div>
          <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900/95 p-5 shadow-inner shadow-slate-950/20">
            <p className="text-xl font-semibold text-cyan-200">{response.line1}</p>
            <p className="mt-2 text-sm text-slate-400">{response.line2}</p>
          </div>
          <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-400">
            <span>{response.note}</span>
            {response.when ? <span className="text-slate-300">{response.when}</span> : null}
          </div>
        </div>
      ) : (
        <div className="space-y-4 text-slate-400">
          <p className="text-base font-medium text-white">Waiting for your first recording</p>
          <p className="text-sm leading-6">Tap the microphone button to capture an order and see the response card populate with the parsed result.</p>
        </div>
      )}
    </div>
  );
}
