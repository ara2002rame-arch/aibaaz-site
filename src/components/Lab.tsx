import { useMemo, useState } from 'react';

type Rec = { name: string; whyFa: string; whyEn: string; url: string };
const REC: Record<string, Record<string, Rec>> = {
  video: { free: { name: 'Google Flow', whyFa: '۵۰ کردیت رایگان در روز برای ساخت ویدیو', whyEn: '50 free credits a day for video', url: 'https://www.instagram.com/reel/DgfIJY1u_QM/' }, paid: { name: 'Google Flow', whyFa: 'شروع رایگان دارد و سقفش شفاف است', whyEn: 'Free start with transparent limits', url: 'https://www.instagram.com/reel/DgfIJY1u_QM/' } },
  app: { free: { name: 'Lovable', whyFa: 'در تست ما با یک پرامپت اپ فارسی ساخت', whyEn: 'Built a Persian app from one prompt in our test', url: 'https://www.instagram.com/reel/DgVBBoAs1HD/' }, paid: { name: 'Bolt', whyFa: 'ساخت سریع وب‌اپ از متن', whyEn: 'Fast web-app building from text', url: 'https://www.instagram.com/reel/DgSeBfOMfIr/' } },
  agent: { free: { name: 'Manus AI', whyFa: 'ایجنت آماده برای کار چندمرحله‌ای؛ سقف‌ها را در پست ببین', whyEn: 'Ready-made multi-step agent; see limits in the post', url: 'https://www.instagram.com/reel/DgcltL3TgRC/' }, paid: { name: 'Manus AI', whyFa: 'ایجنت آماده برای کار چندمرحله‌ای', whyEn: 'Ready-made multi-step agent', url: 'https://www.instagram.com/reel/DgcltL3TgRC/' } },
  model: { free: { name: 'NVIDIA Build', whyFa: 'مدل‌های بزرگ با سقف رایگان مشخص', whyEn: 'Large models with clear free limits', url: 'https://www.instagram.com/reel/DgXcfQOsIrG/' }, paid: { name: 'ChatGPT Dots', whyFa: 'قابلیت تازه برای حساب‌های پولی؛ نقشه تصمیم را ببین', whyEn: 'New paid-account capability; see the decision map', url: 'https://www.instagram.com/reel/Dgk2e3oOJjW/' } },
  chat: { free: { name: 'Gemini', whyFa: 'ترجمه زنده و چت با منبع رسمی بررسی‌شده', whyEn: 'Live translation and chat, checked against official sources', url: 'https://t.me/+ztmoxs64QEc5Y2Rk' }, paid: { name: 'Gemini', whyFa: 'ترجمه زنده و چت', whyEn: 'Live translation and chat', url: 'https://t.me/+ztmoxs64QEc5Y2Rk' } },
};

export default function Lab({ lang }: { lang: 'fa' | 'en' }) {
  const fa = lang === 'fa';
  const num = (n: number) => n.toLocaleString(fa ? 'fa-IR' : 'en-US');
  const [model, setModel] = useState('omni360');
  const [seconds, setSeconds] = useState(5);
  const perClip = model === 'omni360' ? seconds : model === 'omni720' ? seconds * 3 : 10;
  const clips = Math.floor(50 / perClip);
  const days = clips > 0 ? 1 : Math.ceil(perClip / 50);

  const [goal, setGoal] = useState('video');
  const [budget, setBudget] = useState('free');
  const [level, setLevel] = useState('beginner');
  const [rec, setRec] = useState<Rec | null>(null);

  const [pGoal, setPGoal] = useState('');
  const [pAud, setPAud] = useState('');
  const [pTone, setPTone] = useState(fa ? 'صمیمی و ساده' : 'Friendly and simple');
  const [pFormat, setPFormat] = useState(fa ? 'متن کوتاه' : 'Short text');
  const [copied, setCopied] = useState(false);
  const prompt = useMemo(() => {
    const g = pGoal.trim() || (fa ? 'هدف خود را اینجا بنویسید' : 'Write your goal here');
    const a = pAud.trim() || (fa ? 'مخاطب عمومی' : 'General audience');
    return fa
      ? `نقش: یک متخصص باتجربه باش.\nهدف: ${g}\nمخاطب: ${a}\nلحن: ${pTone}\nقالب خروجی: ${pFormat}\nقیدها: کوتاه و عملی بنویس؛ اگر چیزی را نمی‌دانی، صریح بگو؛ در پایان یک قدم بعدی مشخص پیشنهاد بده.`
      : `Role: Be an experienced expert.\nGoal: ${g}\nAudience: ${a}\nTone: ${pTone}\nOutput format: ${pFormat}\nConstraints: Be short and practical; say plainly if you do not know something; end with one clear next step.`;
  }, [pGoal, pAud, pTone, pFormat, fa]);

  const copy = async () => {
    try { await navigator.clipboard.writeText(prompt); } catch { /* clipboard unavailable */ }
    setCopied(true); window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="grid">
      <div className="demo">
        <h3>{fa ? 'ماشین‌حساب کردیت Flow' : 'Flow credit calculator'} <span className="latin">(Demo)</span></h3>
        <p className="note">{fa ? 'بر پایه اعداد رسمی: ۵۰ کردیت در روز؛ Omni Flash 1.2 در 360p هر ثانیه ۱ کردیت، در 720p هر ثانیه ۳ کردیت؛ Veo 3.1 Lite هر کلیپ ۱۰ کردیت.' : 'Based on official numbers: 50 credits a day; Omni Flash 1.2 costs 1 credit/sec at 360p and 3/sec at 720p; Veo 3.1 Lite costs 10 per clip.'}</p>
        <label className="fl" htmlFor="calc-model">{fa ? 'مدل' : 'Model'}</label>
        <select id="calc-model" value={model} onChange={(e) => setModel(e.target.value)}>
          <option value="omni360">Omni Flash 1.2 — 360p</option>
          <option value="omni720">Omni Flash 1.2 — 720p</option>
          <option value="veo">Veo 3.1 Lite</option>
        </select>
        <label className="fl" htmlFor="calc-sec">{fa ? 'مدت هر کلیپ: ' : 'Clip length: '}{num(seconds)}{fa ? ' ثانیه' : ' seconds'}</label>
        <input type="range" id="calc-sec" min={1} max={10} step={1} value={seconds} onChange={(e) => setSeconds(parseInt(e.target.value, 10) || 5)} />
        <div className="stat-row">
          <div className="stat"><div className="n">{num(perClip)}</div><div className="l">{fa ? 'کردیت هر کلیپ' : 'Credits per clip'}</div></div>
          <div className="stat"><div className="n">{num(clips)}</div><div className="l">{fa ? 'کلیپ در روز' : 'Clips per day'}</div></div>
          <div className="stat"><div className="n">{num(days)}</div><div className="l">{fa ? 'روز لازم برای یک کلیپ' : 'Days for one clip'}</div></div>
        </div>
        <p className="note">{fa ? 'کردیت روزانه به روز بعد منتقل نمی‌شود؛ در ساعت‌های شلوغ ممکن است ساخت برای کاربران بدون اشتراک بسته باشد.' : 'Daily credits do not roll over; at busy hours generation may be closed to non-subscribers.'}</p>
      </div>

      <div className="demo">
        <h3>{fa ? 'ابزار‌یاب' : 'Tool finder'} <span className="latin">(Demo)</span></h3>
        <p className="note">{fa ? 'راهنمای تصمیم روی همین صفحه؛ پیشنهاد از میان ابزارهای پوشش‌داده‌شده است.' : 'An on-page decision guide; recommendations come from covered tools only.'}</p>
        <label className="fl" htmlFor="tf-goal">{fa ? 'هدف تو چیست؟' : 'What is your goal?'}</label>
        <select id="tf-goal" value={goal} onChange={(e) => setGoal(e.target.value)}>
          <option value="video">{fa ? 'ساخت ویدیو' : 'Make video'}</option>
          <option value="app">{fa ? 'ساخت اپلیکیشن' : 'Build an app'}</option>
          <option value="agent">{fa ? 'ایجنت برای کار چندمرحله‌ای' : 'Agent for multi-step work'}</option>
          <option value="model">{fa ? 'دسترسی به مدل هوش مصنوعی' : 'Access an AI model'}</option>
          <option value="chat">{fa ? 'چت و ترجمه' : 'Chat and translation'}</option>
        </select>
        <label className="fl" htmlFor="tf-budget">{fa ? 'بودجه؟' : 'Budget?'}</label>
        <select id="tf-budget" value={budget} onChange={(e) => setBudget(e.target.value)}>
          <option value="free">{fa ? 'فقط رایگان' : 'Free only'}</option>
          <option value="paid">{fa ? 'اشتراک پولی هم ممکن است' : 'Paid subscription is possible'}</option>
        </select>
        <label className="fl" htmlFor="tf-level">{fa ? 'سطح تو؟' : 'Your level?'}</label>
        <select id="tf-level" value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="beginner">{fa ? 'تازه‌کار' : 'Beginner'}</option>
          <option value="pro">{fa ? 'حرفه‌ای' : 'Professional'}</option>
        </select>
        <button className="btn primary copy-btn" type="button" onClick={() => setRec(REC[goal][budget])}>{fa ? 'پیشنهاد بده' : 'Recommend'}</button>
        <div className="out" aria-live="polite">
          {rec && (<><h3>{(fa ? 'پیشنهاد: ' : 'Recommendation: ') + rec.name}</h3>
            <p>{(fa ? rec.whyFa : rec.whyEn) + (level === 'beginner' ? (fa ? ' — برای شروع، راهنمای کامل را در تلگرام بخوان.' : ' — start with the full guide on Telegram.') : (fa ? ' — سقف‌ها و محدودیت‌ها را در پست بررسی کن.' : ' — check limits in the post.'))}</p>
            <a href={rec.url} target="_blank" rel="noopener">{fa ? 'تماشای پست مربوط' : 'Watch the related post'}</a></>)}
        </div>
      </div>

      <div className="demo">
        <h3>{fa ? 'پرامپت‌ساز' : 'Prompt builder'} <span className="latin">(Demo)</span></h3>
        <p className="note">{fa ? 'هدف و لحن را بده؛ پرامپت ساخت‌یافته آماده کپی می‌شود.' : 'Give a goal and tone; get a structured prompt ready to copy.'}</p>
        <label className="fl" htmlFor="pb-goal">{fa ? 'هدف' : 'Goal'}</label>
        <input type="text" id="pb-goal" value={pGoal} onChange={(e) => setPGoal(e.target.value)} placeholder={fa ? 'مثلاً: متن معرفی محصول برای مغازه‌ام' : 'e.g. product intro text for my shop'} />
        <label className="fl" htmlFor="pb-audience">{fa ? 'مخاطب' : 'Audience'}</label>
        <input type="text" id="pb-audience" value={pAud} onChange={(e) => setPAud(e.target.value)} placeholder={fa ? 'مثلاً: مشتری‌های جوان اینستاگرام' : 'e.g. young Instagram customers'} />
        <label className="fl" htmlFor="pb-tone">{fa ? 'لحن' : 'Tone'}</label>
        <select id="pb-tone" value={pTone} onChange={(e) => setPTone(e.target.value)}>
          {(fa ? ['صمیمی و ساده', 'رسمی و حرفه‌ای', 'کوتاه و تبلیغاتی', 'آموزشی قدم‌به‌قدم'] : ['Friendly and simple', 'Formal and professional', 'Short and promotional', 'Step-by-step educational']).map((t) => <option key={t}>{t}</option>)}
        </select>
        <label className="fl" htmlFor="pb-format">{fa ? 'قالب خروجی' : 'Output format'}</label>
        <select id="pb-format" value={pFormat} onChange={(e) => setPFormat(e.target.value)}>
          {(fa ? ['متن کوتاه', 'فهرست نکته‌ای', 'جدول مقایسه', 'قدم‌های شماره‌دار'] : ['Short text', 'Bullet list', 'Comparison table', 'Numbered steps']).map((t) => <option key={t}>{t}</option>)}
        </select>
        <div className="out"><pre aria-live="polite">{prompt}</pre></div>
        <button className="btn primary copy-btn" type="button" onClick={copy}>{copied ? (fa ? 'کپی شد' : 'Copied') : (fa ? 'کپی پرامپت' : 'Copy prompt')}</button>
      </div>
    </div>
  );
}
