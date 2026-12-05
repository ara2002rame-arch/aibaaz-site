import { useEffect, useState } from 'react';

const LS_KEY = 'aibaaz-gemini-key';
const MODEL = 'gemini-2.5-flash';

type Props = { lang: 'fa' | 'en'; context: string };

async function callGemini(key: string, prompt: string, maxTokens: number): Promise<string> {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { maxOutputTokens: maxTokens, temperature: 0.4 },
    }),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`HTTP ${res.status} ${body.slice(0, 200)}`);
  }
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? '').join('') ?? '';
  if (!text.trim()) throw new Error('EMPTY');
  return text.trim();
}

export default function ByokAssistant({ lang, context }: Props) {
  const fa = lang === 'fa';
  const [key, setKey] = useState('');
  const [saved, setSaved] = useState(false);
  const [status, setStatus] = useState<'idle' | 'testing' | 'ok' | 'error'>('idle');
  const [msg, setMsg] = useState('');
  const [q, setQ] = useState('');
  const [answer, setAnswer] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    try {
      const k = window.localStorage.getItem(LS_KEY);
      if (k) { setKey(k); setSaved(true); }
    } catch { /* storage unavailable */ }
  }, []);

  const friendly = (e: unknown) => {
    const m = e instanceof Error ? e.message : String(e);
    if (m.includes('429')) return fa ? 'سهمیه کلیدت تمام شده یا درخواست‌ها زیاد شده‌اند؛ کمی بعد دوباره امتحان کن.' : 'Your key quota is exhausted or rate-limited; try again later.';
    if (m.includes('400') || m.includes('403')) return fa ? 'کلید پذیرفته نشد؛ درستی کلید و فعال بودن Gemini API را بررسی کن.' : 'The key was rejected; check the key and that the Gemini API is enabled.';
    if (m.includes('EMPTY')) return fa ? 'پاسخی برنگشت؛ دوباره بپرس.' : 'No answer came back; please ask again.';
    return fa ? 'اتصال برقرار نشد؛ اینترنت را بررسی و دوباره امتحان کن.' : 'Connection failed; check your internet and try again.';
  };

  const testAndSave = async () => {
    const k = key.trim();
    if (!k.startsWith('AIza') && !k.startsWith('AQ.')) {
      setStatus('error');
      setMsg(fa ? 'این کلید شبیه کلید Gemini نیست؛ کلیدها با AIza یا AQ. شروع می‌شوند.' : 'This does not look like a Gemini key; keys start with AIza or AQ.');
      return;
    }
    setStatus('testing'); setMsg('');
    try {
      await callGemini(k, 'Reply with the single word: OK', 8);
      try { window.localStorage.setItem(LS_KEY, k); } catch { /* ignore */ }
      setSaved(true); setStatus('ok');
      setMsg(fa ? 'کلید کار می‌کند و فقط روی همین دستگاه ذخیره شد.' : 'The key works and is stored only on this device.');
    } catch (e) {
      setStatus('error'); setMsg(friendly(e));
    }
  };

  const removeKey = () => {
    try { window.localStorage.removeItem(LS_KEY); } catch { /* ignore */ }
    setKey(''); setSaved(false); setStatus('idle'); setMsg(''); setAnswer('');
  };

  const ask = async () => {
    const k = key.trim();
    if (!k || !q.trim() || busy) return;
    setBusy(true); setAnswer(''); setMsg('');
    const prompt = fa
      ? `تو دستیار AIbaaz هستی. فقط بر پایه داده‌های زیر پاسخ بده؛ اگر پاسخ در داده‌ها نیست، صریح بگو نمی‌دانی و کاربر را به کانال تلگرام AIbaaz راهنمایی کن. کوتاه و عملی بنویس.\n\nداده‌ها:\n${context}\n\nپرسش کاربر: ${q.trim()}`
      : `You are the AIbaaz assistant. Answer only from the data below; if the answer is not in the data, say plainly that you do not know and point the user to the AIbaaz Telegram channel. Be short and practical.\n\nData:\n${context}\n\nUser question: ${q.trim()}`;
    try {
      setAnswer(await callGemini(k, prompt, 600));
    } catch (e) {
      setMsg(friendly(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="demo">
      <h3>{fa ? 'دستیار هوشمند AIbaaz' : 'AIbaaz smart assistant'} <span className="latin">(BYOK)</span></h3>
      <p className="note">{fa
        ? 'کلید Gemini خودت را وارد کن؛ کلید فقط روی دستگاه خودت می‌ماند و هرگز به ما ارسال نمی‌شود. ما کلید مشترکی نداریم. کلید رایگان را از Google AI Studio بگیر.'
        : 'Enter your own Gemini key; it stays on your device only and is never sent to us. There is no shared key. Get a free key from Google AI Studio.'}{' '}
        <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">{fa ? 'گرفتن کلید از AI Studio' : 'Get a key from AI Studio'}</a></p>
      <label className="fl" htmlFor="byok-key">{fa ? 'کلید Gemini تو' : 'Your Gemini key'}</label>
      <input type="password" id="byok-key" value={key} onChange={(e) => setKey(e.target.value)} placeholder="AIza… / AQ.…" autoComplete="off" />
      <button className="btn primary copy-btn" type="button" onClick={testAndSave} disabled={status === 'testing'}>
        {status === 'testing' ? (fa ? 'در حال تست…' : 'Testing…') : (fa ? 'تست و ذخیره روی دستگاه' : 'Test and save on this device')}
      </button>
      {saved && <button className="btn copy-btn" type="button" onClick={removeKey}>{fa ? 'حذف کلید از دستگاه' : 'Remove key from device'}</button>}
      {msg && <p className="note" role="status">{msg}</p>}
      <label className="fl" htmlFor="byok-q">{fa ? 'پرسش تو درباره ابزارها و خبرهای سایت' : 'Your question about site tools and news'}</label>
      <input type="text" id="byok-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder={fa ? 'مثلاً: برای ساخت ویدیو رایگان چه ابزاری پیشنهاد می‌کنی؟' : 'e.g. Which free tool do you suggest for video?'} />
      <button className="btn primary copy-btn" type="button" onClick={ask} disabled={busy || !key.trim()}>
        {busy ? (fa ? 'در حال پاسخ…' : 'Answering…') : (fa ? 'بپرس' : 'Ask')}
      </button>
      {answer && <div className="out" aria-live="polite"><p>{answer}</p></div>}
    </div>
  );
}
