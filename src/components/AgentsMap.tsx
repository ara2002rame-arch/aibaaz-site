import { useState } from 'react';

type Node = { title: string; desc: string; href?: string };
type Layer = { title: string; nodes: Node[] };

const FA: Layer[] = [
  { title: 'لایه پایه — ایجنت از کجا می‌آید؟', nodes: [
    { title: 'مدل ابری با API', desc: 'مدل روی سرور شرکت سازنده اجرا می‌شود و کسب‌وکار با کلید API به آن وصل می‌شود؛ شروع سریع، هزینه بر اساس مصرف.' },
    { title: 'مدل لوکال', desc: 'مدل روی سرور خود کسب‌وکار اجرا می‌شود؛ داده نزد خودت می‌ماند اما سخت‌افزار و نگهداری با توست.' },
    { title: 'ابزار اتوماسیون', desc: 'ابزارهای اتوماسیون، مدل را به سایت، جدول‌ها و پیام‌رسان‌ها وصل می‌کنند تا کار واقعی انجام شود.' },
  ]},
  { title: 'لایه کاربرد — برای چه کاری؟', nodes: [
    { title: 'شروع و محتوا', desc: 'قسمت اول سری: نقشه تصمیم برای شروع کار با ایجنت و ساخت محتوا.', href: 'https://www.instagram.com/reel/DgNEN0HMXdP/' },
    { title: 'فروش و پشتیبانی', desc: 'ایجنت فروش و پشتیبانی برای مغازه و کسب‌وکار کوچک.', href: 'https://www.instagram.com/reel/DgPKiYFMNHx/' },
    { title: 'عملیات', desc: 'کار تکراری روزانه را به سیستم بسپار؛ قسمت عملیات سری ایجنت‌ها.', href: 'https://www.instagram.com/reel/DgVBcM1sKU7/' },
    { title: 'مدیریت (به‌زودی)', desc: 'قسمت بعدی سری ایجنت‌ها؛ به‌زودی در AIbaaz.' },
  ]},
];
const EN: Layer[] = [
  { title: 'Base layer — where does an agent come from?', nodes: [
    { title: 'Cloud model via API', desc: 'The model runs on the provider\'s servers and your business connects with an API key; fast start, usage-based cost.' },
    { title: 'Local model', desc: 'The model runs on your own server; data stays with you, but hardware and maintenance are yours.' },
    { title: 'Automation tools', desc: 'Automation tools connect the model to your site, tables and messengers so real work gets done.' },
  ]},
  { title: 'Use layer — what is it for?', nodes: [
    { title: 'Start & content', desc: 'Series part one: the decision map for starting with agents and making content.', href: 'https://www.instagram.com/reel/DgNEN0HMXdP/' },
    { title: 'Sales & support', desc: 'Sales and support agents for shops and small businesses.', href: 'https://www.instagram.com/reel/DgPKiYFMNHx/' },
    { title: 'Operations', desc: 'Hand repetitive daily work to a system; the operations episode.', href: 'https://www.instagram.com/reel/DgVBcM1sKU7/' },
    { title: 'Management (soon)', desc: 'The next episode of the agents series; coming soon on AIbaaz.' },
  ]},
];

export default function AgentsMap({ lang }: { lang: 'fa' | 'en' }) {
  const fa = lang === 'fa';
  const layers = fa ? FA : EN;
  const [sel, setSel] = useState<Node>(layers[0].nodes[0]);
  return (
    <div className="map-layers">
      {layers.map((layer, li) => (
        <div key={layer.title}>
          <div className="layer">
            <h3>{layer.title}</h3>
            <div className="nodes">
              {layer.nodes.map((n) => (
                <button key={n.title} type="button" className="node" aria-pressed={sel.title === n.title}
                  onClick={() => setSel(n)} onMouseEnter={() => setSel(n)} onFocus={() => setSel(n)}>{n.title}</button>
              ))}
            </div>
          </div>
          {li === 0 && <div className="arrow-down" aria-hidden="true">↓</div>}
        </div>
      ))}
      <div className="map-detail" aria-live="polite">
        <h3>{sel.title}</h3>
        <p>{sel.desc}</p>
        {sel.href && <a href={sel.href} target="_blank" rel="noopener">{fa ? 'تماشای قسمت مربوط' : 'Watch the related episode'}</a>}
      </div>
    </div>
  );
}
