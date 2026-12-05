import { useEffect, useRef, useState } from 'react';

export type Slide = { name: string; title: string; url: string; icon: string };

export default function HeroSlider({ lang, slides }: { lang: 'fa' | 'en'; slides: Slide[] }) {
  const fa = lang === 'fa';
  const [cur, setCur] = useState(0);
  const timer = useRef<number | null>(null);

  const go = (i: number) => setCur(((i % slides.length) + slides.length) % slides.length);
  const next = () => go(cur + 1);
  const prev = () => go(cur - 1);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer.current = window.setInterval(() => setCur((c) => (c + 1) % slides.length), 5200);
    return () => { if (timer.current) window.clearInterval(timer.current); };
  }, [slides.length]);

  return (
    <section className="big-slider" aria-label={fa ? 'اسلایدر ابزارها' : 'Tools slider'}>
      <div className="slider-track">
        {slides.map((s, i) => (
          <article key={s.name} className={'slide' + (i === cur ? ' on' : '')} aria-hidden={i !== cur}>
            <span className="slide-icon latin">{s.icon}</span>
            <h3 className="latin">{s.name}</h3>
            <p className="slide-title">{s.title}</p>
            <a className="btn primary" href={s.url} tabIndex={i === cur ? 0 : -1}>{fa ? 'تماشای پست' : 'Watch the post'}</a>
          </article>
        ))}
      </div>
      <button className="sl-btn sl-prev" type="button" aria-label={fa ? 'اسلاید قبلی' : 'Previous slide'} onClick={fa ? next : prev}>›</button>
      <button className="sl-btn sl-next" type="button" aria-label={fa ? 'اسلاید بعدی' : 'Next slide'} onClick={fa ? prev : next}>‹</button>
      <div className="sl-dots" role="group" aria-label={fa ? 'انتخاب اسلاید' : 'Choose slide'}>
        {slides.map((s, i) => (
          <button key={s.name} type="button" className={'sl-dot' + (i === cur ? ' on' : '')} aria-label={(fa ? 'اسلاید ' : 'Slide ') + (i + 1)} onClick={() => go(i)} />
        ))}
      </div>
      <div className="sl-progress" aria-hidden="true"><i style={{ width: ((cur + 1) / slides.length) * 100 + '%' }} /></div>
    </section>
  );
}
