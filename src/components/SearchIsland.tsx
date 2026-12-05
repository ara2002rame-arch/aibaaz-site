import { useEffect, useMemo, useRef, useState } from 'react';

export type SearchItem = { t: string; d: string; u: string; k: string };

export default function SearchIsland({ lang, items }: { lang: 'fa' | 'en'; items: SearchItem[] }) {
  const fa = lang === 'fa';
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen(true); }
      if (e.key === 'Escape') setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('aibaaz:open-search', onOpen);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('aibaaz:open-search', onOpen); };
  }, []);

  useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);

  const hits = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return items.filter((x) => !needle || (x.t + ' ' + x.d + ' ' + x.k).toLowerCase().includes(needle));
  }, [q, items]);

  return (
    <>
      <button type="button" className="search-btn" aria-label={fa ? 'جستجو' : 'Search'} onClick={() => setOpen(true)}>⌕</button>
      {open && (
        <div className="search-overlay" role="dialog" aria-modal="true" onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
          <div className="so-box">
            <div className="so-head">
              <input ref={inputRef} type="search" value={q} onChange={(e) => setQ(e.target.value)}
                placeholder={fa ? 'جستجو در ابزارها، خبرها و راهنماها…' : 'Search tools, news and guides…'} aria-label={fa ? 'جستجو' : 'Search'} />
              <button type="button" className="so-close" aria-label={fa ? 'بستن' : 'Close'} onClick={() => setOpen(false)}>✕</button>
            </div>
            <div className="so-results" aria-live="polite">
              {hits.length === 0 && <p className="so-note">{fa ? 'نتیجه‌ای پیدا نشد.' : 'No results found.'}</p>}
              {hits.map((x) => (
                <a key={x.u + x.t} href={x.u}><strong>{x.t}</strong><small>{x.d}</small></a>
              ))}
            </div>
            <p className="so-note">{fa ? 'جستجو روی همین دستگاه انجام می‌شود؛ داده‌ای ارسال نمی‌شود.' : 'Search runs on your device; nothing is sent.'}</p>
          </div>
        </div>
      )}
    </>
  );
}
