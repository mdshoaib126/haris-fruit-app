export default function RecorderButton({ isRecording, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative flex h-40 w-40 items-center justify-center rounded-full border-8 border-white/10 transition-transform duration-300 ease-out focus:outline-none focus:ring-4 focus:ring-cyan-400/40 ${
        isRecording
          ? 'animate-pulse bg-gradient-to-br from-rose-500 via-fuchsia-500 to-purple-600 shadow-[0_0_70px_rgba(236,72,153,0.35)]'
          : 'bg-gradient-to-br from-cyan-500 to-sky-500 shadow-[0_25px_60px_-25px_rgba(14,165,233,0.9)] hover:-translate-y-1'
      }`}
      aria-label={isRecording ? 'Stop recording' : 'Start recording'}
    >
      <span className="absolute inset-0 rounded-full bg-white/10"></span>
      <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-slate-950/75 text-center text-white shadow-xl shadow-slate-950/40">
        <span className="text-base font-semibold uppercase tracking-[0.28em] sm:text-lg">
          {isRecording ? 'Stop' : 'Record'}
        </span>
      </div>
    </button>
  );
}
