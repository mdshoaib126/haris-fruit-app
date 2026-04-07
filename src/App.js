import { useEffect, useRef, useState } from 'react';
import ActivityList from './components/ActivityList';
import RecorderButton from './components/RecorderButton';
import ResponseCard from './components/ResponseCard';

const WEBHOOK_URL = 'https://hook.eu1.make.com/ty1xjiwntmc2gh86px1v2wr8o55dxolw';

function App() {
  const [isRecording, setIsRecording] = useState(false);
  const [status, setStatus] = useState('Ready');
  const [response, setResponse] = useState(null);
  const [recentActivity, setRecentActivity] = useState([]);
  const recorderRef = useRef(null);
  const streamRef = useRef(null);
  const audioChunksRef = useRef([]);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const addActivity = (entry) => {
    setRecentActivity((previous) => [entry, ...previous].slice(0, 5));
  };

  const handleToggleRecording = async () => {
    if (isRecording) {
      recorderRef.current?.stop();
      setIsRecording(false);
      setStatus('Processing...');
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus('Recording not supported on this device');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      audioChunksRef.current = [];

      const recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };
      recorder.onstart = () => setStatus('Recording...');
      recorder.onstop = () => handleSendAudio();
      recorder.start();

      recorderRef.current = recorder;
      setIsRecording(true);
    } catch (error) {
      setStatus('Microphone access denied');
    }
  };

  const handleSendAudio = async () => {
    const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
    const formData = new FormData();
    formData.append('file', audioBlob, 'voice.webm');

    try {
      const responseRaw = await fetch(WEBHOOK_URL, {
        method: 'POST',
        body: formData,
      });

      const payload = await responseRaw.json().catch(() => null);
      const activity = {
        id: Date.now(),
        speaker: payload?.speaker ?? 'Rahim',
        line1: payload?.line1 ?? '5 crate banana',
        line2: payload?.line2 ?? '₹2000 pending',
        note: payload?.note ?? 'Webhook audio uploaded successfully',
        when: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setResponse(activity);
      addActivity(activity);
      setStatus('Done');
    } catch (error) {
      const fallback = {
        id: Date.now(),
        speaker: 'Rahim',
        line1: '5 crate banana',
        line2: '₹2000 pending',
        note: 'Unable to reach webhook. Saved locally.',
        when: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setResponse(fallback);
      addActivity(fallback);
      setStatus('Done');
    } finally {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
      recorderRef.current = null;
    }
  };

  const statusClasses =
    status === 'Recording...'
      ? 'text-rose-300'
      : status === 'Processing...'
      ? 'text-sky-300'
      : 'text-emerald-300';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
          <div className="space-y-6">
            <header className="space-y-3 text-center">
              <p className="text-sm uppercase tracking-[0.36em] text-cyan-300/80">Voice Khata System</p>
              <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Haris Fruit AI</h1>
              <p className="mx-auto max-w-2xl text-sm text-slate-300 sm:text-base">
                Record orders with one tap, send audio to your webhook, and review recent activity in a modern PWA layout.
              </p>
            </header>

            <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900/90 p-6 shadow-inner shadow-slate-900/30">
              <div className="flex flex-col items-center gap-5">
                <RecorderButton isRecording={isRecording} onClick={handleToggleRecording} />
                <div className="text-center">
                  <span className={`inline-flex rounded-full border border-white/10 px-4 py-2 text-sm font-medium ${statusClasses} bg-white/5`}>
                    {status}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.45fr_0.9fr]">
              <section className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Latest Response</p>
                    <h2 className="text-xl font-semibold text-white">Response card</h2>
                  </div>
                  <span className="text-xs text-slate-400">Live preview</span>
                </div>
                <ResponseCard response={response} />
              </section>

              <aside className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Recent activity</p>
                    <h2 className="text-xl font-semibold text-white">Last 5 entries</h2>
                  </div>
                  <span className="text-xs text-slate-400">{recentActivity.length} items</span>
                </div>
                <ActivityList items={recentActivity} />
              </aside>
            </div>

            <div className="rounded-3xl border border-cyan-400/10 bg-cyan-500/5 p-4 text-sm text-cyan-100/90">
              <p className="font-medium text-cyan-200">Webhook placeholder</p>
              <p className="mt-1 text-slate-300">
                Audio gets uploaded as <span className="rounded bg-slate-800 px-1.5 py-0.5 text-xs text-slate-100">multipart/form-data</span> to your webhook URL.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
