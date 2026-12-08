import courseData from '../lib/courseData.json';

function ModuleThumbSvg({ id, c1, c2 }) {
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full bg-[#090f1e]">
      <defs>
        <radialGradient id={`rg-${id}`} cx="75%" cy="20%" r="80%">
          <stop offset="0%" stopColor={c1} stopOpacity="0.28" />
          <stop offset="100%" stopColor="#070b14" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="640" height="360" fill={`url(#rg-${id})`} />
      <g opacity="0.16" stroke="#94a3b8" strokeWidth="1">
        {[80, 160, 240, 320, 400, 480, 560].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="360" />
        ))}
        {[90, 180, 270].map((y) => (
          <line key={y} x1="0" y1={y} x2="640" y2={y} />
        ))}
      </g>
      {/* Decorative connected graph */}
      <g stroke={c1} strokeWidth="3.5" opacity="0.85">
        <line x1="170" y1="120" x2="320" y2="175" />
        <line x1="320" y1="175" x2="475" y2="115" />
        <line x1="320" y1="175" x2="440" y2="255" stroke={c2} />
        <line x1="170" y1="120" x2="210" y2="250" stroke={c2} />
        <line x1="210" y1="250" x2="440" y2="255" strokeDasharray="8 6" opacity="0.6" />
      </g>
      <g>
        <circle cx="170" cy="120" r="24" fill="#131d33" stroke={c1} strokeWidth="4" />
        <circle cx="320" cy="175" r="34" fill="#131d33" stroke={c1} strokeWidth="5" />
        <circle cx="475" cy="115" r="22" fill="#131d33" stroke={c2} strokeWidth="4" />
        <circle cx="210" cy="250" r="20" fill="#131d33" stroke={c2} strokeWidth="4" />
        <circle cx="440" cy="255" r="26" fill="#131d33" stroke={c1} strokeWidth="4" />
      </g>
      <text
        x="320"
        y="184"
        textAnchor="middle"
        fill="#eef2f9"
        fontSize="24"
        fontWeight="800"
        fontFamily="Space Grotesk, sans-serif"
      >
        {id}
      </text>
    </svg>
  );
}

export default function Home() {
  const { modules, playlistId } = courseData;
  const totalScenes = modules.reduce((s, m) => s + m.scenes.length, 0);

  return (
    <main className="wrap">
      {/* HERO */}
      <section className="py-12 text-center sm:py-16">
        <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-brand">
          <span className="h-[3px] w-6 rounded grad-bg" />
          Khóa học chuẩn Đại học · Hoạt hình 2D · Tiếng Việt
          <span className="h-[3px] w-6 rounded grad-bg" />
        </div>
        <h1 className="mt-4 text-balance text-4xl font-extrabold leading-[1.1] sm:text-5xl md:text-6xl">
          Làm chủ <span className="grad-text">Graph Databases</span>
          <br className="hidden sm:block" /> từ Storage Engine đến GraphRAG
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-dim sm:text-lg">
          Lộ trình {modules.length} module bài bản tham chiếu CMU 15-445, ĐH Waterloo CS 848, ETH Zürich và Stanford CS520/CS224W.
          Mỗi bài có video hoạt hình 2D trực quan, giáo trình phân tích chuyên sâu và bài tập tự kiểm tra.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-4">
          <a
            href="/learn/"
            className="tap inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-bg0 grad-bg shadow-lg"
          >
            ▶ Bắt đầu học Module 01
          </a>
          {playlistId && (
            <a
              href={`https://www.youtube.com/playlist?list=${playlistId}`}
              target="_blank"
              rel="noreferrer"
              className="tap inline-flex items-center gap-2 rounded-xl border border-edge bg-panel px-5 py-3.5 text-sm font-semibold text-ink hover:bg-panel2"
            >
              Xem Playlist YouTube ↗
            </a>
          )}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-6 sm:gap-10">
          {[
            [modules.length, 'module cốt lõi'],
            [totalScenes, 'cảnh hoạt hình 2D'],
            ['8.300+', 'từ giáo trình & lab'],
            ['100%', 'miễn phí'],
          ].map(([n, l]) => (
            <div key={l} className="text-center">
              <b className="block font-display text-2xl tabular-nums sm:text-3xl">{n}</b>
              <span className="text-xs text-dim2">{l}</span>
            </div>
          ))}
        </div>
      </section>

      {/* MODULE GRID */}
      <h2 id="modules" className="mb-5 flex items-center gap-3 text-xl font-bold sm:text-2xl">
        <span className="h-6 w-[5px] rounded grad-bg" /> Chọn một module để bắt đầu
      </h2>
      <div className="grid grid-cols-1 gap-5 pb-14 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((m, idx) => {
          const thumb = m.videoId ? `https://img.youtube.com/vi/${m.videoId}/hqdefault.jpg` : '';
          return (
            <a
              key={m.slug}
              href={`/learn/#m=${idx}`}
              className="tap group flex flex-col overflow-hidden rounded-2xl border border-edge bg-panel transition hover:-translate-y-1 hover:shadow-2xl"
              style={{ '--c1': m.c1, '--c2': m.c2 }}
            >
              <div className="h-1.5 grad-bg" />
              <div className="relative aspect-video overflow-hidden bg-black">
                {thumb ? (
                  <img
                    src={thumb}
                    alt={m.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90 transition group-hover:scale-105"
                  />
                ) : (
                  <div className="h-full w-full transition group-hover:scale-105">
                    <ModuleThumbSvg id={m.id} c1={m.c1} c2={m.c2} />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-bg0/85 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-sm font-semibold">
                  <span className="flex items-center gap-2">
                    <span className="grid h-8 w-8 place-items-center rounded-full text-bg0 grad-bg">▶</span>
                    {m.duration}
                  </span>
                  <span className="rounded-md bg-bg0/80 px-2 py-0.5 text-xs text-dim border border-edge">
                    {m.uni}
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-2.5 p-5">
                <span className="self-start rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide text-bg0 grad-bg">
                  {m.num}
                </span>
                <h3 className="font-display text-lg font-bold leading-snug">{m.title}</h3>
                <p className="flex-1 text-[14.5px] leading-relaxed text-dim">{m.shortDesc}</p>
                <div className="mt-1 flex items-center justify-between text-sm text-dim2">
                  <span>{m.scenes.length} cảnh · Giáo trình + Bài tập</span>
                  <span className="font-bold grad-text">Học bài này →</span>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </main>
  );
}
