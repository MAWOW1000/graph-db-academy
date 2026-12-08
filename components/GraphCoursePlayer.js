'use client';
import { useEffect, useState } from 'react';

function renderInline(text) {
  // Simple safe inline markdown: bold, inline code
  const parts = [];
  let rest = text;
  let k = 0;
  const regex = /(\*\*[^*]+\*\*|`[^`]+`)/;
  while (rest.length > 0) {
    const m = rest.match(regex);
    if (!m) {
      parts.push(rest);
      break;
    }
    if (m.index > 0) parts.push(rest.slice(0, m.index));
    const token = m[0];
    if (token.startsWith('**')) {
      parts.push(<strong key={k++}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith('`')) {
      parts.push(<code key={k++}>{token.slice(1, -1)}</code>);
    }
    rest = rest.slice(m.index + token.length);
  }
  return parts;
}

function SimpleMarkdown({ content }) {
  const lines = content.split('\n');
  const blocks = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code blocks
    if (line.trim().startsWith('```')) {
      const lang = line.trim().slice(3).trim();
      const buf = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        buf.push(lines[i]);
        i++;
      }
      i++;
      blocks.push(
        <div key={key++} className="my-4">
          {lang && (
            <div className="inline-block rounded-t-lg border border-b-0 border-edge bg-panel px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-brand">
              {lang}
            </div>
          )}
          <pre className={lang ? '!mt-0 !rounded-tl-none' : ''}>
            <code>{buf.join('\n')}</code>
          </pre>
        </div>
      );
      continue;
    }

    // <details> answer blocks
    if (line.trim().startsWith('<details>')) {
      const buf = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('</details>')) {
        buf.push(lines[i]);
        i++;
      }
      i++;
      const joined = buf.join('\n');
      const sumMatch = joined.match(/<summary>(.*?)<\/summary>/s);
      const summary = sumMatch ? sumMatch[1].replace(/<[^>]+>/g, '') : 'Xem đáp án';
      const body = joined.replace(/<summary>.*?<\/summary>/s, '').trim();
      blocks.push(
        <details key={key++}>
          <summary>{summary}</summary>
          <div className="mt-2.5 text-sm leading-relaxed text-dim whitespace-pre-line">
            {renderInline(body)}
          </div>
        </details>
      );
      continue;
    }

    // Tables
    if (line.trim().startsWith('|') && i + 1 < lines.length && lines[i + 1].includes('---')) {
      const parseRow = (r) =>
        r
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());
      const headers = parseRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseRow(lines[i]));
        i++;
      }
      blocks.push(
        <div key={key++} className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                {headers.map((h, hi) => (
                  <th key={hi}>{renderInline(h)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, ri) => (
                <tr key={ri}>
                  {r.map((c, ci) => (
                    <td key={ci}>{renderInline(c)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Headings
    if (line.startsWith('### ')) {
      blocks.push(<h3 key={key++}>{renderInline(line.slice(4))}</h3>);
      i++;
      continue;
    }
    if (line.startsWith('## ')) {
      blocks.push(<h2 key={key++}>{renderInline(line.slice(3))}</h2>);
      i++;
      continue;
    }
    if (line.startsWith('# ')) {
      blocks.push(<h1 key={key++}>{renderInline(line.slice(2))}</h1>);
      i++;
      continue;
    }

    // Blockquote
    if (line.trim().startsWith('> ')) {
      const buf = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        buf.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(<blockquote key={key++}>{renderInline(buf.join(' '))}</blockquote>);
      continue;
    }

    // Bullet list
    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ''));
        i++;
      }
      blocks.push(
        <ul key={key++}>
          {items.map((it, ii) => (
            <li key={ii}>{renderInline(it)}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Numbered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ''));
        i++;
      }
      blocks.push(
        <ol key={key++}>
          {items.map((it, ii) => (
            <li key={ii}>{renderInline(it)}</li>
          ))}
        </ol>
      );
      continue;
    }

    if (line.trim() === '---' || line.trim() === '') {
      i++;
      continue;
    }

    // Paragraph
    const pBuf = [line.trim()];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].startsWith('#') &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('|') &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('<details>') &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i])
    ) {
      pBuf.push(lines[i].trim());
      i++;
    }
    blocks.push(<p key={key++}>{renderInline(pBuf.join(' '))}</p>);
  }

  return <div className="prose-gd">{blocks}</div>;
}

export default function GraphCoursePlayer({ modules, playlistId }) {
  const [active, setActive] = useState(0);
  const [tab, setTab] = useState('notes');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const m = window.location.hash.match(/m=(\d+)/);
      if (m) {
        const idx = parseInt(m[1], 10);
        if (idx >= 0 && idx < modules.length) setActive(idx);
      }
    }
  }, [modules.length]);

  const mod = modules[active];

  function select(i) {
    setActive(i);
    if (typeof window !== 'undefined') {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'play_lesson', {
          course: 'Graph DB Academy',
          lesson: `${modules[i].num} · ${modules[i].title}`,
        });
      }
      window.history.replaceState(null, '', `#m=${i}`);
      document.getElementById('player-top')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <main className="wrap" style={{ '--c1': mod.c1, '--c2': mod.c2 }}>
      <div className="flex items-center gap-2 pt-5 text-sm text-dim">
        <a href="/" className="hover:text-ink">
          Trang chủ
        </a>
        <span>/</span>
        <span className="truncate">
          {mod.num} · {mod.title}
        </span>
      </div>

      <div id="player-top" className="scroll-mt-20 py-3 sm:py-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide text-bg0 grad-bg">
            {mod.num}
          </span>
          <span className="rounded-full border border-edge bg-panel px-3 py-1 text-xs font-semibold text-dim">
            {mod.uni}
          </span>
          <span className="rounded-full border border-edge bg-panel px-3 py-1 text-xs font-semibold text-dim">
            ⏱ {mod.duration}
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl md:text-4xl">{mod.title}</h1>
        <p className="mt-1.5 max-w-3xl text-dim">{mod.shortDesc}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 pb-14 lg:grid-cols-[1fr_360px]">
        {/* MAIN VIDEO + READING */}
        <div className="min-w-0">
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-edge bg-black shadow-2xl">
            {mod.videoId ? (
              <iframe
                key={mod.videoId}
                src={`https://www.youtube.com/embed/${mod.videoId}?rel=0&modestbranding=1&playsinline=1`}
                title={mod.title}
                className="absolute inset-0 h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                key={mod.video}
                src={`/videos/${mod.video}`}
                controls
                playsInline
                className="absolute inset-0 h-full w-full bg-black"
              />
            )}
          </div>

          <div className="mt-4 flex gap-3">
            <button
              onClick={() => select(active - 1)}
              disabled={active === 0}
              className="tap flex-1 rounded-xl border border-edge bg-panel px-4 py-3 text-sm font-semibold hover:bg-panel2 disabled:opacity-40"
            >
              ← Bài trước
            </button>
            <button
              onClick={() => select(active + 1)}
              disabled={active === modules.length - 1}
              className="tap flex-1 rounded-xl border border-edge bg-panel px-4 py-3 text-sm font-semibold hover:bg-panel2 disabled:opacity-40"
            >
              Bài tiếp →
            </button>
          </div>

          {/* TABS: LECTURE NOTES / SCENES */}
          <div className="mt-7 overflow-hidden rounded-2xl border border-edge bg-panel/80">
            <div className="flex border-b border-edge bg-bg0/50">
              <button
                onClick={() => setTab('notes')}
                className={`px-5 py-3.5 text-sm font-bold transition ${
                  tab === 'notes' ? 'border-b-2 border-brand text-ink' : 'text-dim hover:text-ink'
                }`}
              >
                📘 Giáo trình &amp; Bài tập
              </button>
              <button
                onClick={() => setTab('scenes')}
                className={`px-5 py-3.5 text-sm font-bold transition ${
                  tab === 'scenes' ? 'border-b-2 border-brand text-ink' : 'text-dim hover:text-ink'
                }`}
              >
                🎬 Kịch bản 6 cảnh ({mod.duration})
              </button>
            </div>
            <div className="p-5 sm:p-7">
              {tab === 'notes' ? (
                <SimpleMarkdown content={mod.markdown} />
              ) : (
                <div className="space-y-4">
                  {mod.scenes.map((s, idx) => (
                    <div key={s.id} className="rounded-xl border border-edge bg-bg0/60 p-4">
                      <div className="text-xs font-bold uppercase tracking-wider grad-text">
                        Cảnh {idx + 1} · {s.title}
                      </div>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-dim">{s.narration}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* SIDEBAR MODULE LIST */}
        <aside className="self-start overflow-hidden rounded-2xl border border-edge bg-panel lg:sticky lg:top-20">
          <div className="flex items-center justify-between border-b border-edge px-4 py-3.5 text-[15px] font-bold">
            Lộ trình Graph Databases
            <span className="text-[13px] font-medium text-dim2">{modules.length} module</span>
          </div>
          <div className="thin-scroll lg:max-h-[660px] lg:overflow-y-auto">
            {modules.map((m, i) => {
              const on = i === active;
              return (
                <button
                  key={m.slug}
                  onClick={() => select(i)}
                  className={`relative flex w-full items-center gap-3 border-b border-edge px-4 py-3.5 text-left last:border-0 ${
                    on ? '' : 'hover:bg-panel2'
                  }`}
                  style={
                    on ? { background: 'color-mix(in srgb, var(--c1) 16%, #141d33)' } : undefined
                  }
                >
                  {on && <span className="absolute left-0 h-11 w-1 rounded-r grad-bg" />}
                  <span
                    className={`grid h-8 w-8 flex-none place-items-center rounded-lg text-[13px] font-bold ${
                      on ? 'text-bg0 grad-bg' : 'border border-edge bg-bg0 text-dim'
                    }`}
                  >
                    {on ? '▶' : i + 1}
                  </span>
                  <span className="min-w-0 flex-1 text-sm leading-snug">
                    <small className="mb-0.5 flex items-center justify-between text-xs text-dim2">
                      <span>{m.num}</span>
                      <span>{m.duration}</span>
                    </small>
                    <span className="line-clamp-2 font-medium text-ink">{m.title}</span>
                  </span>
                </button>
              );
            })}
          </div>
          {playlistId && (
            <div className="border-t border-edge p-3.5">
              <a
                href={`https://www.youtube.com/playlist?list=${playlistId}`}
                target="_blank"
                rel="noreferrer"
                className="block rounded-xl border border-edge bg-bg0/70 py-2.5 text-center text-xs font-bold text-brand hover:bg-panel2"
              >
                Mở toàn bộ Playlist trên YouTube ↗
              </a>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}
