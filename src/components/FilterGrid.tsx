import { useState } from 'react';

export type CardItem = {
  id: string; cats: string[]; visual?: string; tag?: string; badge?: string;
  title: string; latinTitle?: boolean; text: string; labelLine?: string;
  links: { label: string; url: string; external?: boolean }[]; speak?: boolean;
};
export type Chip = { key: string; label: string };

function speak(text: string, fa: boolean) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = fa ? 'fa-IR' : 'en-US'; u.rate = 0.95;
  const v = speechSynthesis.getVoices().find((x) => x.lang?.toLowerCase().startsWith(fa ? 'fa' : 'en'));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}

export default function FilterGrid({ lang, chips, items, filterLabel }: { lang: 'fa' | 'en'; chips: Chip[]; items: CardItem[]; filterLabel: string }) {
  const fa = lang === 'fa';
  const [f, setF] = useState('all');
  const shown = items.filter((x) => f === 'all' || x.cats.includes(f));
  return (
    <>
      <div className="filter-chips" role="group" aria-label={filterLabel}>
        {chips.map((c) => (
          <button key={c.key} type="button" className={'chip' + (f === c.key ? ' on' : '')} onClick={() => setF(c.key)}>{c.label}</button>
        ))}
      </div>
      <div className="grid filter-grid">
        {shown.map((x) => (
          <article key={x.id} className="card">
            {x.visual && <div className="visual latin" aria-hidden="true">{x.visual}</div>}
            {x.tag && <span className="tag">{x.tag}</span>}
            {x.badge && <span className="badge price">{x.badge}</span>}
            <h3 className={x.latinTitle ? 'latin' : undefined}>{x.title}</h3>
            <p>{x.text}</p>
            {x.labelLine && <p className="label-line">{x.labelLine}</p>}
            <p className="post-links">
              {x.links.map((l, i) => (
                <span key={l.url + l.label}>{i > 0 ? ' · ' : ''}<a href={l.url} {...(l.external ? { target: '_blank', rel: 'noopener' } : {})}>{l.label}</a></span>
              ))}
            </p>
            {x.speak && <button type="button" className="btn tts-btn" onClick={() => speak(x.title + '. ' + x.text, fa)}>{fa ? 'خواندن صوتی' : 'Read aloud'}</button>}
          </article>
        ))}
      </div>
    </>
  );
}
